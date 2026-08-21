# Awards Platform — Architecture and Delivery Blueprint

**Status:** Proposed implementation architecture for the AWS serverless MVP.  
**Last reviewed:** 19 August 2026  
**Source of truth:** [Product requirements](./awards-platform-requirements.md). Where this document makes a storage or folder-layout recommendation not fixed by the requirements, it is labelled **proposed** and should be confirmed during foundation work.

## 1. Purpose and current position

This document turns the approved product direction into an implementation blueprint: system boundaries, data ownership, flows, security controls, deployment, and the intended repository layout.

The repository currently contains a **Next.js 15 / React 19 / TypeScript / Tailwind visual preview only**. It has public route shells, shared presentational components, metadata helpers, and a browser-only theme preference in `localStorage`. It does **not** currently contain API route handlers, authentication, database access, uploads, payments, email sending, analytics, or an admin portal. The AWS services below are the target MVP, not existing runtime infrastructure.

## 2. Architectural principles

- Keep public content, applicant data, payment state, and operational audit data separate by access pattern and least-privilege policy.
- Treat the server as authoritative for event state, fees, validation, permissions, payment outcomes, and publishing.
- Store only approved public fields in public rendering models. Private application data, evidence, review notes, and payment-provider payloads never reach public page queries.
- Use small provider interfaces so payment, CAPTCHA, email, maps, and analytics can change without rewriting domain workflows.
- Publish only content associated with a valid current or archived event. Event times use IANA timezones and are evaluated on the server.
- Prefer static/server-rendered public pages with tag-based revalidation; keep client components limited to interactive controls and form state.

## 3. Target system architecture

```mermaid
flowchart TB
  visitor[Public visitor / applicant]
  staff[Staff: editor, reviewer, finance]
  provider[Payment, CAPTCHA, map and analytics providers]

  subgraph edge[AWS edge and hosting]
    waf[AWS WAF\nrate limits + CAPTCHA policy]
    amplify[AWS Amplify Hosting\nNext.js application + CDN + HTTPS]
  end

  subgraph app[Next.js App Router]
    public[Public server-rendered pages\ncontent, event state, SEO]
    forms[Application and support routes\nvalidation, uploads, status]
    admin[Cognito-protected /admin\ncontent and operational screens]
    api[Typed route handlers\nauthorisation + domain services]
  end

  subgraph data[Private AWS data services]
    cognito[Amazon Cognito\nstaff identity + roles]
    dynamo[(Amazon DynamoDB\ncontent, applications, payments, operations)]
    s3private[(S3 private evidence\npre-signed upload/download)]
    s3public[(S3 approved media\nversioning + lifecycle)]
    ses[Amazon SES\ntransactional email]
    secrets[AWS Secrets Manager\nprovider credentials]
    ops[CloudWatch + AWS Budgets\nlogs, alarms, dashboards]
  end

  visitor --> waf --> amplify
  staff --> waf
  staff --> amplify
  amplify --> public
  amplify --> forms
  amplify --> admin
  public --> api
  forms --> api
  admin --> api
  admin --> cognito
  api --> dynamo
  api --> s3private
  api --> s3public
  api --> ses
  api --> secrets
  api --> ops
  forms -. signed checkout, verification .-> provider
  provider -. signed webhook .-> waf
  waf --> api
```

### Request boundaries

| Boundary | What is allowed | What is never allowed |
| --- | --- | --- |
| Public browser → public page | Published event/content view models and approved media URLs | Application records, private assets, review notes, payment payloads, admin metadata |
| Public browser → application/support API | Validated form data, upload-intent request, short-lived resume/status token, idempotency key | Browser-supplied fee, application status transition, payment success, staff role |
| Staff browser → admin API | Cognito session and role-approved administration actions | Access merely because an admin screen is hidden/visible; every action is authorised server-side |
| Payment provider → webhook | Signed, timestamped provider event validated against the expected payment | A browser redirect as evidence that a payment completed |
| Application API → S3 | Short-lived, scoped signed URLs after validation | Publicly enumerable evidence files or arbitrary object keys |

## 4. Application modules

```mermaid
flowchart LR
  routes[app/ routes and layouts] --> presentation[Feature UI and shared components]
  presentation --> actions[Server actions / route handlers]
  actions --> services[Domain services]
  services --> repos[Repository interfaces]
  repos --> adapters[AWS and provider adapters]
  adapters --> aws[(DynamoDB / S3 / SES / Cognito)]

  services --> schemas[Shared validation schemas]
  actions --> auth[Authentication and authorisation]
  services --> audit[Audit + domain events]
  audit --> repos
```

| Module | Responsibility | Examples |
| --- | --- | --- |
| Presentation | Route composition, accessible views, loading/error states, client-only interactions | Home/event pages, application stepper, nominee filters, admin screens |
| Route/API layer | Parse request, enforce CSRF/rate-limit rules where applicable, call a domain service, return safe DTO | `/api/v1/applications`, `/api/v1/contact`, provider webhooks |
| Domain services | Business rules and state transitions | Calculate price, submit application, publish nominee, schedule article |
| Repositories | Domain-oriented persistence access; no UI code or provider calls | `applicationRepository`, `eventRepository`, `auditRepository` |
| Integrations | Isolate AWS SDK and third-party implementations behind interfaces | `PaymentProvider`, `EmailProvider`, `CaptchaProvider`, `MapProvider`, `AnalyticsProvider` |
| Validation and contracts | Runtime schemas shared by client-friendly validation and server authority | Zod schemas, API request/response DTOs, role/state definitions |

## 5. Core data model

Every record has a stable `id`, `createdAt`, `updatedAt`, `createdBy`/`updatedBy` when an actor exists, a schema version, and an event/edition association when relevant. Publicly routable content also has `slug`, `locale`, publication status, scheduled publish/unpublish dates, and SEO fields.

```mermaid
erDiagram
  EVENT ||--o{ CATEGORY : contains
  EVENT ||--o{ PERSON : features
  EVENT ||--o{ AGENDA_ITEM : schedules
  EVENT ||--o{ ARTICLE : contextualises
  EVENT ||--o{ APPLICATION : receives
  CATEGORY ||--o{ APPLICATION : selected_for
  APPLICATION ||--o{ APPLICATION_FILE : includes
  APPLICATION ||--o{ DECLARATION : records
  APPLICATION ||--o{ PAYMENT : has
  APPLICATION ||--o{ REVIEW_HISTORY : changes
  APPLICATION ||--o| NOMINEE : may_promote_to
  NOMINEE }o--|| CATEGORY : appears_in
  NOMINEE ||--o{ NOMINEE_PUBLICATION : publishes
  ORGANISATION ||--o{ SPONSORSHIP : supplies
  EVENT ||--o{ SPONSORSHIP : has
  MEDIA_ASSET ||--o{ APPLICATION_FILE : references
  MEDIA_ASSET ||--o{ NOMINEE : illustrates
  EVENT {
    string id PK
    string edition
    string status
    datetime startsAt
    datetime endsAt
    string timezone
  }
  CATEGORY {
    string id PK
    string applicantType
    string publicationStatus
    boolean applicationsOpen
  }
  APPLICATION {
    string id PK
    string type
    string status
    string paymentStatus
    datetime retentionUntil
  }
  PAYMENT {
    string id PK
    string provider
    string providerReference
    string status
    integer amountMinor
    string currency
  }
  NOMINEE {
    string id PK
    string slug
    string visibility
    datetime consentedAt
  }
```

### Entity catalogue

| Domain | Key records and minimum data | Visibility / owner |
| --- | --- | --- |
| Programme | `Event`, `Category`, `JudgingPolicy`, `FeeRule`, `ApplicationWindow`, `NavigationItem` | Published fields are public; programme configuration is restricted to Programme Administrators |
| Applications | `Application`, applicant/contact fields, immutable submitted snapshot, category-specific answers, `Declaration`, `ApplicationFile`, secure resume/status token metadata | Private; reviewers only see the minimum required for their role |
| Finance | `Payment`, `PaymentAttempt`, waiver/refund decision, provider reference, fee snapshot, webhook receipt hash | Private; Finance Officers and permitted reviewers only |
| Review and governance | `ReviewHistory`, internal note, communication record, duplicate flag, `AuditEvent`, retention/deletion job record | Private; append-only audit access is highly restricted |
| Nominees | `Nominee`, public biography, approved media, display-consent version/timestamp, publication history | Explicit public projection only after consent and programme approval |
| Editorial | `Person`, `AgendaItem`, `Venue`, `Organisation`, `Sponsorship`, `Article`, `GalleryItem`, `Testimonial`, `FAQ`, `Policy` | Draft/preview/published lifecycle controlled by Content Editors |
| Assets | `MediaAsset`, alt text, credit, rights holder, licence, expiry/removal instruction, S3 key and derivative metadata | Public only when approved; application evidence remains private |
| Support | `ContactRequest`, `FeedbackCase`, `NewsletterSubscription`, consent and delivery state | Restricted operational data with policy-based retention |

### Required state machines

| Record | States | Authority |
| --- | --- | --- |
| Event | `draft` → `announced` → `applications_open` → `applications_closed` → `review_in_progress` → `nominees_published` → `event_day` → `completed` → `archived` | Programme Administrator, with date-based server validation |
| Application | `draft` → `payment_pending` → `submitted` → `needs_information` / `under_review` → `shortlisted` / `approved_nominee` / `not_selected` | Applicant creates drafts; server/payment callback submits; authorised staff make review transitions |
| Payment | `pending` → `checkout_created` → `succeeded` / `failed` / `cancelled` / `refunded` | Provider webhook and authorised finance action only |
| Public content | `draft` → `in_review` → `scheduled` / `published` → `archived` | Content Editor and approval policy |
| Nominee visibility | `private` → `ready_to_publish` → `published` → `unpublished` | Nominee Coordinator after verified display consent |

## 6. Proposed DynamoDB and S3 design

These table names and indexes are a **proposed starting point**. Validate the final access patterns with realistic application volume, report needs, and any compliance obligations before provisioning.

| Store | Primary access pattern | Proposed keys / indexes | Notes |
| --- | --- | --- | --- |
| `AwardsContent` | Resolve published record by type/locale/slug; list event-scoped published content; admin edit by ID | `PK=CONTENT#{id}`, `SK=VERSION#{locale}`; GSI: `slug`, publication state, event/type | Stores public/editorial configuration and only public nominee projections—not applications |
| `AwardsApplications` | Load application; list by event/category/status; find an applicant's safe resume/status record | `PK=APPLICATION#{id}`, `SK=PROFILE`; GSIs for `event#status`, `category#status`, and hashed contact lookup | Encrypt sensitive fields; submitted snapshot is immutable; don't use raw email as a public key |
| `AwardsPayments` | Look up payment by application or provider reference; reconcile webhook idempotently | `PK=PAYMENT#{id}`, `SK=ATTEMPT#{timestamp}`; GSIs for application and provider reference | Amount is integer minor units plus currency; retain only provider data required for reconciliation |
| `AwardsOperations` | Fetch application history, audit target history, contact/feedback case queue | `PK={targetType}#{targetId}`, `SK={eventTime}#{eventId}`; GSI for actor/time and queue/status | Append-only review/audit events; redact sensitive values from before/after summaries |
| `AwardsIdempotency` | Reject duplicated mutation or replayed webhook | `PK=SCOPE#{scope}#KEY#{hash}`, TTL expiry | Conditional write before processing; store safe outcome reference only |
| `AwardsRateLimits` | Enforce short-window endpoint/request limits | `PK=LIMIT#{route}#{window}#{subjectHash}`, TTL | Subject is a privacy-reviewed IP/account/device-derived hash—not raw telemetry |
| Private S3 bucket | Store application evidence and restricted exports | `applications/{applicationId}/{fileId}` | Block public access, KMS encryption, pre-signed scoped URLs, malware scanning/quarantine and retention/lifecycle rules |
| Approved-media S3 bucket | Store approved images/docs used in public rendering | `media/{assetId}/{variant}` | Versioning, rights metadata, image optimisation, expiry/review process; only approved assets receive public delivery |

### Data protection rules

- Use a server-generated opaque ID in URLs and receipts; do not expose sequential IDs.
- Store fee, consent wording/version, category requirements, and required declarations as immutable snapshots on submission.
- Hash or tokenise identifiers used for duplicate detection and rate limiting where a raw value is not necessary.
- Encrypt at rest with AWS-managed or customer-managed KMS keys according to the final data classification; encrypt in transit everywhere.
- Set explicit retention and deletion rules for drafts, submitted applications, evidence, status links, contact/feedback, newsletters, logs, and audit records. Legal approval is required before activating deletion schedules.
- Keep payment card data out of the application completely; the payment provider owns it.

## 7. Key flows

### 7.1 Application, upload, payment, and submission

```mermaid
sequenceDiagram
  actor Applicant
  participant UI as Next.js application UI
  participant API as Application API
  participant DB as DynamoDB
  participant S3 as Private S3
  participant Pay as Payment provider
  participant Mail as SES

  Applicant->>UI: Save application step
  UI->>API: Validated draft + idempotency key
  API->>DB: Conditional draft/save + audit event
  API-->>UI: Safe draft DTO
  Applicant->>UI: Request evidence upload
  UI->>API: File metadata
  API-->>UI: Short-lived scoped upload URL
  UI->>S3: Upload private evidence
  Applicant->>UI: Confirm review and payment
  UI->>API: Create checkout request
  API->>DB: Snapshot application and create pending payment
  API->>Pay: Create checkout
  Pay-->>UI: Hosted checkout redirect/session
  Pay->>API: Signed webhook outcome
  API->>DB: Verify + conditionally record payment outcome
  API->>DB: Set application to Submitted only on success
  API->>Mail: Send receipt/status message
  API-->>UI: Success route may display safe receipt
```

### 7.2 Public content publishing and revalidation

```mermaid
sequenceDiagram
  actor Editor
  participant Admin as /admin
  participant API as Content API
  participant DB as AwardsContent
  participant Cache as Next.js cache
  participant Public as Public visitor

  Editor->>Admin: Save draft or schedule content
  Admin->>API: Authenticated mutation
  API->>API: Check role, required fields, event association and asset rights
  API->>DB: Save version + audit event
  Editor->>Admin: Publish / unpublish
  Admin->>API: Authenticated transition
  API->>DB: Atomically update visibility and publication time
  API->>Cache: Revalidate affected tags/paths
  Public->>Cache: Request public route
  Cache->>DB: Fetch published public projection only
  Cache-->>Public: Current server-rendered page and metadata
```

### 7.3 Admin roles

| Role | Permitted scope | Explicitly excluded by default |
| --- | --- | --- |
| Super Admin | Roles, global configuration, emergency operations | Routine access should still be audited and time-limited where possible |
| Content Editor | Public editorial content, media metadata, drafts and previews | Applications, private evidence, payment settings, staff roles |
| Programme Administrator | Events, categories, application windows, review-state configuration | Payment reconciliation unless separately assigned |
| Application Reviewer | Assigned application queue, internal notes, permitted status transitions | Global configuration, payment rules, unassigned private evidence |
| Nominee Coordinator | Consent records, nominee public projections, publish/unpublish | General payment operations and role management |
| Finance Officer | Fees, waivers/refunds, payment reconciliation, finance reports | Content and staff-role changes unless separately assigned |
| Read-only Analyst | Redacted operational reporting | Personal data, evidence, change actions, finance/provider credentials |

## 8. Security, resilience, and operations

| Concern | Design decision |
| --- | --- |
| Authentication | Cognito protects staff/admin access. Use short sessions, MFA where available, and server-side group/role checks. Applicant status uses a separate short-lived, single-purpose secure link or approved applicant authentication method. |
| Authorisation | Enforce every role and record-scope decision in services/API handlers; never depend on route visibility or client state. |
| Input and uploads | Shared runtime schemas, server-side validation, restrictive content type/size checks, pre-signed URLs, scanning/quarantine workflow, and no executable uploads. |
| Abuse prevention | WAF rate-based protections, privacy-reviewed CAPTCHA, honeypot, endpoint throttling, idempotency keys, conditional DynamoDB writes, and safe generic error messages. |
| Webhooks | Provider signature, timestamp, expected-event validation and replay/idempotency guard before any payment/status write. |
| Headers and cookies | HTTPS/HSTS, CSP, frame-ancestors, Referrer Policy, Permissions Policy, secure/httpOnly/sameSite cookies where cookies are used. |
| Secrets | AWS Secrets Manager per environment. No provider credentials in the repository, browser, build output, or logs. |
| Observability | CloudWatch structured logs with correlation IDs, metrics/alarms for error rate, latency, webhook failures, WAF events and deadlines; never log secrets, payment tokens, or full applicant data. |
| Recovery | DynamoDB point-in-time recovery, S3 versioning/lifecycle, restore drill, documented rollback and application-freeze procedure. |
| Environments | Separate staging and production Amplify branches, data stores, buckets, Cognito pools, SES configuration and secrets. Production data must not be copied into staging. |

## 9. Planned repository structure

The current flat `components/` and `lib/` directories are appropriate for the visual preview. As dynamic features begin, migrate incrementally to the following feature-oriented structure; do not perform a disruptive rewrite before the first foundation/API slice is working.

```text
awarding-web-app/
├── app/
│   ├── (public)/                    # Public route group; no URL segment
│   │   ├── page.tsx
│   │   ├── categories/
│   │   │   ├── page.tsx
│   │   │   └── [categorySlug]/page.tsx
│   │   ├── nominees/
│   │   ├── news/
│   │   ├── event/  agenda/  venue/
│   │   └── ...
│   ├── (application)/apply/
│   │   ├── page.tsx
│   │   ├── individual/page.tsx
│   │   ├── corporate/page.tsx
│   │   ├── review/page.tsx
│   │   ├── payment/{mock,success,cancelled}/page.tsx
│   │   └── status/page.tsx
│   ├── admin/
│   │   ├── layout.tsx               # Authenticated admin shell
│   │   ├── page.tsx
│   │   ├── content/  events/  categories/
│   │   ├── applications/  nominees/  payments/
│   │   └── settings/
│   ├── api/
│   │   ├── v1/
│   │   │   ├── applications/route.ts
│   │   │   ├── uploads/route.ts
│   │   │   ├── contact/route.ts
│   │   │   ├── feedback/route.ts
│   │   │   └── newsletter/route.ts
│   │   └── webhooks/[provider]/route.ts
│   ├── layout.tsx
│   ├── globals.css
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── ui/                          # Reusable primitive components only
│   ├── layout/                      # Header, footer, navigation
│   ├── public/                      # Public feature composition
│   ├── application/                 # Form/stepper/status UI (no persistence)
│   └── admin/                       # Admin presentation components
├── features/
│   ├── events/
│   │   ├── components/ schemas.ts types.ts service.ts repository.ts
│   ├── categories/
│   ├── applications/
│   ├── payments/
│   ├── nominees/
│   ├── content/
│   ├── support/
│   └── identity/
├── lib/
│   ├── auth/                        # Cognito/session/role helpers
│   ├── aws/                         # DynamoDB, S3, SES clients and adapters
│   ├── providers/                   # Payment, CAPTCHA, maps, analytics adapters
│   ├── validation/                  # Shared generic validation helpers
│   ├── security/                    # Tokens, idempotency, rate-limit helpers
│   ├── observability/               # Safe logger, metrics, correlation IDs
│   ├── config/                      # Server-only typed environment config
│   └── metadata.ts
├── contracts/                       # Cross-feature API DTOs and role/state constants
├── emails/                          # Transactional email templates and rendering tests
├── public/                          # Static, non-sensitive approved assets only
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── accessibility/
│   └── fixtures/                    # Synthetic/redacted data only
├── infrastructure/                  # Amplify/IaC, environment templates, runbooks
│   ├── amplify/
│   ├── policies/
│   └── runbooks/
├── docs/
│   ├── architecture.md
│   ├── awards-platform-requirements.md
│   └── award-ceremony-design-system.md
└── .github/workflows/               # CI: typecheck, tests, a11y, links, build
```

### Folder rules

- `app/` contains route composition and framework files, not business rules or direct AWS SDK calls.
- A `features/<domain>/service.ts` owns domain decisions; only repository/adapters access persistence/provider details.
- `components/ui/` stays business-neutral. A feature component belongs under its feature unless it is genuinely shared.
- Server-only modules use a server-only guard and never import into client components.
- Do not put private files, downloadable evidence, secrets, production exports, or personally identifiable fixtures under `public/`, source control, or browser bundles.

## 10. Delivery plan and architecture gates

| Phase | Main output | Architecture exit gate |
| --- | --- | --- |
| P0 — Decisions | Signed client inputs, content ownership, retention/privacy decisions, AWS ownership and region | No public claims or payment launch until brand, event facts, fees, policies and roles are approved |
| P0 — Platform foundation | Amplify branches, Cognito roles, DynamoDB/S3/SES/WAF/Secrets/CloudWatch, typed config, audit and revalidation foundation | Staging and production are isolated; least-privilege policies, budget alerts and recovery controls tested |
| P0 — Content and public site | Event/category/content model, admin preview/publish, public data queries, sitemap/SEO | Public pages read published data only and correctly handle event/application state boundaries |
| P0 — Applications | Separate schemas, save/resume, uploads, immutable submission snapshot, mock payment provider, secure status, receipt email | Concurrent/replayed requests cannot create duplicate application/payment outcomes |
| P0 — Review and nominees | Review queues, status history, duplicate flags, display consent, nominee publication projection | A published nominee never exposes private application data and can be immediately unpublished |
| P1 — Editorial/support | News, gallery, sponsor/partner, newsletter, feedback and content scheduling | Rights, consent, empty states, retention, accessibility and analytics consent verified |
| P1 — Launch readiness | Security/privacy/accessibility/performance tests, content migration, monitoring/runbooks/staff training | The release checklist in product requirements Section 9 is signed off |

## 11. Decisions still required

The following are intentionally not guessed in this architecture:

1. Final brand, domain, AWS account ownership, legal entity, and approved event facts/timezone.
2. AWS region after data-residency/legal review (Singapore is the current recommendation, not a final decision).
3. Payment provider, tax/refund rules, live credentials, webhook contract, and launch approval.
4. Retention/deletion policy, data controller, exact CAPTCHA/privacy approach, and applicant authentication/resume-link policy.
5. Content approval workflow, staff roster/role assignments, languages/locales, media rights process, email sender domain, and analytics/map providers.
6. Final DynamoDB access patterns, reporting/export needs, malware-scanning implementation, and infrastructure-as-code tool after the platform discovery workshop.

## 12. Definition of done for this blueprint

This document is implementation-ready when the decisions in Section 11 are approved, data classifications and retention are signed off, the AWS environment is provisioned from reviewed infrastructure configuration, and the first vertical slice (event publish → revalidated public page → audit record) passes its automated tests. The application/payment and nominee flows should then be built as separate vertical slices, not as disconnected front-end pages.

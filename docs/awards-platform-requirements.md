# [BRAND NAME] Awards Platform — Product Requirements

**Document status:** Discovery baseline — AWS serverless MVP hosting has been selected; implementation must not start until the remaining decisions in [Required client inputs](#required-client-inputs-before-coding) are approved.  
**Scope:** A new, original public awards-event website and secure operational platform. The supplied reference was reviewed for *functional patterns only* (event marketing, individual/corporate applications, nominee publication, editorial content, partner content, and policy pages). No visual treatment, wording, photography, logos, data, brand elements, or implementation from that site may be reused.

## 1. Product vision and operating principles

[BRAND NAME] will be a credible, international awards platform that helps prospective entrants understand the programme and submit individual or corporate nominations, enables the public to discover approved nominees, and gives event organisers a practical way to maintain the site.

The experience must feel editorial, deliberate, and premium: a dark, high-contrast foundation, one distinctive accent colour from the approved identity, refined typography, generous whitespace, original/licensed photography, and restrained motion. It must not resemble a generic event template or the supplied reference.

### Non-negotiable principles

- **One identity:** display the approved `[BRAND NAME]` exactly and consistently in interface copy, metadata, emails, legal pages, admin configuration, and social profiles. Do not publish an alternate, legacy, or placeholder brand.
- **One source of truth for event facts:** the current event, its exact start/end datetimes, timezone, venue, and application window must be centrally managed. UI components must never contain hard-coded dates.
- **Publish only verified content:** no invented nominees, speakers, judges, testimonials, sponsors, partner logos, awards, dates, results, or editorial posts. Use deliberate empty states until approved content exists.
- **Never present a stale event as current:** automatic event status rules must hide or archive past editions and suppress expired countdowns and application CTAs.
- **Accessibility and trust first:** semantic, keyboard-operable pages; clear consent; no deceptive scarcity; no intrusive popups; and transparent, auditable application processing.
- **Genuine navigation:** every internal navigation item resolves to a real route and every external destination is verified. `href="#"`, dead CTAs, and fake social links are prohibited.

## 2. Required client inputs before coding

The following are blocking decisions. Until all event-critical fields are approved, the public site must remain in a private preview or a truthful brand-only holding state without claims about an event.

| Required input | Decision needed | Owner | Status |
| --- | --- | --- | --- |
| Brand | Final `[BRAND NAME]`, approved logo in SVG and raster formats, brand guidelines, accent colour, typography licence/choice, and approved social handles | Client | Required |
| Event facts | Exact ceremony date, start and end time, IANA timezone, venue name, full address, city/country, map coordinates/link, age/accessibility notes, and application dates/deadline | Client | Required |
| Award programme | Award categories, category descriptions, individual/corporate mapping, eligibility, submission materials, judging weights, and disqualifications | Client + awards lead | Required |
| Application finance | Required fee, currency/tax treatment, price per category/type, discount/waiver/refund rules, invoice/receipt wording, and future live payment provider/account. The MVP provider mode is `mock`. | Client + finance | Required |
| Application review rules | Eligibility review process, review stages, nominee publication criteria, duplicate-submission policy, moderation, notification templates, and appeal policy | Client + awards lead + legal | Required |
| Content platform | MVP decision: an AWS-hosted, Cognito-protected admin API and management screens backed by DynamoDB. Confirm content editors, approval workflow, and asset library; a separate CMS is not required for MVP. | Client + technical lead | Partially decided |
| Languages | Required launch languages, default locale, translation owner, locale-specific legal copy, and whether application content must be translated | Client | Required |
| Legal and privacy | Data controller details, legal contact, retention periods, terms, privacy/cookies language, complaints process, and consent requirements | Client + legal | Required |
| Operational contacts | Public email/phone/address, press contact, support escalation, finance contact, and emergency event-day contact | Client | Required |

Recommended additional decisions: ticketing scope, analytics/CRM/email provider, map provider, CAPTCHA preference, photo/video consent policy, and service-level expectations during the application deadline.

## 3. Sitemap

Routes below are required real routes. Bracketed segments are admin- or database-driven slugs. Locale prefixes are enabled only if more than one language is required; otherwise the default locale is served without a prefix.

### Public routes

| Route | Page and purpose | Indexing |
| --- | --- | --- |
| `/` | Home; current event hero, exact facts, countdown, primary CTAs, and selected programme content | Index when a published current event exists |
| `/about` | Purpose, organisers, governance, and awards overview | Index |
| `/judging` | Judging process, scoring approach, independence/conflict policy, and timeline | Index |
| `/categories` | Searchable/listed award categories and eligibility summary | Index |
| `/categories/[category-slug]` | A category's purpose, rules, required materials, eligibility, and application CTA | Index when published |
| `/eligibility` | Consolidated eligibility, exclusions, and applicant guidance | Index |
| `/apply` | Application type selector and pre-application checklist | Index only while applications are open; otherwise retain an informative closed state |
| `/apply/individual` | Individual application flow | `noindex` |
| `/apply/corporate` | Corporate application flow | `noindex` |
| `/apply/review` | Review submitted information, declarations, fee, and payment summary before payment | `noindex` |
| `/apply/payment/mock` | Mock checkout for development and stakeholder testing; clearly states that no money is charged | `noindex` |
| `/apply/payment/success` | Mock-payment success and application-submission confirmation | `noindex` |
| `/apply/payment/cancelled` | Mock-payment cancellation/failure state with a safe retry route | `noindex` |
| `/apply/status` | Authenticated applicant status and payment record | `noindex` |
| `/nominees` | Filterable published nominee directory | Index when published nominees exist |
| `/nominees/[nominee-slug]` | Published nominee profile, category, and approved achievements | Index only with nominee consent and approval |
| `/event` | Current ceremony details, practical information, access requirements, and event-day guidance | Index when current event is published |
| `/agenda` | Dated, time-zoned agenda | Index when published |
| `/speakers` | Approved hosts/speakers | Index when content exists |
| `/judges` | Approved judges and bios, including conflict declaration | Index when content exists |
| `/venue` | Venue details, text directions, accessible map, transport and access information | Index when published |
| `/gallery` | Curated galleries with accessible captions and media rights | Index when published items exist |
| `/news` | News and insights index | Index when articles exist |
| `/news/[article-slug]` | Individual editorial article | Index when published |
| `/sponsors` | Current sponsors and sponsorship enquiry CTA | Index; use honest empty state if none are approved |
| `/partners` | Current partners and partner enquiry CTA | Index; use honest empty state if none are approved |
| `/testimonials` | Approved, attributable testimonials | Index only when authentic testimonials exist |
| `/faq` | Searchable or grouped FAQ | Index |
| `/contact` | Accessible contact form, contact details, and business hours | Index |
| `/feedback` | Complaints, feedback, and appeal route with response expectations | Index |
| `/terms` | Terms and conditions | Index |
| `/privacy` | Privacy notice | Index |
| `/cookies` | Cookie policy and preference controls | Index |
| `/accessibility` | Accessibility commitment and reporting method | Index |
| `/404` | Branded not-found page with useful real routes | `noindex` |
| `/sitemap.xml` | Generated XML sitemap of public, canonical, published pages | N/A |
| `/robots.txt` | Crawl directives and sitemap location | N/A |

### Operational and integration routes

| Route/service | Purpose | Access |
| --- | --- | --- |
| Admin portal | Content, taxonomy, media, event, nominee, sponsor, and news management | Named staff with role-based access |
| `/api/applications/*` | Server-side application, upload, payment, and status endpoints | Public initiation; authenticated continuation; rate limited |
| `/api/payments/mock/*` | Server-side mock checkout, outcome simulation, and signed callback handling | Test environments only; protected and rate limited |
| `/api/webhooks/[provider]` | Signed payment and email webhook handling | Provider-only, signature verified |
| `/api/newsletter/subscribe` | Consent-based newsletter subscription | Public, CAPTCHA/rate limited |
| `/api/contact` and `/api/feedback` | Secure submission endpoints | Public, CAPTCHA/rate limited |

The admin portal is part of the AWS-hosted application, is not publicly navigable, and uses Cognito role-based access.

### 3.1 MVP sign-up and payment pages

The sign-up process is a paid nomination application. It supports two entry types—**Individual** and **Corporate**—but shares one secure payment and submission workflow. The fee and currency must be configured in the admin portal before applications open; no public page may show a made-up amount or currency.

| Route | User and purpose | Page requirements |
| --- | --- | --- |
| `/` | Visitor discovers the awards | Show exact event facts, application deadline, category summary, and a prominent `Apply now` CTA. Show an honest closed state after the deadline. |
| `/categories` and `/categories/[category-slug]` | Prospective applicant checks suitability | Show individual/corporate eligibility, evidence required, configured application fee/currency, deadline, and a real CTA to the correct sign-up route. |
| `/apply` | Applicant chooses how to register | Explain the difference between Individual and Corporate applications, required documents, fee, refund policy, and privacy/terms links. Buttons route to `/apply/individual` and `/apply/corporate`. |
| `/apply/individual` | Individual nominee registers | Multi-step form: contact details, category, professional profile, achievements/evidence, uploads, declarations/consents, and save/resume. It displays the configured fee before the final step. |
| `/apply/corporate` | Corporate nominee registers | Multi-step form: organisation/legal details, authorised representative, category, project/impact evidence, uploads, declarations/consents, and save/resume. It displays the configured fee before the final step. |
| `/apply/review` | Applicant confirms the submission before paying | Read-only summary of submitted data, editable return links, fee/currency/tax breakdown, terms acknowledgement, and `Proceed to payment`. Amount is calculated by the server, never accepted from the browser. |
| `/apply/payment/mock` | Applicant tests the future checkout experience | Clearly label **Test payment — no money will be charged**. Show application reference, fee summary, and explicit `Simulate successful payment`, `Simulate failed payment`, and `Cancel` actions. This route is never indexed and is disabled in live production mode. |
| `/apply/payment/success` | Applicant receives a successful test payment result | Show receipt/reference, recorded mock-payment status, next review steps, and status-link instructions. It must be reachable only after a valid server-side mock callback. |
| `/apply/payment/cancelled` | Applicant cancels or simulates a failed payment | Explain that the application is not submitted, preserve the draft, and provide a real retry link to `/apply/review`. |
| `/apply/status` | Applicant checks a submitted nomination | Require a short-lived signed link or applicant authentication. Show application status, payment status, receipt, and permitted next steps; never show internal review notes. |
| `/admin/payment-settings` | Finance Officer configures payment rules | Configure fee by application type/category, currency, tax, waiver policy, refund text, provider mode (`mock` or `live`), and application-open status. Every change is audited. |
| `/admin/applications` and `/admin/applications/[id]` | Review staff manage registrations | Filter individual/corporate submissions, verify mock/real payment status, review evidence, update status, send templates, and promote approved applications to nominees. |

**Mock-payment launch rule:** The mock provider is permitted in local, preview, and staging environments only. It must never charge or collect real card/bank details. A public production launch that requires paid registration must remain closed until an approved live payment gateway, credentials, webhook verification, and refund policy are configured.

## 4. User journeys

### 4.1 Visitor learns about the event

1. A visitor arrives via a search result, social link, or direct URL.
2. The home hero immediately shows the exact approved event date, local time with timezone, venue/city, and current event state; the `Apply now` CTA is active only while applications are open.
3. The visitor can move to categories, eligibility, judging, event details, nominees, and FAQs through real routes.
4. If applications or the event have closed, the affected CTA states why, links to the relevant information, and never suggests an expired programme is still open.

**Success measure:** The visitor can find eligibility, important dates, the venue, and the next appropriate action without needing to contact support.

### 4.2 Individual applicant

1. The applicant opens `/apply`, selects **Individual**, reviews relevant category rules, eligibility, configured price/currency, deadline, data use, and required materials.
2. They start `/apply/individual`, receive a session ID and may save a partially completed application via a verified email link or accountless secure resume link.
3. Client- and server-side validation guides them through contact information, category, biography, achievements, evidence, declarations, consent, and required uploads.
4. The system confirms eligibility rules that can be automatically checked and flags anything requiring manual review; it never claims acceptance merely because a form was submitted.
5. The applicant confirms their data at `/apply/review` and is passed to the mock payment provider in non-production environments. A server callback, not a browser redirect alone, determines the simulated success/failure result.
6. The system displays a receipt/reference ID, emails a confirmation, and shows a status page. The application becomes `Submitted` only when required fields, declarations, and a successful payment outcome are complete.
7. Staff can move the submission through review states and send a templated, auditable communication. The applicant can view status but not staff-only notes.

### 4.3 Corporate applicant

1. The applicant selects **Corporate** and sees corporate-specific eligibility before entering the form.
2. The flow captures organisation/legal name, registration jurisdiction and number where required, authorised representative, size/sector as configured, category, project or impact evidence, and ownership of submitted material.
3. Category-specific rules, fee, uploads, declarations, payment, confirmation, and status follow the individual journey but remain separately reportable.

### 4.4 Application review and nominee publication

1. An authorised programme administrator signs in to the AWS-hosted admin area and opens the individual or corporate application review queue.
2. They review eligibility, required materials, declarations, and payment status where relevant, then move each application through an approved status flow: `Submitted`, `Needs information`, `Under review`, `Shortlisted`, `Approved nominee`, or `Not selected`.
3. Before a profile can be public, staff record the nominee's display consent and select only the approved biography, category, and media.
4. Publishing creates a public nominee profile; unpublishing immediately removes it from public lists without deleting the private application or audit history.
5. Staff send an approved status email to the applicant at each relevant stage. The public cannot see review notes, scoring, or applicant evidence.

### 4.5 Nominee discovery

1. A visitor opens `/nominees` and filters published nominees by category, award type, and optional year/edition.
2. Each card presents the approved display name, portrait with alt text, category, and a profile link. No sensitive applicant data is exposed.
3. The profile explains the nomination using approved content and does not expose private application evidence, contact details, scores, or review notes.
4. When no nominees are published, the page offers a designed empty state explaining that the shortlist will be announced here, without fake cards or countdown claims.

### 4.6 Event attendee

1. The attendee opens `/event` from the hero or navigation.
2. They see exact event facts, venue, practical access information, judges/speakers where approved, and a time-zoned agenda.
3. The accessible map is paired with text directions and an external map link; the site still works if third-party maps are blocked.
4. After the ceremony, the event transitions to an archive state only after a successor/current event has been selected. Archived media is clearly labelled by edition/year and never masquerades as upcoming content.

### 4.7 Content editor and programme administrator

1. An authorised editor signs in through the Cognito-protected admin portal with MFA where supported.
2. They create or update content in `Draft`, submit it for approval, preview it, and publish/schedule it. Publishing validates required fields, alt text, event associations, and expiry.
3. A programme administrator configures application dates, categories, nominee visibility, and event state; these changes require elevated permission and produce an audit entry.
4. The system rebuilds/revalidates public content on publish and updates sitemap content only for indexable published records.

### 4.8 Complaints, feedback, and appeals

1. A person can open `/feedback` without an account and select feedback, accessibility issue, complaint, or application appeal.
2. The form collects only the information needed, explains expected response time and escalation contact, and sends a receipt.
3. Staff process the case in a restricted queue, retain it for the policy-defined period, and log resolution without exposing the reporter's details publicly.

## 5. Functional requirements

### 5.1 Event and public experience

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-01 | Manage a `currentEvent` record containing edition, exact start/end datetimes in IANA timezone, venue, address, hero assets, CTA windows, status, and event-specific SEO. | All public event facts are read from the record; a component-level search finds no hard-coded event date/time/location. |
| FR-02 | Support event states: `draft`, `announced`, `applications_open`, `applications_closed`, `review_in_progress`, `nominees_published`, `event_day`, `completed`, and `archived`. State determines CTAs and messaging. | Past dates cannot be displayed as forthcoming. A closed application button is replaced with a truthful state and help link. |
| FR-03 | Provide a responsive home page with an event hero, exact date/time/location, time-zone-aware countdown, concise programme introduction, current CTAs, and modules for approved content only. | Countdown uses server-authoritative time, labels timezone, gracefully degrades without JavaScript, and becomes a post-event state at the deadline. |
| FR-04 | Provide global header, mobile menu, footer, breadcrumbs where useful, search or filters where lists merit them, and a skip-to-content link. | Every internal link has a valid route and every external link is explicitly external where appropriate. No navigation item uses `#`. |
| FR-05 | Provide original pages for about, judging, categories, eligibility, event, agenda, speakers, judges, venue, sponsors, partners, gallery, news, testimonials, FAQ, contact, and legal policies. | Each page has a single H1, current metadata, canonical URL, and an intentional empty/not-yet-published state if content is unavailable. |
| FR-06 | Support an optional non-intrusive announcement banner or modal controlled in the admin portal. | It can be targeted by event, has a start/end date, accessible close control, no repeat after dismissal, and is automatically suppressed when expired. |
| FR-07 | Capture newsletter subscriptions with explicit marketing consent and double opt-in where required by jurisdiction/provider. | Submission confirms pending/success state without pre-ticking consent; unsubscribe and consent records are supported. |

### 5.2 Categories, eligibility, and judging

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-08 | Manage individual and corporate categories as structured records linked to the applicable event. | Category can contain title, slug, type, description, criteria, eligibility, required evidence, fees, capacity, sort order, application-open flag, and publication status. |
| FR-09 | Display category-specific eligibility and application requirements before a user begins an application. | Selecting a category updates visible requirements accessibly; rules remain available without JavaScript. |
| FR-10 | Explain the judging process, timeline, judging criteria, and conflict-of-interest policy without revealing confidential scoring or personal information. | Editorial team can update wording and sequence through the admin portal. |
| FR-11 | Allow a protected judging workflow only if it is separately authorised. | This phase is out of public scope by default; no public route exposes judging scores or reviewer identities beyond approved bios. |

### 5.3 Applications and payments

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-12 | Provide separate individual and corporate application flows that share reusable controls but use their own data schemas and category availability. | Switching type before submission warns about incompatible entered data; staff reporting can distinguish type. |
| FR-13 | Use a multi-step form with persistent step indicators, save/resume, review-and-confirm, accessible validation summaries, inline error messages, and clear required/optional labels. | All form inputs have visible labels and programmatic associations; keyboard and screen-reader users can complete every step. |
| FR-14 | Validate inputs on client for convenience and on server as the security authority. | Invalid or manipulated requests cannot create a valid submission; validation error messages never expose stack traces or secrets. |
| FR-15 | Support configurable category-specific form questions, evidence requirements, character limits, and acceptable upload types/sizes. | An editor can change a category's published requirements without an application code release where safe to do so. |
| FR-16 | Secure uploads by type/size validation, malware scanning where available, private object storage, signed access, and retention rules. | Uploads are not publicly enumerable and cannot execute in browser context. |
| FR-17 | Require relevant declarations: accuracy, permission to submit, privacy notice acknowledgement, terms acceptance, marketing consent (separate and optional), and any category-specific declarations. | Consent text/version and timestamp are stored with the submission. |
| FR-18 | Require payment for every completed application unless a Finance Officer records an approved waiver. Configure the fee, currency, tax treatment, and refund wording by application type/category before applications open. | Fee is calculated server-side from the saved configuration; the browser cannot alter the amount. An application remains `Payment pending` until a valid payment outcome is recorded. |
| FR-18A | Implement a `MockPaymentProvider` for local, preview, and staging testing. | The mock checkout clearly states that no money is charged and can simulate success, failure, cancellation, retry, and duplicate callback outcomes without collecting card/bank data. |
| FR-18B | Keep payment logic modular so the mock provider can be replaced by an approved live gateway. | A `PaymentProvider` interface supports checkout creation, status verification, signed webhook handling, refunds, and idempotency without changing the application workflow. |
| FR-19 | Create a pending payment record before checkout and reconcile payment outcomes server-side. | A successful mock or live callback is validated, signed where applicable, and idempotent; an application is never marked paid from a client redirect alone. |
| FR-20 | Send application, payment receipt, and status notifications through a configured transactional email provider. | Emails use the approved `[BRAND NAME]` sender identity, contain no unnecessary sensitive data, and include a support route. |
| FR-20A | Provide staff review queues, immutable submission snapshots, internal notes, status transitions, exported reports, and applicant communication templates. | Only authorised roles can view applications; every staff status change is auditable. |

### 5.4 Nominees and application review

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-21 | Publish nominees only after programme approval and documented display consent. | A nominee has independent public visibility status and may be removed without deleting the original application/audit trail. |
| FR-22 | Provide a filterable, performant nominee listing and individual profile pages with category, approved biography, portrait, and optional links. | Filters work using URLs that can be shared; no profile exposes private contact details or unapproved application evidence. |
| FR-23 | Provide a structured staff review workflow for individual and corporate applications. | The system permits only configured status transitions and records actor, time, reason, and applicant communication for every change. |
| FR-24 | Detect potential duplicate applications using configurable matching rules (for example, event, category, contact email, and organisation). | Potential duplicates are flagged for staff review; the system does not silently reject a legitimate resubmission. |
| FR-25 | Require explicit display consent before promoting an approved application to a public nominee profile. | Consent version, timestamp, selected display information, and actor are stored with the nominee record. |
| FR-26 | Let authorised staff publish, unpublish, and update nominee profiles independently of the underlying application. | Public profiles use only approved fields and removal takes effect on listing, profile, sitemap, and social metadata promptly. |
| FR-27 | Apply layered application-abuse controls: WAF/edge rate limits, CAPTCHA, honeypot, server validation, upload limits, and throttling. | Automated bursts are challenged/rejected without blocking normal applicants; security settings are configurable and logged. |
| FR-28 | Record an auditable application and nominee history including status transitions, review actions, consent, publication state, and staff communication. | History cannot be silently overwritten; privileged corrections require reason, actor, and timestamp. |
| FR-29 | Present a clear application receipt and secure status access to the applicant. | The receipt contains a non-guessable reference ID and support route; applicants never see internal scores, notes, or other applications. |
| FR-30 | Let authorised programme administrators configure application windows, categories, review states, nominee visibility, and display templates. | Configuration changes require elevated role, are auditable, and cannot invalidate a submitted application's immutable snapshot. |

### 5.5 Event, editorial, and support content

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-31 | Provide agenda, speakers, judges, venue details, textual directions, map, access information, and public contact details. | Agenda times render in the event timezone and date; map has a non-map alternative. |
| FR-32 | Provide admin-managed gallery, news, sponsors, partners, testimonials, and FAQs. | Gallery/news/sponsor modules render only approved content; their empty states are designed and accessible rather than populated with fake cards. |
| FR-33 | Treat sponsor/partner logos as rights-managed assets with an optional verified destination URL and correct alt text. | A logo without approved rights or a valid destination does not publish. |
| FR-34 | Require attribution, source/author, publication date, summary, feature image with alt text, and SEO metadata for articles. | Article listing and detail dates are accurate and content is not published as current before its date. |
| FR-35 | Provide accessible contact and feedback forms with topic routing, validation, CAPTCHA/rate limiting, consent language, response expectations, and confirmation email. | Forms reject spam safely and send requests only to configured team addresses/queues. |

### 5.6 Admin and content operations

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-36 | Use an admin-friendly AWS admin API for public content, structured event records, categories, people, media, organisations, FAQs, and navigation. | A non-developer editor can make routine content updates in a preview/publish workflow. |
| FR-37 | Apply role-based access: Super Admin, Content Editor, Programme Administrator, Application Reviewer, Nominee Coordinator, Finance Officer, and Read-only Analyst. | Roles use least privilege; application evidence and finance privileges are not granted to general content editors. |
| FR-38 | Preserve audit logs for high-risk actions: publish/unpublish, event/date changes, application review/status, nominee publication, payment reconciliation, role changes, and export. | Audit entries include actor, timestamp, action, target, and before/after summary where safe. |
| FR-39 | Provide content preview, scheduled publishing/unpublishing, archive controls, and required-field validation. | Content cannot be scheduled into a stale/current event context without explicit association and validation. |
| FR-40 | Provide operational reporting for application volume/status, payments, nominee publication, and content status. | Reports exclude unnecessary personal data and respect staff role permissions. |

## 6. Content requirements

### 6.1 Required content pack

Before launch, the client must supply or approve original content for the following. Content is not to be fabricated by the implementation team.

| Content area | Required fields/material |
| --- | --- |
| Brand | Final `[BRAND NAME]`, logo variants, colour/type guidance, favicon/app icons, social cards, approved voice/tone |
| Event | Official title/edition, exact start/end datetime, timezone, venue, address, city/country, itinerary, access notes, hero messaging, ticketing/RSVP policy if applicable |
| Award programme | Category list, eligibility, entry criteria, required evidence, applicant declarations, fees, deadlines, judging rules, conflict and appeal policy |
| About/governance | Organiser overview, mission, governance, programme process, authentic team details and portraits with consent |
| People | Approved judges, speakers, hosts, bios, roles, portraits, accessibility pronouns if supplied, and consent/rights confirmation |
| Nominees | Approved public display name, category, profile copy, portrait, social/website links, and visibility approval |
| Venue | Directions, transport/parking, accessibility, dress/access policy, contact, approved map location/link, and image rights |
| Editorial | Original articles with author, date, category, excerpt, canonical feature image, rights, attribution, alt text, and SEO description |
| Gallery | Curated assets, captions, alt text, event/edition association, photographer credit, consent/release status, and expiry/removal process |
| Sponsors/partners | Organisation name, tier/type, current logo, alternative text, verified URL, agreement dates, and rights approval |
| Testimonials | Genuine quote, named source/organisation/role, consent, date/context, and portrait rights if used |
| Contact/legal | Contact details, data controller, privacy/cookie/terms copy, complaint owner, response times, accessibility contact, social links |

### 6.2 Content modelling and governance

Each content record must have a stable ID, slug where public, locale, event association where relevant, author/editor, created/updated dates, publication state, scheduled dates, and SEO fields. Required core entities are:

- **Event:** edition/title, status, date/time/timezone, venue, hero assets, windows, SEO, archival relationship.
- **Category:** event, applicant type, criteria, eligibility, application fields, fee rules, application window, and status.
- **Application and applicant:** structured private data, declarations, evidence references, review status, payment reference, communications, and retention date.
- **Nominee:** source application reference, approved public profile, category, media, publication consent/status, slug, and publication history.
- **Application review history:** application reference, status change, reviewer, timestamp, reason, communication reference, and retention state.
- **Person:** speaker, judge, host, author, or team member; role, bio, approved media, event association, visibility.
- **Agenda item / venue:** timezone-aware time, location, description, accessibility/travel details.
- **Organisation:** sponsor/partner, tier, approved asset, URL, agreement/visibility dates.
- **Article, gallery item, testimonial, FAQ, policy, navigation item, newsletter configuration, and reusable SEO settings.**

### 6.3 Editorial rules

- All published prose must be original and approved for `[BRAND NAME]`; do not paraphrase or reuse the supplied reference's copy.
- Original or properly licensed imagery only. Record rights holder, licence, credit, and expiration/removal instruction in the admin system.
- Every meaningful image has concise, descriptive alternative text; decorative images use empty alt text and do not repeat surrounding prose.
- Copy must be plain-language, accurate, and mindful of inclusive language. Claims about prestige, judging, nominee status, or results must be legally and factually substantiated.
- Content about past editions is labelled with its edition/year. Current-event modules must query the current published event only.
- A missing list produces an honest empty state, for example: “The shortlist will be announced here after the judging stage.” It must not imply dates or candidates that are not approved.

## 7. Technical requirements

### 7.1 Application architecture

Build with **Next.js (App Router) and React**, **TypeScript in strict mode**, and **Tailwind CSS**. The public experience should use server rendering/static generation and incremental revalidation where appropriate; interactive application and admin components should be limited to what needs client state.

**Selected MVP deployment:** AWS serverless. Use AWS Amplify Hosting for the Next.js application, DynamoDB for structured and transactional records, S3 for assets, SES for email, Cognito for staff access, and AWS WAF for abuse protection. Do not introduce ECS, EC2, an Application Load Balancer, RDS, or Aurora in the MVP unless a later load, compliance, or integration requirement justifies their fixed cost and operations overhead.

| Layer | Requirement |
| --- | --- |
| Presentation | Next.js, React, TypeScript, Tailwind design tokens, reusable accessible components, responsive layouts, reduced-motion support; deployed through **AWS Amplify Hosting** with preview and production branches. |
| Content administration | Cognito-protected `/admin` management screens and an admin API with structured DynamoDB records, roles, draft/publish, scheduling, media metadata, and audit capability. Keep the MVP editor deliberately structured; do not build a general-purpose page builder. |
| Transactional data | **DynamoDB** tables for applications, payments, application status history, nominee publication, rate-limit counters, and audit records. Use conditional writes and idempotency keys to prevent accidental duplicate submissions. |
| APIs | Typed, versioned server endpoints or route handlers; schema validation at every boundary; private service-to-service credentials. |
| Files | **Amazon S3**: private buckets/prefixes for applications and evidence; approved public media delivered through Amplify/CloudFront; signed upload/download URLs, malware scanning policy, and lifecycle rules. |
| Identity and email | **Amazon Cognito** for staff/admin access; **Amazon SES** for application receipt, secure resume/status links, and status email. Applicant links must be short-lived, signed, and single-purpose. |
| Abuse controls | **AWS WAF** rate-based rules and CAPTCHA, server validation, short-lived verification tokens, and DynamoDB conditional writes. The exact WAF CAPTCHA policy must be privacy-reviewed before launch. |
| Payments | `MockPaymentProvider` is the initial adapter and is enabled only outside production. It simulates signed provider callbacks but never collects or charges real payment data. A live `PaymentProvider` is configured through Secrets Manager only after provider approval and webhook testing. |
| Integrations | Adapter interfaces for `PaymentProvider`, `CaptchaProvider`, `EmailProvider`, `MapProvider`, and `AnalyticsProvider`; provider swaps must not require rewriting core domain logic. |
| Operations | **AWS Secrets Manager**, **CloudWatch**, AWS Budgets, Amplify deployment approvals, automated DynamoDB point-in-time recovery, S3 versioning/lifecycle policies, and a documented rollback procedure. |

### 7.2 Selected AWS MVP deployment and budget

Use the AWS region nearest the approved data-residency requirement; **ap-southeast-1 (Singapore)** is the default recommendation for a Sri Lanka-led event, subject to client/legal confirmation. Keep staging and production as separate Amplify branches and separate AWS environment configuration. Production data must never be used in staging.

| AWS service | MVP responsibility | Typical monthly cost at MVP scale* |
| --- | --- | ---: |
| AWS Amplify Hosting | Next.js hosting, CI/CD, preview deployments, CDN/HTTPS | $5–20 |
| Amazon DynamoDB | Content records, applications, review history, nominee publication, audit, and rate-limit data | $1–8 |
| Amazon S3 | Media and private application evidence | $1–5 |
| Amazon SES | Application, receipt, and email-verification messages | $1–5 |
| Amazon Cognito | Staff/admin authentication | $0–5 |
| AWS WAF | Rate-based form protection and CAPTCHA policy | $15–30 |
| Secrets Manager, CloudWatch, Route 53, backups | Secrets, logs, alarms, DNS, and recovery | $3–12 |
| **Estimated AWS MVP total** | Excludes domain, payment fees, tax, and build labour | **$25–60/month** |

\*Estimate assumes a simple launch: fewer than 10,000 monthly visitors, roughly 500 applications, email receipts and secure status links, and modest media storage. The application-deadline month should budget **$40–90**. Enable an AWS Budget with alerts at $40, $60, and $100 for the MVP; update these thresholds after the first live application cycle.

The public website, private evidence, application/nominee records, and AWS credentials stay within AWS. A payment provider, map provider, or social service may remain external because those are third-party services by design. Payment processing fees and SMS verification charges, if later selected, are variable costs and are not included above.

### 7.3 Security, privacy, and resilience

- Enforce HTTPS, HSTS, secure cookies, Content Security Policy, `frame-ancestors`/clickjacking protection, Referrer Policy, and sensible Permissions Policy.
- Use server-side authorisation on every private endpoint. Never rely on hidden UI controls for access control.
- Authenticate staff with a reputable provider, MFA where available, short sessions, secure passwordless/SSO approach, and role checks at API and data layers.
- Validate and normalise all input with shared schemas; use parameterised data access; protect against XSS, CSRF, SSRF, injection, insecure file upload, enumeration, and open redirects.
- CAPTCHA is a supplement, not the sole control. Apply IP/device/network risk controls only after privacy/legal review; do not expose fraud rules or raw identifiers publicly.
- Minimise applicant identity data, restrict access to private evidence and internal notes, and encrypt sensitive data at rest and in transit.
- Store no card data. Use hosted payment pages and signed webhooks from the chosen provider.
- Verify every webhook signature, timestamp, replay protection, and expected event type. Make handlers idempotent.
- Keep structured security/audit logs without passwords, payment tokens, full personal data, or secrets. Restrict log access and define retention.
- Document retention/deletion/anonymisation schedules for applications, status links, uploads, analytics, newsletter contacts, and complaints. Include subject-access/erasure process subject to legal obligations.
- Back up transactional data, test restoration, monitor error rates, latency, webhook failures, and suspicious application activity. Define an incident response owner and application-freeze/runbook.

### 7.4 Accessibility and responsive behaviour

The site must conform to **WCAG 2.2 AA** at launch.

- Use landmarks, semantic headings, one H1 per route, native buttons/links/inputs, associated labels, descriptive errors, and logical focus order.
- Every journey—including application, payment handoff/return, secure status access, newsletter, contact, feedback, and filtering—must be keyboard-operable and screen-reader understandable.
- Meet contrast requirements; do not convey state by colour alone; respect zoom to 200% and text reflow at 320 CSS pixels.
- Modal/dialog use is exceptional: trap focus, restore focus, provide labelled close control, and never obstruct essential actions. Announcement modals must be dismissible and correctly tied to the current event.
- Respect `prefers-reduced-motion`; do not make countdowns, video, parallax, or auto-rotating carousels essential to understanding.
- Test current evergreen versions of major desktop and mobile browsers, with layouts from 320px through large desktop and touch targets suitable for mobile.

### 7.5 SEO, discoverability, and sharing

- Define unique title, meta description, canonical URL, Open Graph/Twitter metadata, and descriptive social image for each public indexable route.
- Generate XML sitemap from published canonical records only; include it in `robots.txt`. Disallow private, application, verification, receipt, admin, API, and duplicate/filter routes.
- Use semantic HTML and structured data where truthful: `Organization`, `Event`, `FAQPage`, `Article`, `Person`, and `BreadcrumbList`. Do not mark up unconfirmed event or award information.
- Redirect legacy/canonical variants safely with 301 rules after domain decisions. Prevent duplicate locale/page URLs.
- Provide explicit locale alternates (`hreflang`) only for fully translated, equivalent pages.
- Track 404s, redirects, broken links, indexability, and sitemap health. All links are checked in CI before release.

### 7.6 Performance and quality targets

- Target Core Web Vitals in the “good” range for common mobile connections: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 for principal public pages.
- Optimise responsive images (correct dimensions, modern formats, lazy loading below the fold), self-host/optimise approved fonts, avoid unnecessary client JavaScript, and defer non-essential third-party scripts.
- Use a CDN, caching/revalidation strategy, image optimisation, and server-side data fetching. Application/payment APIs must prioritise correctness over caching.
- Build automated unit, integration, and end-to-end tests for date states, validation, authentication/authorisation, payment webhook idempotency, duplicate-submission protection, content publication, broken links, accessibility checks, and responsive smoke tests.
- Provide error states, loading states, retry guidance, offline/poor-network tolerance where reasonable, and observability with user-safe error messages.

### 7.7 Analytics and measurement

Use a consent-aware analytics provider selected by the client. Collect only approved, privacy-appropriate events, such as page view, event CTA selection, category view, application start/step/completion, payment outcome, nominee search, newsletter outcome, contact/feedback outcome, and outbound sponsor/social link click.

Do not send application content, applicant identity, payment data, private nominee data, or confidential review information to analytics. Analytics scripts must be gated by the cookie preference where required.

## 8. Design system requirements

- Establish original `[BRAND NAME]` design tokens: colour scale, a single accessible accent, typography, type scale, spacing, radii, elevation, focus ring, breakpoints, animation durations, and light/dark behaviour if supplied by the identity.
- Use strong editorial hierarchy, asymmetrical but purposeful composition, carefully art-directed photography areas, and high-quality image placeholders only in private admin preview. Public production must use approved original/licensed assets or an honest empty state.
- Build reusable components: announcement bar, header/menu, hero, event-facts block, countdown, CTA, section intro, category card, nominee card, profile header, filter controls, form field/error/stepper, payment status, application receipt/status, agenda item, person card, gallery grid/lightbox, article card, sponsor/partner lockup, testimonial, FAQ accordion, map/directions block, newsletter form, footer, empty state, status banner, and error/not-found view.
- Motion should reinforce state changes only: subtle entrance/focus transitions and no auto-playing audio. All motion is optional via reduced-motion preference.
- Do not use stock “awards” clichés, copied page patterns, copied visual layouts, or text from the supplied site. Original art direction and licensed/commissioned imagery are required.

## 9. Release acceptance checklist

The release is not approved until the following are true:

- `[BRAND NAME]`, logo, social information, legal entity, and all event facts are approved and consistent across pages, emails, metadata, policy documents, and admin configuration.
- A current-event state test confirms the correct date/time/venue and countdown; a boundary test confirms application CTAs close at the configured IANA-timezone deadline.
- All navigation, CTA, footer, logo, social, map, policy, and content links resolve. Automated link checking reports no broken internal links and no `#` placeholder destinations.
- No expired event is presented as current and no published page contains fake nominees, people, sponsors, gallery images, testimonials, news, or placeholder copy.
- Forms have visible labels, server/client validation, accessible errors, CAPTCHA/rate limits, privacy information, confirmation states, and mobile verification.
- Payment webhooks have passed signed test deliveries; payment success is idempotent.
- Duplicate-submission tests—including concurrent requests and replay attempts—prove a single application cannot be accidentally created twice.
- Staff-role tests prove a content editor cannot access payment controls or application evidence unless explicitly assigned those roles.
- AWS Budget alerts, DynamoDB point-in-time recovery, S3 lifecycle/versioning, CloudWatch alerts, WAF rate rules, SES sender-domain verification, and separate staging/production secrets are configured and tested.
- WCAG 2.2 AA checks, keyboard journeys, screen-reader smoke tests, colour contrast, responsive testing, metadata checks, sitemap/robots validation, structured-data validation, and performance testing are complete.
- Monitoring, backups, retention schedule, incident contacts, application-freeze procedure, content publishing procedure, and rollback plan are documented and handed over.

## 10. Prioritized implementation plan

| Priority | Phase | Deliverables and exit criteria |
| --- | --- | --- |
| **P0 — Blockers** | Discovery and governance | Confirm every item in Section 2; AWS serverless MVP hosting is selected. Confirm AWS account ownership, Singapore or other region, domain/DNS, payment provider, SES sender domain, WAF CAPTCHA policy, legal/data-retention model, application-review policy, original brand direction, and content ownership. Exit: signed event facts and policy decisions. |
| **P0 — Foundation** | AWS platform and content model | Amplify staging/production branches; DynamoDB application, review-history, nominee, and idempotency design; S3 buckets/policies; Cognito roles; SES configuration; WAF rate rules; Secrets Manager; CloudWatch/Budgets; CI; original component library; admin management screens; date/state engine; navigation/footer; SEO/robots/sitemap framework. Exit: authenticated preview with no dummy public data and AWS cost alerts configured. |
| **P0 — Core public site** | Launch-critical public experience | Home, about, judging, categories, eligibility, event/agenda/venue, contact, FAQ, legal pages, newsletter, current-event governance, responsive/a11y/SEO baseline. Exit: approved factual content and all P0 public routes pass acceptance checks. |
| **P0 — Applications** | Secure paid entry workflow | Individual/corporate flows, forms, uploads, consent capture, save/resume, fee configuration, mock payment adapter, payment review/success/cancelled pages, staff review API, transactional email, status page, rate limiting/CAPTCHA. Exit: end-to-end mock-payment and application workflow pass. |
| **P0 — Nominee management** | Review and publication | Application review workflow, duplicate-submission flags, nominee consent, publication/unpublication, directory/profile, audit, notification templates, abuse controls, and application-deadline load/security testing. Exit: review rules are approved and application/nominee workflows pass end-to-end testing. |
| **P1** | Editorial and engagement | Gallery, news, sponsors, partners, testimonials, enhanced FAQs, social sharing, feedback/complaints queue, analytics dashboards, content scheduling/archive flows. Exit: every item has genuine approved content or an approved empty state. |
| **P1** | Quality and launch readiness | Content migration, cross-browser/device test matrix, accessibility audit/remediation, security review, privacy/cookie review, performance tuning, disaster recovery and staff training. Exit: Section 9 is signed off. |
| **P2** | Post-launch enhancements | Optional ticketing/RSVP, authenticated applicant dashboard expansion, private judge portal (separately scoped), CRM automations, multilingual rollout, additional editions/archive, richer reporting. Exit: separately approved backlog and data/privacy assessment. |

## 11. Explicit out-of-scope items unless approved later

- Ticket sales, seating plans, livestreaming, virtual-event delivery, merchandise, and mobile apps.
- A private judging/scoring portal or winner-results publication workflow beyond content administration.
- SMS/phone verification, national-ID verification, or biometric/device-fingerprinting anti-fraud controls.
- Translation of incomplete content, automatic translation, and unapproved AI-generated editorial/nominee content.
- Migration or replication of any assets, copy, identifiers, users, nominees, sponsor records, or implementation from the functional reference.

## 12. Recommended next action

Provide the required client inputs in Section 2—especially the approved `[BRAND NAME]`, exact event details/timezone, award categories, payment choice, application-review policy, and languages. The next deliverable can then be a signed information/content model and implementation-ready backlog, followed by an original design and build.

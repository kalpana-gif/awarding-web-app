"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

type ApplicationType = "individual" | "corporate";
type ApplicationScreen = "subscription" | "form" | "review" | "complete";

type ApplicationValues = {
  fullName: string;
  companyName: string;
  ownerName: string;
  registrationNumber: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  address: string;
  category: string;
  specialCategory: string;
  notes: string;
};

const emptyValues: ApplicationValues = {
  fullName: "",
  companyName: "",
  ownerName: "",
  registrationNumber: "",
  email: "",
  phone: "",
  country: "",
  website: "",
  address: "",
  category: "",
  specialCategory: "",
  notes: "",
};

const countries = ["Sri Lanka", "Australia", "India", "Singapore", "United Kingdom", "United States", "Other"];
const categories = ["Leadership", "Innovation", "Community impact", "Sustainability"];
const flowSteps = ["Subscribe", "Application", "Review", "Complete"];

const inputClassName = "h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-xs text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/15";
const textareaClassName = "min-h-20 w-full resize-y rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/15";
const actionClassName = "inline-flex h-10 items-center justify-center rounded-md bg-[linear-gradient(90deg,#ffa31a,#f42d65_50%,#aa24c5)] px-5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-600 disabled:cursor-not-allowed disabled:opacity-50";

function Field({ label, required, children, className = "" }: { label: string; required?: boolean; children: React.ReactNode; className?: string }) {
  return <label className={`grid gap-1.5 ${className}`}><span className="text-[10px] font-semibold text-zinc-700">{label}{required && <span className="text-fuchsia-600"> *</span>}</span>{children}</label>;
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="border-b border-zinc-100 py-3 last:border-b-0"><dt className="text-[10px] font-semibold uppercase tracking-[.08em] text-zinc-400">{label}</dt><dd className="mt-1 text-sm text-zinc-800">{value || "—"}</dd></div>;
}

function FlowSteps({ screen }: { screen: ApplicationScreen }) {
  const activeStep = flowSteps.indexOf(screen === "subscription" ? "Subscribe" : screen === "form" ? "Application" : screen === "review" ? "Review" : "Complete");
  return <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Application flow">
    {flowSteps.map((step, index) => <li key={step} className={`border-t pt-2 text-[9px] font-semibold uppercase tracking-[.08em] ${index <= activeStep ? "border-fuchsia-500 text-zinc-800" : "border-zinc-200 text-zinc-400"}`}><span className="mr-1 text-zinc-400">0{index + 1}</span>{step}</li>)}
  </ol>;
}

export function ApplicationForm({ applicationType }: { applicationType: ApplicationType }) {
  const [type, setType] = useState<ApplicationType>(applicationType);
  const [screen, setScreen] = useState<ApplicationScreen>("subscription");
  const [subscriptionName, setSubscriptionName] = useState("");
  const [subscriptionEmail, setSubscriptionEmail] = useState("");
  const [hasSubscribed, setHasSubscribed] = useState(false);
  const [values, setValues] = useState<ApplicationValues>(emptyValues);
  const isCorporate = type === "corporate";

  const change = <Key extends keyof ApplicationValues>(key: Key, value: ApplicationValues[Key]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const changeType = (nextType: ApplicationType) => {
    setType(nextType);
    setValues((current) => ({ ...current, fullName: nextType === "corporate" ? "" : current.fullName }));
  };

  const continueFromSubscription = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubscribed(true);
    setValues((current) => ({ ...current, email: current.email || subscriptionEmail }));
    setScreen("form");
  };

  const reviewApplication = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setScreen("review");
  };

  const startAnother = () => {
    setValues(emptyValues);
    setSubscriptionName("");
    setSubscriptionEmail("");
    setHasSubscribed(false);
    setScreen("subscription");
  };

  const loadDemoDetails = () => {
    setValues({
      fullName: "Asha Perera",
      companyName: "Synergy Studio (Pvt) Ltd",
      ownerName: "Asha Perera",
      registrationNumber: "PV 00234567",
      email: "asha.perera@example.com",
      phone: "+94 77 123 4567",
      country: "Sri Lanka",
      website: "https://example.com",
      address: "121 St Joseph's Street, Negombo 11410",
      category: "Innovation",
      specialCategory: "Emerging leader",
      notes: "Demo application for the Global Synergy Awards journey.",
    });
  };

  const continueWithDemo = () => {
    setSubscriptionName("Asha Perera");
    setSubscriptionEmail("asha.perera@example.com");
    setHasSubscribed(true);
    loadDemoDetails();
    setScreen("form");
  };

  if (screen === "complete") {
    return (
      <ApplicationShell screen="complete">
        <section className="rounded-lg border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-9">
          <p className="text-[10px] font-bold uppercase tracking-[.14em] text-fuchsia-600">Application flow complete</p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950">Your application preview is ready.</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-600">This is a front-end preview. When the registration service is connected, this screen will confirm a submitted application and provide a reference number.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><button type="button" className={actionClassName} onClick={startAnother}>Start another application</button><Link href="/" className="inline-flex h-10 items-center justify-center rounded-md border border-zinc-200 px-5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50">Back to home</Link></div>
        </section>
      </ApplicationShell>
    );
  }

  if (screen === "review") {
    return (
      <ApplicationShell screen="review">
        <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[10px] font-bold uppercase tracking-[.14em] text-fuchsia-600">Review application</p>
          <h1 className="mt-2 text-xl font-bold tracking-tight text-zinc-950">Check your details before you submit.</h1>
          <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {isCorporate ? <><Detail label="Company name" value={values.companyName} /><Detail label="Owner / Director" value={values.ownerName} /><Detail label="Registration number" value={values.registrationNumber} /></> : <Detail label="Full name" value={values.fullName} />}
            <Detail label="Email address" value={values.email} /><Detail label="Phone number" value={values.phone} /><Detail label="Country" value={values.country} /><Detail label="Website" value={values.website} /><Detail label="Address" value={values.address} /><Detail label="Category" value={values.category} /><Detail label="Special category" value={values.specialCategory} /><Detail label="Additional notes" value={values.notes} />
          </dl>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><button type="button" onClick={() => setScreen("form")} className="inline-flex h-10 items-center justify-center rounded-md border border-zinc-200 px-5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50">Back to edit</button><button type="button" onClick={() => setScreen("complete")} className={actionClassName}>Confirm application</button></div>
        </section>
      </ApplicationShell>
    );
  }

  return (
    <ApplicationShell screen={screen}>
      <section className="text-center">
        <h1 className="text-2xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-3xl">Official Application Form for the<br className="hidden sm:block" /> Global Synergy Awards 2026</h1>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-5 text-zinc-500">Ready to showcase your achievements and be recognised as a leader in your field? Complete your official application and review the eligibility criteria before submitting.</p>
      </section>

      <form onSubmit={reviewApplication} className="mt-6 grid gap-3">
        <section className="rounded-lg border border-zinc-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between gap-3"><p className="text-[10px] font-bold text-zinc-800">Application type</p><button type="button" onClick={loadDemoDetails} className="text-[10px] font-semibold text-fuchsia-600 transition hover:text-fuchsia-800">Load demo details</button></div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => changeType("individual")} className={`h-9 rounded-md border text-[10px] font-bold uppercase tracking-[.06em] transition ${!isCorporate ? "border-transparent bg-[linear-gradient(90deg,#ffa31a,#f42d65_50%,#aa24c5)] text-white" : "border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50"}`}>Individual</button>
            <button type="button" onClick={() => changeType("corporate")} className={`h-9 rounded-md border text-[10px] font-bold uppercase tracking-[.06em] transition ${isCorporate ? "border-transparent bg-[linear-gradient(90deg,#ffa31a,#f42d65_50%,#aa24c5)] text-white" : "border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50"}`}>Corporate</button>
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-3 shadow-sm">
          <h2 className="text-[10px] font-bold text-zinc-800">Basic information</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {isCorporate ? <><Field label="Company name" required><input required value={values.companyName} onChange={(event) => change("companyName", event.target.value)} className={inputClassName} placeholder="Enter company name" /></Field><Field label="Owner / Director name" required><input required value={values.ownerName} onChange={(event) => change("ownerName", event.target.value)} className={inputClassName} placeholder="Enter owner or director name" /></Field><Field label="Company registration number" required><input required value={values.registrationNumber} onChange={(event) => change("registrationNumber", event.target.value)} className={inputClassName} placeholder="Enter registration number" /></Field></> : <Field label="Full name" required><input required value={values.fullName} onChange={(event) => change("fullName", event.target.value)} className={inputClassName} placeholder="Enter your full name" /></Field>}
            <Field label="Email address" required><input required type="email" value={values.email} onChange={(event) => change("email", event.target.value)} className={inputClassName} placeholder="Enter your email address" /></Field><Field label="Phone number" required><input required type="tel" value={values.phone} onChange={(event) => change("phone", event.target.value)} className={inputClassName} placeholder="Enter your phone number" /></Field><Field label="Country" required><select required value={values.country} onChange={(event) => change("country", event.target.value)} className={inputClassName}><option value="" disabled>Select the country</option>{countries.map((country) => <option key={country}>{country}</option>)}</select></Field><Field label="Website (optional)"><input type="url" value={values.website} onChange={(event) => change("website", event.target.value)} className={inputClassName} placeholder="Enter the website URL" /></Field><Field label="Address (optional)" className="sm:col-span-3"><textarea value={values.address} onChange={(event) => change("address", event.target.value)} className={textareaClassName} placeholder="Enter the company address" /></Field>
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-3 shadow-sm"><h2 className="text-[10px] font-bold text-zinc-800">Award category</h2><div className="mt-3"><Field label="Category" required><select required value={values.category} onChange={(event) => change("category", event.target.value)} className={inputClassName}><option value="" disabled>Select the category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></Field></div></section>

        <section className="rounded-lg border border-zinc-200 bg-white p-3 shadow-sm"><h2 className="text-[10px] font-bold text-zinc-800">Additional information</h2><div className="mt-3 grid gap-3"><Field label="Special category (optional)"><input value={values.specialCategory} onChange={(event) => change("specialCategory", event.target.value)} className={inputClassName} placeholder="Enter any special category information" /></Field><Field label="Additional notes (optional)"><textarea value={values.notes} onChange={(event) => change("notes", event.target.value)} className={textareaClassName} placeholder="Enter any additional information or notes" /></Field></div></section>

        <section className="mx-auto mt-2 w-fit rounded-md border border-zinc-200 bg-white p-3 shadow-sm" aria-labelledby="verification-title"><h2 id="verification-title" className="text-[10px] font-bold text-zinc-800">Verification</h2><label className="mt-2 flex items-center gap-2 text-[10px] text-zinc-600"><input required type="checkbox" className="h-3.5 w-3.5 accent-fuchsia-600" /> I&apos;m not a robot <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[9px] text-zinc-400">Demo check</span></label><p className="mt-2 max-w-xs text-[9px] leading-4 text-zinc-400">A real reCAPTCHA or equivalent verification service will be added when submissions go live.</p></section>
        <button type="submit" className={`${actionClassName} mt-1 w-full`}>Review application</button>
        {hasSubscribed && <p className="text-center text-[10px] text-zinc-400">Subscription preference recorded for this preview only.</p>}
      </form>

      {screen === "subscription" && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-sm"><section role="dialog" aria-modal="true" aria-labelledby="subscription-title" className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl sm:p-7"><p className="text-[10px] font-bold uppercase tracking-[.14em] text-fuchsia-600">Stay informed</p><h2 id="subscription-title" className="mt-2 text-2xl font-bold tracking-tight text-zinc-950">Subscribe before you apply.</h2><p className="mt-3 text-sm leading-6 text-zinc-600">Receive application updates, category announcements and key dates before you register your entry.</p><form onSubmit={continueFromSubscription} className="mt-5 grid gap-4"><Field label="Full name"><input value={subscriptionName} onChange={(event) => setSubscriptionName(event.target.value)} autoComplete="name" className={inputClassName} placeholder="Your full name" /></Field><Field label="Email address" required><input required value={subscriptionEmail} onChange={(event) => setSubscriptionEmail(event.target.value)} type="email" autoComplete="email" className={inputClassName} placeholder="you@example.com" /></Field><label className="flex gap-2 text-xs leading-5 text-zinc-600"><input required type="checkbox" className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-fuchsia-600" /> I would like to receive programme and application updates.</label><button className={`${actionClassName} mt-1 w-full`}>Continue to application</button><button type="button" onClick={continueWithDemo} className="text-xs font-semibold text-fuchsia-600 transition hover:text-fuchsia-800">Use the demo journey instead</button><p className="text-center text-[10px] leading-4 text-zinc-400">Preview only — subscription details are not sent or stored.</p></form></section></div>}
    </ApplicationShell>
  );
}

function ApplicationShell({ children, screen }: { children: React.ReactNode; screen: ApplicationScreen }) {
  return <div className="min-h-screen bg-white text-zinc-950"><Link href="/" className="fixed left-4 top-4 z-20 inline-flex rounded-full bg-zinc-950 px-3 py-1.5 text-[10px] font-semibold text-white shadow-sm transition hover:bg-zinc-800">← Back to home</Link><main id="main" className="mx-auto w-full max-w-2xl px-5 py-24 sm:px-8"><FlowSteps screen={screen} />{children}</main></div>;
}

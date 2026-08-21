"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { SegmentedRadioGroup } from "@/components/segmented-radio-group";

type InterestCategory = "Individual" | "Corporate";
type RegistrationStep = "application" | "subscription" | "payment" | "complete";
type SubscriptionPlanId = "standard" | "premium";

const registrationModalEnabled = true;
const countries = ["Sri Lanka", "Australia", "India", "Singapore", "United Kingdom", "United States", "Other"];
const awardCategories = ["Leadership", "Innovation", "Community impact", "Sustainability"];
const subscriptionPlans = [
  { id: "standard", name: "Standard entry", price: "$49.00", detail: "One award application" },
  { id: "premium", name: "Premium entry", price: "$99.00", detail: "One application with priority support" },
] as const;

type InterestFormValues = {
  fullName: string;
  companyName: string;
  ownerName: string;
  registrationNumber: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  address: string;
  awardCategory: string;
  specialCategory: string;
  notes: string;
};

type PaymentValues = {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  securityCode: string;
};

const emptyFormValues: InterestFormValues = {
  fullName: "",
  companyName: "",
  ownerName: "",
  registrationNumber: "",
  email: "",
  phone: "",
  country: "",
  website: "",
  address: "",
  awardCategory: "",
  specialCategory: "",
  notes: "",
};

const emptyPaymentValues: PaymentValues = {
  cardholderName: "",
  cardNumber: "",
  expiryDate: "",
  securityCode: "",
};

const modalInputClass = "modal-form-control mt-1.5 h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-violet focus:ring-0";
const modalTextareaClass = "modal-form-control mt-1.5 min-h-20 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-violet focus:ring-0";
const modalSelectClass = "modal-form-control mt-1.5 h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-950 shadow-sm outline-none transition focus:border-violet focus:ring-0";

export function ExpressionOfInterest() {
  const [selectedCategory, setSelectedCategory] = useState<InterestCategory>("Individual");
  const [category, setCategory] = useState<InterestCategory | null>(null);
  const [registrationStep, setRegistrationStep] = useState<RegistrationStep>("application");
  const [selectedPlanId, setSelectedPlanId] = useState<SubscriptionPlanId>("standard");
  const [formValues, setFormValues] = useState<InterestFormValues>(emptyFormValues);
  const [paymentValues, setPaymentValues] = useState<PaymentValues>(emptyPaymentValues);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const activationTimerRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => () => {
    if (activationTimerRef.current !== null) window.clearTimeout(activationTimerRef.current);
  }, []);

  useEffect(() => {
    if (!category) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCategory(null);
    };

    window.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => nameInputRef.current?.focus(), 0);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [category]);

  useEffect(() => {
    if (!category) return;

    const body = document.body;
    const root = document.documentElement;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = root.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [category]);

  useEffect(() => {
    modalContentRef.current?.scrollTo({ top: 0 });
  }, [registrationStep]);

  const openRegistration = (nextCategory: InterestCategory) => {
    setSelectedCategory(nextCategory);
    setRegistrationStep("application");
    setSelectedPlanId("standard");
    setFormValues(emptyFormValues);
    setPaymentValues(emptyPaymentValues);
    if (activationTimerRef.current !== null) window.clearTimeout(activationTimerRef.current);
    activationTimerRef.current = window.setTimeout(() => {
      setCategory(nextCategory);
      activationTimerRef.current = null;
    }, 380);
  };

  const closeRegistration = () => {
    setCategory(null);
    setRegistrationStep("application");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRegistrationStep("subscription");
  };

  const completeMockPayment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRegistrationStep("complete");
  };

  const changeFormValue = <Key extends keyof InterestFormValues>(key: Key, value: InterestFormValues[Key]) => {
    setFormValues((current) => ({ ...current, [key]: value }));
  };

  const changePaymentValue = <Key extends keyof PaymentValues>(key: Key, value: PaymentValues[Key]) => {
    setPaymentValues((current) => ({ ...current, [key]: value }));
  };

  const selectedPlan = subscriptionPlans.find((plan) => plan.id === selectedPlanId) ?? subscriptionPlans[0];

  return (
    <>
      <section aria-labelledby="expression-of-interest-title" className="relative w-full pt-5">
        <motion.span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left bg-paper/20"
          initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0.45 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <motion.p
              id="expression-of-interest-title"
              className="eyebrow expression-of-interest__title"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.46, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Expression of interest
            </motion.p>
            <motion.p
              className="mt-1 text-sm text-paper/72"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 9, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.46, delay: shouldReduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              Choose a pathway to open the registration form.
            </motion.p>
          </div>
          <motion.span
            className="hidden text-[10px] font-bold uppercase tracking-[.14em] text-paper/45 sm:block"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: shouldReduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            Register your interest
          </motion.span>
        </div>
        <SegmentedRadioGroup
          className="mt-4"
          ariaLabel="Expression of interest category"
          name="interest-category"
          value={selectedCategory}
          onValueChange={setSelectedCategory}
          onOptionActivate={registrationModalEnabled ? openRegistration : undefined}
          options={[
            { value: "Individual", label: "Individual" },
            { value: "Corporate", label: "Corporate" },
          ] as const}
        />
      </section>

      {registrationModalEnabled && category && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[5000] isolate flex items-center justify-center p-4 sm:p-8" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeRegistration(); }}>
          <div className="absolute inset-0 bg-white/20 backdrop-blur-sm" aria-hidden="true" />
          <div ref={modalContentRef} role="dialog" aria-modal="true" aria-labelledby="registration-title" className="modal-scrollbar relative z-10 max-h-[calc(100dvh-4rem)] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-xl border border-white/80 bg-white p-5 text-zinc-950 shadow-[0_32px_90px_rgba(42,29,67,.28)] sm:p-7">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-sm font-medium text-zinc-500">{registrationStep === "application" ? `${category} pathway` : registrationStep === "subscription" ? "Step 2 of 3 · Subscription" : registrationStep === "payment" ? "Step 3 of 3 · Mock payment gateway" : "Journey complete"}</p>
                <h2 id="registration-title" className="mt-1 text-xl font-semibold tracking-tight">{registrationStep === "application" ? "Official application form" : registrationStep === "subscription" ? "Choose your entry subscription" : registrationStep === "payment" ? "Secure payment preview" : "Subscription preview complete"}</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{registrationStep === "application" ? `Complete the fields below to preview the ${category.toLowerCase()} application journey.` : registrationStep === "subscription" ? "Choose a plan before continuing to the mock checkout. No payment is processed in this preview." : registrationStep === "payment" ? "Use any demo values to experience the payment step. Card details are not sent or stored." : "Your application and subscription flow has been completed in preview mode."}</p>
              </div>
              <button type="button" onClick={closeRegistration} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-zinc-200 text-xl leading-none text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900" aria-label="Close registration form">×</button>
            </div>

            {registrationStep === "application" && (
              <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                <section className="rounded-lg border border-zinc-200 p-4">
                  <h3 className="text-sm font-semibold">Basic information</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {category === "Corporate" ? <>
                      <label className="text-xs font-medium text-zinc-700">Company name *<input required value={formValues.companyName} onChange={(event) => changeFormValue("companyName", event.target.value)} className={modalInputClass} placeholder="Enter company name" /></label>
                      <label className="text-xs font-medium text-zinc-700">Owner / Director name *<input required value={formValues.ownerName} onChange={(event) => changeFormValue("ownerName", event.target.value)} className={modalInputClass} placeholder="Enter owner or director name" /></label>
                      <label className="text-xs font-medium text-zinc-700">Company registration number *<input required value={formValues.registrationNumber} onChange={(event) => changeFormValue("registrationNumber", event.target.value)} className={modalInputClass} placeholder="Enter registration number" /></label>
                    </> : <label className="text-xs font-medium text-zinc-700">Full name *<input ref={nameInputRef} required value={formValues.fullName} onChange={(event) => changeFormValue("fullName", event.target.value)} autoComplete="name" className={modalInputClass} placeholder="Enter your full name" /></label>}
                    <label className="text-xs font-medium text-zinc-700">Email address *<input required value={formValues.email} onChange={(event) => changeFormValue("email", event.target.value)} type="email" autoComplete="email" className={modalInputClass} placeholder="Enter your email address" /></label>
                    <label className="text-xs font-medium text-zinc-700">Phone number *<input required value={formValues.phone} onChange={(event) => changeFormValue("phone", event.target.value)} type="tel" autoComplete="tel" className={modalInputClass} placeholder="Enter your phone number" /></label>
                    <label className="text-xs font-medium text-zinc-700">Country *<select required value={formValues.country} onChange={(event) => changeFormValue("country", event.target.value)} className={modalSelectClass}><option value="" disabled>Select the country</option>{countries.map((country) => <option key={country}>{country}</option>)}</select></label>
                    <label className="text-xs font-medium text-zinc-700">Website (optional)<input value={formValues.website} onChange={(event) => changeFormValue("website", event.target.value)} type="url" className={modalInputClass} placeholder="Enter the website URL" /></label>
                    <label className="text-xs font-medium text-zinc-700 sm:col-span-3">Address (optional)<textarea value={formValues.address} onChange={(event) => changeFormValue("address", event.target.value)} className={modalTextareaClass} placeholder="Enter the company address" /></label>
                  </div>
                </section>
                <section className="rounded-lg border border-zinc-200 p-4">
                  <h3 className="text-sm font-semibold">Award category</h3>
                  <label className="mt-4 block text-xs font-medium text-zinc-700">Category *<select required value={formValues.awardCategory} onChange={(event) => changeFormValue("awardCategory", event.target.value)} className={modalSelectClass}><option value="" disabled>Select the category</option>{awardCategories.map((awardCategory) => <option key={awardCategory}>{awardCategory}</option>)}</select></label>
                </section>
                <section className="rounded-lg border border-zinc-200 p-4">
                  <h3 className="text-sm font-semibold">Additional information</h3>
                  <div className="mt-4 grid gap-3">
                    <label className="text-xs font-medium text-zinc-700">Special category (optional)<input value={formValues.specialCategory} onChange={(event) => changeFormValue("specialCategory", event.target.value)} className={modalInputClass} placeholder="Enter any special category information" /></label>
                    <label className="text-xs font-medium text-zinc-700">Additional notes (optional)<textarea value={formValues.notes} onChange={(event) => changeFormValue("notes", event.target.value)} className={modalTextareaClass} placeholder="Enter any additional information or notes" /></label>
                  </div>
                </section>
                <button type="submit" className="h-10 w-full rounded-md bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900">Submit application</button>
                <p className="text-center text-xs leading-5 text-zinc-500">Preview only — this full application form does not send or store your details.</p>
              </form>
            )}

            {registrationStep === "subscription" && (
              <section className="mt-6">
                <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Subscription plan">
                  {subscriptionPlans.map((plan) => (
                    <button key={plan.id} type="button" role="radio" aria-checked={selectedPlanId === plan.id} onClick={() => setSelectedPlanId(plan.id)} className={`rounded-lg border p-4 text-left transition ${selectedPlanId === plan.id ? "border-violet bg-violet/5 shadow-sm" : "border-zinc-200 bg-white hover:border-violet/45 hover:bg-zinc-50"}`}>
                      <span className="flex items-start justify-between gap-3"><span className="text-sm font-semibold text-zinc-950">{plan.name}</span><span className="text-sm font-semibold text-violet">{plan.price}</span></span>
                      <span className="mt-2 block text-xs leading-5 text-zinc-500">{plan.detail}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-4 rounded-lg border border-violet/20 bg-violet/5 p-4 text-sm leading-6 text-zinc-600"><span className="font-semibold text-zinc-950">Demo checkout:</span> plan prices are illustrative and this journey will not create a subscription or charge a card.</div>
                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button type="button" onClick={() => setRegistrationStep("application")} className="h-10 rounded-md border border-zinc-200 px-4 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50">Back to form</button>
                  <button type="button" onClick={() => setRegistrationStep("payment")} className="h-10 rounded-md bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800">Continue to payment</button>
                </div>
              </section>
            )}

            {registrationStep === "payment" && (
              <form onSubmit={completeMockPayment} className="mt-6 grid gap-4">
                <section className="rounded-lg border border-zinc-200 p-4">
                  <div className="flex items-center justify-between gap-4"><div><h3 className="text-sm font-semibold">Mock payment gateway</h3><p className="mt-1 text-xs leading-5 text-zinc-500">No financial details leave this browser.</p></div><span className="rounded-full bg-violet/10 px-3 py-1 text-xs font-semibold text-violet">{selectedPlan.price}</span></div>
                  <div className="mt-4 rounded-md bg-zinc-50 px-3 py-2 text-xs text-zinc-600"><span className="font-semibold text-zinc-900">{selectedPlan.name}</span> · {selectedPlan.detail}</div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <label className="text-xs font-medium text-zinc-700 sm:col-span-2">Name on card *<input required value={paymentValues.cardholderName} onChange={(event) => changePaymentValue("cardholderName", event.target.value)} autoComplete="cc-name" className={modalInputClass} placeholder="Asha Perera" /></label>
                    <label className="text-xs font-medium text-zinc-700 sm:col-span-2">Card number *<input required value={paymentValues.cardNumber} onChange={(event) => changePaymentValue("cardNumber", event.target.value)} inputMode="numeric" autoComplete="cc-number" className={modalInputClass} placeholder="4242 4242 4242 4242" /></label>
                    <label className="text-xs font-medium text-zinc-700">Expiry date *<input required value={paymentValues.expiryDate} onChange={(event) => changePaymentValue("expiryDate", event.target.value)} inputMode="numeric" autoComplete="cc-exp" className={modalInputClass} placeholder="MM / YY" /></label>
                    <label className="text-xs font-medium text-zinc-700">Security code *<input required value={paymentValues.securityCode} onChange={(event) => changePaymentValue("securityCode", event.target.value)} inputMode="numeric" autoComplete="cc-csc" className={modalInputClass} placeholder="123" /></label>
                  </div>
                </section>
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><button type="button" onClick={() => setRegistrationStep("subscription")} className="h-10 rounded-md border border-zinc-200 px-4 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50">Back to plans</button><button type="submit" className="h-10 rounded-md bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800">Pay {selectedPlan.price} (mock)</button></div>
                <p className="text-center text-xs leading-5 text-zinc-500">This is a payment gateway mock. No charge, account creation, or application save will occur.</p>
              </form>
            )}

            {registrationStep === "complete" && (
              <div className="mt-6 rounded-lg border border-violet/20 bg-violet/5 p-5">
                <p className="text-sm font-semibold text-zinc-950">Mock payment approved for {selectedPlan.name}.</p>
                <p className="mt-2 text-sm leading-6 text-zinc-600">In the live journey, this successful payment would continue to Cognito account creation and then securely save the applicant and application. This preview does neither.</p>
                <button type="button" onClick={closeRegistration} className="mt-5 h-10 w-full rounded-md bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800">Close preview</button>
              </div>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

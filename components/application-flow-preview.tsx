import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "./icons";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SectionLabel, TextLink } from "./ui";

type FlowKey = "individual" | "corporate" | "review" | "mock-payment" | "success" | "cancelled" | "status";

const flows: Record<FlowKey, { eyebrow: string; title: string; description: string; state: string; activeStep: number }> = {
  individual: { eyebrow: "Individual application", title: "Tell the story behind your work.", description: "This route will guide individual entrants through contact details, category selection, achievements, evidence and declarations.", state: "Applications are not yet open", activeStep: 1 },
  corporate: { eyebrow: "Corporate application", title: "Give your impact the context it deserves.", description: "This route will guide organisations through representative details, category selection, project evidence and declarations.", state: "Applications are not yet open", activeStep: 1 },
  review: { eyebrow: "Application review", title: "Review with confidence before you submit.", description: "A completed application will be summarised here before the applicant accepts the final declarations and proceeds to payment.", state: "No active application", activeStep: 4 },
  "mock-payment": { eyebrow: "Test payment", title: "A safe test, never a real charge.", description: "In preview and staging, this route will make mock-payment status visible without collecting card or bank details.", state: "No payment session", activeStep: 5 },
  success: { eyebrow: "Application received", title: "A clear record of what happens next.", description: "A valid, server-confirmed payment outcome will unlock a receipt, reference and secure status guidance here.", state: "No receipt available", activeStep: 5 },
  cancelled: { eyebrow: "Payment not completed", title: "Your work is saved. Your choice remains yours.", description: "A cancelled or failed payment will preserve the draft and provide a safe, direct route back to review.", state: "No payment session", activeStep: 5 },
  status: { eyebrow: "Application status", title: "Progress, without exposing private review notes.", description: "Authenticated applicants will see the permitted application and payment status, receipt and next steps here.", state: "Sign-in or secure link required", activeStep: 5 },
};

const steps = ["Your details", "Category", "Evidence", "Review", "Payment"];

export function ApplicationFlowPreview({ flow }: { flow: FlowKey }) {
  const content = flows[flow];
  return (
    <div className="theme-awards ambient-violet bg-paper">
      <div className="ceremony-hero bg-ink text-paper"><SiteHeader inverse wide /><main id="main"><section className="mx-auto max-w-[1440px] px-5 pb-16 pt-14 sm:px-8 lg:px-12 lg:pb-24 lg:pt-20"><SectionLabel number="/" light>{content.eyebrow}</SectionLabel><h1 className="display mt-8 max-w-4xl text-[clamp(3.8rem,7vw,7.2rem)] leading-[.86]">{content.title}</h1><p className="mt-9 max-w-xl text-lg leading-8 text-paper/75">{content.description}</p></section></main></div>
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20"><div className="grid gap-10 lg:grid-cols-[.8fr_1.4fr]"><SectionLabel number="01">Application flow</SectionLabel><div><ol className="grid gap-2 sm:grid-cols-5" aria-label="Application steps">{steps.map((step, index) => <li key={step} className={`border-t pt-3 text-sm ${index + 1 === content.activeStep ? "border-ink text-ink" : "border-ink/20 text-ink/45"}`}><span className="mr-2 font-mono text-[10px]">0{index + 1}</span>{step}</li>)}</ol><div className="mt-12 border-l-2 border-citron bg-[#e6e0d4] p-7 sm:p-10"><p className="eyebrow text-ink/45">Current state</p><h2 className="display mt-5 text-4xl leading-[.9]">{content.state}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-ink/65">This private preview does not accept, store or process applications. Fees, entry windows and payment configuration will only be shown after formal approval.</p><div className="mt-7 flex flex-wrap gap-4"><Link href="/apply" className="inline-flex items-center gap-3 bg-ink px-5 py-3.5 text-[11px] font-bold uppercase tracking-[.12em] text-paper hover:bg-[#353535]">Back to entry guide <ArrowRight className="h-4 w-4 text-citron" /></Link><TextLink href="/eligibility">Review eligibility guidance</TextLink></div></div></div></div></section>
      <section className="border-t border-ink/15"><div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 sm:flex-row sm:items-center sm:justify-between lg:px-12"><p className="max-w-xl text-sm leading-6 text-ink/60">The production workflow will use server-side validation, secure drafts, accessible error messages and a server-confirmed payment outcome.</p><Link href="/faq" className="link-arrow inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.12em]">Read the FAQ <ArrowUpRight className="h-4 w-4 text-citron" /></Link></div></section>
      <SiteFooter />
    </div>
  );
}

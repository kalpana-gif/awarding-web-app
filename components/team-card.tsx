"use client";

import { motion, useReducedMotion } from "framer-motion";

type TeamCardProps = {
  index: number;
  name: string;
  role: string;
  description: string;
  image: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
    tiktok: string;
    facebook: string;
  };
};

const socialPlatforms = [
  { key: "linkedin", label: "LinkedIn", icon: LinkedInIcon, hoverClassName: "hover:border-[#0a66c2] hover:bg-[#0a66c2]" },
  { key: "instagram", label: "Instagram", icon: InstagramIcon, hoverClassName: "hover:border-[#c13584] hover:bg-[#c13584]" },
  { key: "tiktok", label: "TikTok", icon: TikTokIcon, hoverClassName: "hover:border-[#00a5b5] hover:bg-[#00a5b5]" },
  { key: "facebook", label: "Facebook", icon: FacebookIcon, hoverClassName: "hover:border-[#1877f2] hover:bg-[#1877f2]" },
] as const;

export function TeamCard({ index, name, role, description, image, socialLinks }: TeamCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className="team-contact-card group relative h-[300px] overflow-hidden rounded-[1.5rem] bg-[var(--team-card-surface)] text-[var(--team-card-ink)] shadow-[0_24px_54px_rgba(44,29,73,.16)] ring-1 ring-[var(--team-card-border)] sm:h-[320px]"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.97 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={shouldReduceMotion ? undefined : { y: -10, scale: 1.012, zIndex: 1, boxShadow: "0 38px 76px rgba(80,58,150,.32)", transition: { type: "spring", stiffness: 320, damping: 23, mass: 0.72 } }}
      transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 180, damping: 20, delay: index * 0.09 }}
    >
      <div className="absolute inset-x-0 top-0 h-[48%] overflow-hidden" style={{ backgroundImage: "linear-gradient(115deg, var(--team-card-accent-start), var(--team-card-accent-end))" }}>
        <span className="absolute -left-[20%] -top-[40%] h-[100px] w-[100px] rounded-full border-[35px] border-white/10 blur-md transition-all duration-700 ease-out group-hover:left-[50%] group-hover:-top-[30%] group-hover:h-[140px] group-hover:w-[140px] group-hover:blur-none" aria-hidden="true" />
        <span className="absolute -right-12 -top-20 h-56 w-56 rounded-full border border-white/15 transition-transform duration-700 ease-out group-hover:scale-110" aria-hidden="true" />
      </div>
      <div className="absolute left-7 top-[74px] h-[118px] w-[118px] overflow-hidden rounded-full border-[6px] border-[var(--team-card-surface)] bg-[var(--team-card-image-surface)] shadow-xl sm:left-9 sm:top-[82px] sm:h-[132px] sm:w-[132px]">
        <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
      </div>

      <div className="relative flex h-full flex-col pl-[164px] pr-7 pt-10 sm:pl-[192px] sm:pr-9 sm:pt-11">
        <div className="min-h-[112px] text-white sm:min-h-[126px]">
          <p className="text-[9px] font-bold uppercase tracking-[.22em] text-white/65">Global Laurel Awards</p>
          <h2 className="mt-2 text-[clamp(1.35rem,2.35vw,2rem)] font-bold leading-none tracking-[-.04em]">{name}</h2>
          <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[.19em] text-white/75">{role}</p>
        </div>
        <p className="line-clamp-3 max-w-[24rem] text-[11px] leading-4 text-[var(--team-card-muted)]">{description}</p>
      </div>

      <nav className="absolute bottom-7 left-7 right-7 flex items-center gap-3 sm:bottom-8 sm:left-9 sm:right-9" aria-label={`${name}'s social media profiles`}>
        <div className="flex shrink-0 items-center gap-2">
          {socialPlatforms.map(({ key, label, icon: Icon, hoverClassName }) => (
            <a
              key={key}
              href={socialLinks[key]}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${name}'s ${label} profile`}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--team-card-border)] bg-[var(--team-card-surface)] text-[var(--team-card-muted)] transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:text-white ${hoverClassName}`}
            >
              <Icon />
            </a>
          ))}
        </div>
        <span className="h-px min-w-0 flex-1 bg-gradient-to-r from-[#c4a9e9] via-[#d7c1f1]/60 to-transparent" aria-hidden="true" />
      </nav>
    </motion.article>
  );
}

function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.06 18.9H5.12V9.43h2.94V18.9ZM6.59 8.14a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Zm12.31 10.76h-2.94v-4.61c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.69H9.72V9.43h2.82v1.29h.04a3.1 3.1 0 0 1 2.79-1.53c2.98 0 3.53 1.96 3.53 4.52v5.19Z" /></svg>;
}

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true"><rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5" stroke="currentColor" strokeWidth="2.15" /><circle cx="12" cy="12" r="4.15" stroke="currentColor" strokeWidth="2.15" /><circle cx="17.7" cy="6.45" r="1.25" fill="currentColor" /></svg>;
}

function TikTokIcon() {
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M16.69 3c.13 1.44.95 3.35 3.31 3.5v3.19a7.52 7.52 0 0 1-3.2-.88v6.51a5.68 5.68 0 1 1-5.67-5.68c.2 0 .4.01.59.03v3.17a2.66 2.66 0 1 0 1.95 2.56V3h3.02Z" /></svg>;
}

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M13.72 21v-8.2h2.75l.41-3.19h-3.16V7.58c0-.93.26-1.56 1.6-1.56H16.99V3.17a22.6 22.6 0 0 0-2.43-.12c-2.4 0-4.05 1.46-4.05 4.16v2.4H7.79v3.19h2.72V21h3.21Z" /></svg>;
}

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="group rounded-2xl border border-zinc-200/90 bg-white/95 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_8px_24px_-14px_rgba(24,24,27,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white hover:shadow-[0_14px_32px_-14px_rgba(24,24,27,0.14)] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:translate-y-0 dark:hover:border-white/20 dark:hover:bg-white/[0.05] dark:hover:shadow-none">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/[0.08] text-teal-700 transition-all duration-300 group-hover:border-teal-500/40 group-hover:bg-teal-500/15 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#00F2EA] dark:group-hover:border-[#00F2EA]/35 dark:group-hover:bg-[#00F2EA]/10 dark:group-hover:shadow-[0_0_24px_-6px_rgba(0,242,234,0.45)]">
        <Icon size={18} aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
        {title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        {description}
      </p>
    </article>
  )
}

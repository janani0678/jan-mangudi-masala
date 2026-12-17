interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
}

export function SubpageHero({
  eyebrow,
  title,
  intro,
  imageSrc,
  imageAlt,
}: SubpageHeroProps) {
  return (
    <section className="relative min-h-[58svh] md:min-h-[64svh] w-full overflow-hidden bg-mm-dark text-white flex items-end pt-32 pb-16 md:pb-20">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover opacity-65"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-mm-dark/90 via-mm-dark/45 to-mm-dark/65" />
      <span className="mm-light-wash" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[var(--gutter-x)]">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mm-brass mb-3">
          {eyebrow}
        </p>
        <h1 className="font-display text-[clamp(38px,5.2vw,72px)] font-normal uppercase leading-[0.96] text-white">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-white/75">
          {intro}
        </p>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";

type Crumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  imageSrc?: string;
  breadcrumbs?: Crumb[];
};

export default function PageHero({
  title,
  eyebrow,
  description,
  imageSrc = "/images/home-banner.jpg",
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative w-full min-h-[42vh] md:min-h-[52vh] overflow-hidden bg-slate-900">
      <Image
        src={imageSrc}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={70}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/65 to-slate-900/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/35" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(3,158,29,0.22),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[42vh] md:min-h-[52vh] max-w-6xl flex-col justify-end px-6 pb-12 pt-28 md:pb-16 md:pt-32">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/70">
            {breadcrumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`}>
                {index > 0 && <span className="mx-2 text-white/40">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.22em] text-brand-green-light/95">
            {eyebrow}
          </p>
        )}

        <div className="mt-3 h-1 w-12 rounded-full bg-[rgb(3,158,29)]" />

        <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl leading-tight">
          {title}
        </h1>

        {description && (
          <p className="mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-white/80">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

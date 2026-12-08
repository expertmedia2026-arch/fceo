import PageHero from "../../../components/hero/PageHero";

export default function CampusesPage() {
  return (
    <div>
      <PageHero eyebrow="About" title="Campuses" />
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Main Campus", img: "/images/3.jfif" },
            { title: "Annex Campus", img: "/images/4.jfif" },
            { title: "ICT Building", img: "/images/ict/1.png" },
          ].map((c) => (
            <div key={c.title} className="rounded-xl overflow-hidden border border-black/[.08] dark:border-white/[.145] bg-white/70 dark:bg-white/5">
              <div className="aspect-video">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{c.title}</h3>
                <p className="text-sm text-black/70 dark:text-white/70">Brief description coming soon.</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}



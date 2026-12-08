import PageHero from "../../../components/hero/PageHero";

export default function AboutHistoryPage() {
  return (
    <div>
      <PageHero eyebrow="About" title="Our History" />
      <section className="max-w-5xl mx-auto px-6 py-12">
        <ol className="relative border-s border-black/10 dark:border-white/20">
          {[
            { year: "2019", text: "Founding of the College" },
            { year: "2021", text: "First cohort admitted" },
            { year: "2023", text: "Launch of ICT/Innovation Unit" },
            { year: "2025", text: "Accreditation of new programmes" },
          ].map((item) => (
            <li key={item.year} className="mb-10 ms-6">
              <span className="absolute -start-5 flex h-10 w-10 items-center justify-center rounded-full bg-[rgb(3,158,29)] text-white text-xs font-semibold">{item.year}</span>
              <h3 className="text-lg font-semibold mt-1 ml-2">{item.text}</h3>
              <p className="text-sm text-black/70 dark:text-white/70 mt-1 ml-2">Brief description goes here describing the milestone and its impact.</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}



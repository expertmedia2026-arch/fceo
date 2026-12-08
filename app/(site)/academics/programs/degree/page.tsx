import Link from "next/link";
import PageHero from "../../../../components/hero/PageHero";

const UPCOMING_PROGRAMMES = [
  "B.Sc Biology",
  "B.Sc Mathematics",
  "B.Sc Chemistry",
  "B.Sc Physics",
  "B.Sc Physical & Health Education",
  "B.Ed Hausa",
  "B.Ed Islamic Studies",
  "B.Ed English",
  "B.Ed Arabic",
];

export default function DegreePage() {
  return (
    <div>
      <PageHero
        eyebrow="Academics"
        title="Degree Programme"
        description="A new pathway for advanced teacher education at Federal College of Education, Ofeme-Ohuhu."
        breadcrumbs={[{ label: "Programs" }, { label: "Degree" }]}
      />

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="overflow-hidden rounded-2xl border border-[rgb(3,158,29)]/20 bg-gradient-to-br from-[rgb(3,158,29)]/10 via-white to-emerald-50 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] p-6 md:p-10">
            <div>
              <span className="inline-flex items-center rounded-full border border-[rgb(3,158,29)]/25 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[rgb(3,158,29)]">
                Coming Soon
              </span>
              <h2 className="mt-4 text-2xl md:text-3xl font-bold text-[#142034] tracking-tight">
                Degree Programme Starting Soon
              </h2>
              <p className="mt-4 text-black/75 leading-relaxed">
                Federal College of Education, Ofeme-Ohuhu is preparing to launch its Degree Programme as part of
                its expanding commitment to quality teacher education. This new academic pathway will build on the
                College’s NCE foundation and open opportunities for students seeking bachelor’s-level training in
                education and related fields.
              </p>
              <p className="mt-4 text-black/75 leading-relaxed">
                The programme is being developed to meet national standards, strengthen professional competence, and
                equip future educators with the knowledge, skills, and values needed for effective classroom practice
                and educational leadership.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/admission/application-form"
                  className="inline-flex h-11 items-center rounded-lg bg-[rgb(3,158,29)] px-5 text-sm font-medium text-white hover:bg-[rgb(2,140,25)] transition"
                >
                  Apply for Current Programmes
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center rounded-lg border border-black/10 bg-white px-5 text-sm font-medium text-[#142034] hover:border-[rgb(3,158,29)]/40 hover:text-[rgb(3,158,29)] transition"
                >
                  Contact Admissions
                </Link>
              </div>
            </div>

            <aside className="rounded-xl border border-black/[.08] bg-white p-6">
              <h3 className="text-lg font-semibold text-[#142034]">What to Expect</h3>
              <ul className="mt-4 space-y-3 text-sm text-black/75">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[rgb(3,158,29)]" />
                  Curriculum aligned with national teacher education requirements
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[rgb(3,158,29)]" />
                  Strong focus on teaching practice and professional development
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[rgb(3,158,29)]" />
                  Pathways for NCE graduates seeking degree advancement
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[rgb(3,158,29)]" />
                  Official admission details to be announced before launch
                </li>
              </ul>
              <div className="mt-6 rounded-lg bg-[rgb(3,158,29)] px-4 py-4 text-white">
                <p className="text-xs uppercase tracking-wide text-white/80">Status</p>
                <p className="mt-1 font-semibold">Programme development in progress</p>
                <p className="mt-2 text-sm text-white/90">
                  Watch this page and College announcements for opening dates and entry requirements.
                </p>
              </div>
            </aside>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-[#142034]">About the Degree Pathway</h2>
            <p className="mt-4 text-black/75 leading-relaxed">
              The forthcoming Degree Programme will deepen academic preparation in subject mastery, pedagogy,
              educational research, and classroom leadership. It is designed for candidates who wish to advance
              beyond the NCE and contribute meaningfully to Nigeria’s education system as professionally trained
              graduate teachers.
            </p>
            <p className="mt-4 text-black/75 leading-relaxed">
              As preparations continue, the College is aligning academic structures, staffing, and learning
              resources to ensure a strong start. Prospective applicants are encouraged to remain informed through
              the College website, Admissions Office, and official notices.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-[#142034]">Proposed Programme Areas</h2>
            <p className="mt-2 text-sm text-black/60">
              Subject combinations under consideration for the Degree launch include:
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {UPCOMING_PROGRAMMES.map((title) => (
                <div
                  key={title}
                  className="rounded-xl border border-black/[.08] bg-white px-4 py-3 text-sm font-medium text-[#142034]"
                >
                  {title}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

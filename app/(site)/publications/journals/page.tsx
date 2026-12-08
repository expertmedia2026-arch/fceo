import Link from "next/link";
import PageHero from "../../../components/hero/PageHero";

const JOURNALS = [
  {
    title: "FCEO Journal of Education",
    focus: "Teacher education, pedagogy, curriculum studies, and educational administration",
    frequency: "Biannual",
    status: "Active",
  },
  {
    title: "Journal of Arts & Social Sciences Education",
    focus: "Arts, social sciences, civic education, and humanities teaching",
    frequency: "Annual",
    status: "Active",
  },
  {
    title: "Journal of Science Education",
    focus: "Science teaching methods, laboratory practice, and STEM education",
    frequency: "Annual",
    status: "Active",
  },
  {
    title: "Journal of Language & Literary Studies",
    focus: "Language education, linguistics, literature, and communication skills",
    frequency: "Annual",
    status: "Active",
  },
  {
    title: "Journal of Vocational & Technical Education",
    focus: "Skills development, entrepreneurship, and vocational teacher preparation",
    frequency: "Annual",
    status: "Active",
  },
  {
    title: "Early Childhood & Primary Education Review",
    focus: "Early childhood care, primary education studies, and child development",
    frequency: "Annual",
    status: "Active",
  },
];

const FOCUS_AREAS = [
  "Teacher education and professional practice",
  "Curriculum development and implementation",
  "Teaching methods and classroom innovation",
  "Educational assessment and quality assurance",
  "Language, literacy, and communication",
  "Science, technology, and vocational education",
  "Educational psychology and counselling",
  "Community engagement and educational outreach",
];

const SUBMISSION_STEPS = [
  {
    step: "01",
    title: "Prepare Manuscript",
    text: "Ensure your paper is original, properly referenced, and aligned with the journal’s scope and formatting guidelines.",
  },
  {
    step: "02",
    title: "Submit for Screening",
    text: "Send manuscripts through the approved College publications channel for preliminary editorial screening.",
  },
  {
    step: "03",
    title: "Peer Review",
    text: "Accepted submissions undergo peer review for academic quality, originality, and contribution to teacher education.",
  },
  {
    step: "04",
    title: "Revision & Publication",
    text: "Authors revise as required. Approved papers are scheduled for publication in the relevant journal issue.",
  },
];

const GUIDELINES = [
  "Submissions must be original and not under consideration elsewhere.",
  "Authors should follow ethical research and proper citation practices.",
  "Plagiarism and research misconduct are not tolerated.",
  "Manuscripts should use clear academic English and approved referencing style.",
  "Where human participants are involved, ethical approval must be indicated.",
  "All authors listed must have made a genuine contribution to the work.",
];

export default function JournalsPage() {
  return (
    <div>

      <PageHero
        eyebrow="Publications"
        title="Journals"
        description="Academic journals promoting research, scholarship, and professional practice in teacher education"
      />

      <nav className="bg-white border-y border-black/[.08]">
        <div className="max-w-6xl mx-auto px-6 overflow-x-auto">
          <ul className="flex gap-6 py-3 text-sm whitespace-nowrap">
            <li>
              <Link className="hover:underline text-black/80" href="/publications/library">
                Library
              </Link>
            </li>
            <li>
              <Link className="text-[rgb(3,158,29)] font-medium" href="/publications/journals">
                Journals
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        <section className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-2xl md:text-3xl font-semibold">About Our Journals</h2>
            <p className="text-black/80 leading-relaxed">
              The journals of Federal College of Education, Ofeme-Ohuhu provide a scholarly platform for staff,
              students, and education professionals to publish research that advances teacher education, professional
              practice, innovation, and societal development.
            </p>
            <p className="text-black/80 leading-relaxed">
              In line with the College Quality Assurance Policy, publications are expected to follow ethical research
              practices, proper referencing, academic integrity, and dissemination of findings that contribute to
              educational improvement.
            </p>
            <p className="text-black/80 leading-relaxed">
              Our journals support interdisciplinary collaboration across Schools and Departments, encourage evidence-based
              inquiry, and strengthen the College’s research and publication culture.
            </p>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
              <h3 className="font-semibold text-lg">Editorial Office</h3>
              <p className="mt-3 text-sm text-black/70">Publications Unit</p>
              <p className="mt-1 font-medium">College Journals Desk</p>
              <p className="mt-4 text-sm text-black/70">Contact</p>
              <p className="mt-1 text-sm">journals@fceofemeohuhu.edu.ng</p>
              <p className="mt-1 text-sm">+234 808 506 9125</p>
            </div>
            <div className="rounded-xl border border-black/[.08] p-6 bg-[rgb(3,158,29)] text-white">
              <h3 className="font-semibold text-lg">Visit the Library</h3>
              <p className="mt-2 text-sm text-white/90">
                Access print journals, serials, and research support services.
              </p>
              <Link
                href="/publications/library"
                className="inline-block mt-4 bg-white text-[rgb(3,158,29)] px-4 py-2 rounded font-medium text-sm hover:bg-white/90 transition"
              >
                Go to Library
              </Link>
            </div>
          </aside>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">College Journals</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            Current College journal titles supporting research and scholarship across academic programmes.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {JOURNALS.map((journal) => (
              <div key={journal.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70 flex flex-col">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs uppercase tracking-wide text-[rgb(3,158,29)] font-medium">
                    {journal.status}
                  </span>
                  <span className="text-xs text-black/55">{journal.frequency}</span>
                </div>
                <h3 className="mt-3 font-semibold leading-snug">{journal.title}</h3>
                <p className="mt-2 text-sm text-black/75 leading-relaxed flex-1">{journal.focus}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
            <h2 className="text-xl md:text-2xl font-semibold">Thematic Focus</h2>
            <p className="mt-2 text-sm text-black/70">
              Preferred areas of contribution across College journals include:
            </p>
            <ul className="mt-4 space-y-2 list-disc ps-5 text-sm text-black/80">
              {FOCUS_AREAS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
            <h2 className="text-xl md:text-2xl font-semibold">Publication Ethics</h2>
            <ul className="mt-4 space-y-2.5 list-disc ps-5 text-sm text-black/80">
              {GUIDELINES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">Submission Process</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            Manuscripts are processed through a structured editorial pathway to maintain academic quality and integrity.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUBMISSION_STEPS.map((item) => (
              <div key={item.step} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <p className="text-2xl font-semibold text-[rgb(3,158,29)]">{item.step}</p>
                <h3 className="mt-2 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-black/75 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-black/[.08] overflow-hidden">
          <div className="bg-[rgb(3,158,29)] px-6 py-4">
            <h2 className="text-xl md:text-2xl font-semibold text-white">For Authors & Readers</h2>
          </div>
          <div className="p-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-semibold">Staff Contributors</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Academic staff are encouraged to publish relevant research, conference papers, and professional
                practice insights in College and reputable external journals.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Student Research</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Outstanding student projects and supervised research may be considered for publication after
                departmental recommendation and editorial review.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Access & Archives</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Current and back issues are available through the College Library and Publications Unit. Enquiries on
                previous volumes may be directed to the editorial office.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

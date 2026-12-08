import Link from "next/link";
import PageHero from "../../../components/hero/PageHero";

const SERVICES = [
  {
    title: "Reference & Research Support",
    text: "Assistance with locating academic materials, citation guidance, and research enquiry support for staff and students.",
  },
  {
    title: "Circulation Services",
    text: "Borrowing, renewal, and return of books and other print resources under approved library regulations.",
  },
  {
    title: "Reading & Study Spaces",
    text: "Quiet reading rooms and study areas maintained for individual and group academic work.",
  },
  {
    title: "Digital Resources",
    text: "Access to digital learning materials and online academic resources where available.",
  },
  {
    title: "User Orientation",
    text: "Library orientation for new students and staff on collections, rules, and effective use of resources.",
  },
  {
    title: "Current Journals & Periodicals",
    text: "Access to current journals and publications supporting teaching, learning, and research.",
  },
];

const COLLECTIONS = [
  {
    title: "General Collection",
    text: "Core textbooks and reference materials across Education, Arts, Sciences, Languages, and Vocational studies.",
  },
  {
    title: "Education & Pedagogy",
    text: "Resources on teaching methods, curriculum studies, educational psychology, and professional teacher preparation.",
  },
  {
    title: "Reference Works",
    text: "Dictionaries, encyclopedias, handbooks, and other quick-reference materials for academic use.",
  },
  {
    title: "Serials & Journals",
    text: "Current and bound journals supporting research, publications, and continuous professional development.",
  },
  {
    title: "Special Collections",
    text: "College publications, reports, and selected materials of institutional and educational interest.",
  },
  {
    title: "E-Resources",
    text: "Digital catalogues and electronic learning resources to support flexible access to information.",
  },
];

const HOURS = [
  { day: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
  { day: "Saturday", time: "9:00 AM – 2:00 PM" },
  { day: "Sunday & Public Holidays", time: "Closed" },
];

const RULES = [
  "Maintain silence and orderly conduct within reading areas.",
  "Present a valid College identity card when borrowing materials.",
  "Return borrowed items on or before the due date.",
  "Do not mark, tear, or damage library materials.",
  "Mobile phones should be on silent mode in reading rooms.",
  "Food and drinks are not permitted in reading spaces.",
];

export default function LibraryPage() {
  return (
    <div>

      <PageHero
        eyebrow="Publications"
        title="College Library"
        description="Supporting teaching, learning, and research at Federal College of Education, Ofeme-Ohuhu"
      />

      <nav className="bg-white border-y border-black/[.08]">
        <div className="max-w-6xl mx-auto px-6 overflow-x-auto">
          <ul className="flex gap-6 py-3 text-sm whitespace-nowrap">
            <li>
              <Link className="text-[rgb(3,158,29)] font-medium" href="/publications/library">
                Library
              </Link>
            </li>
            <li>
              <Link className="hover:underline text-black/80" href="/publications/journals">
                Journals
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        <section className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-2xl md:text-3xl font-semibold">About the Library</h2>
            <p className="text-black/80 leading-relaxed">
              The College Library is the central information and knowledge hub of Federal College of Education,
              Ofeme-Ohuhu. It provides relevant academic resources and services that support teacher education,
              research, professional development, and lifelong learning for staff and students.
            </p>
            <p className="text-black/80 leading-relaxed">
              In line with the College Quality Assurance Policy, the Library ensures availability of adequate and
              relevant books, current journals and publications, digital learning resources where practicable, properly
              maintained facilities, suitable reading spaces, appropriate opening hours, and effective user assistance.
            </p>
            <p className="text-black/80 leading-relaxed">
              Our collections cover the academic programmes of the College across Education, Arts and Social Sciences,
              Languages, Sciences, Vocational and Technical Education, and Early Childhood Care / Primary Education
              Studies.
            </p>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
              <h3 className="font-semibold text-lg">Library Leadership</h3>
              <p className="mt-3 text-sm text-black/70">College Librarian</p>
              <p className="mt-1 font-medium">Office of the Librarian</p>
              <p className="mt-4 text-sm text-black/70">Contact</p>
              <p className="mt-1 text-sm">library@fceofemeohuhu.edu.ng</p>
              <p className="mt-1 text-sm">+234 808 506 9125</p>
            </div>
            <div className="rounded-xl border border-black/[.08] p-6 bg-[rgb(3,158,29)] text-white">
              <h3 className="font-semibold text-lg">Need Journals?</h3>
              <p className="mt-2 text-sm text-white/90">
                Browse College journals and academic publications.
              </p>
              <Link
                href="/publications/journals"
                className="inline-block mt-4 bg-white text-[rgb(3,158,29)] px-4 py-2 rounded font-medium text-sm hover:bg-white/90 transition"
              >
                View Journals
              </Link>
            </div>
          </aside>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">Services</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            The Library provides academic and support services designed to improve teaching, learning, and research
            outcomes across the College.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div key={service.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <div className="h-1 w-10 bg-[rgb(3,158,29)] rounded mb-4" />
                <h3 className="font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm text-black/75 leading-relaxed">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">Collections</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            Resources are continually updated to support approved curricula, research activities, and professional
            teacher preparation.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((item) => (
              <div key={item.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <h3 className="font-semibold text-[rgb(3,158,29)]">{item.title}</h3>
                <p className="mt-2 text-sm text-black/75 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
            <h2 className="text-xl md:text-2xl font-semibold">Opening Hours</h2>
            <ul className="mt-5 space-y-3">
              {HOURS.map((row) => (
                <li
                  key={row.day}
                  className="flex items-start justify-between gap-4 border-b border-black/[.06] pb-3 last:border-0 last:pb-0"
                >
                  <span className="text-sm font-medium">{row.day}</span>
                  <span className="text-sm text-black/70 text-right">{row.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-black/55">
              Hours may be adjusted during examinations, vacation periods, or official College events.
            </p>
          </div>

          <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
            <h2 className="text-xl md:text-2xl font-semibold">Library Regulations</h2>
            <ul className="mt-5 space-y-2.5 list-disc ps-5 text-sm text-black/80">
              {RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-xl border border-black/[.08] overflow-hidden">
          <div className="bg-[rgb(3,158,29)] px-6 py-4">
            <h2 className="text-xl md:text-2xl font-semibold text-white">Membership & Access</h2>
          </div>
          <div className="p-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-semibold">Students</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Registered students of the College may use library facilities and borrow materials with a valid student
                identity card, subject to approved borrowing limits.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Staff</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Academic and non-teaching staff have access to collections, research support, and borrowing privileges
                in line with institutional library guidelines.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Visitors</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                External researchers and visitors may be granted reading access upon approval by the Librarian and
                presentation of appropriate identification.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

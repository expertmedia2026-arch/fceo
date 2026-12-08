import Link from "next/link";
import PageHero from "../../../components/hero/PageHero";

const PROGRAMMES = [
  {
    title: "Football",
    text: "Inter-school and inter-college football competitions that promote teamwork, discipline, and campus spirit.",
  },
  {
    title: "Athletics",
    text: "Track and field events supporting fitness, talent discovery, and representation at institutional competitions.",
  },
  {
    title: "Indoor Games",
    text: "Table tennis, badminton, chess, and other indoor sports for recreational and competitive participation.",
  },
  {
    title: "Volleyball & Basketball",
    text: "Team sports programmes that strengthen coordination, leadership, and healthy competition among students.",
  },
  {
    title: "Fitness & Recreation",
    text: "Regular fitness activities and recreational programmes for staff and students across the College community.",
  },
  {
    title: "Sports Leadership",
    text: "Training student sports officials, captains, and volunteers in organization, fair play, and event management.",
  },
];

const RESPONSIBILITIES = [
  "Coordinate College sports programmes, competitions, and recreational activities.",
  "Maintain sports facilities, equipment, and playing grounds for safe use.",
  "Organize inter-school and inter-college sporting events.",
  "Identify and develop student sporting talent for institutional representation.",
  "Promote physical fitness, discipline, teamwork, and sportsmanship.",
  "Collaborate with Student Affairs and other units on campus wellness activities.",
  "Prepare athletes and teams for approved external competitions.",
  "Ensure fair play, safety standards, and orderly conduct during sporting events.",
];

const FACILITIES = [
  { title: "Football Field", text: "Main playing field for training sessions and competitive matches." },
  { title: "Athletics Track Area", text: "Space for sprint, relay, and general athletic drills and events." },
  { title: "Indoor Games Hall", text: "Facility for table tennis, board games, and indoor recreational sports." },
  { title: "Court Spaces", text: "Areas designated for volleyball, basketball, and related court games." },
  { title: "Sports Equipment Store", text: "Managed inventory of balls, kits, nets, and training equipment." },
  { title: "Changing / Support Areas", text: "Support spaces for teams during training and competition days." },
];

const CALENDAR = [
  { period: "Beginning of Semester", activity: "Sports orientation and team registration" },
  { period: "Mid-Semester", activity: "Inter-school competitions and recreational leagues" },
  { period: "Sports Week", activity: "College Sports Festival and awards presentation" },
  { period: "End of Session", activity: "Talent review, facility assessment, and annual report" },
];

export default function SportsCouncilPage() {
  return (
    <div>

      <PageHero
        eyebrow="Directorates"
        title="Sports Council"
        description="Promoting fitness, talent, teamwork, and healthy campus life at FCE Ofeme-Ohuhu"
      />

      <nav className="bg-white border-y border-black/[.08]">
        <div className="max-w-6xl mx-auto px-6 overflow-x-auto">
          <ul className="flex gap-6 py-3 text-sm whitespace-nowrap">
            <li>
              <Link className="hover:underline text-black/80" href="/ict">
                ICT Center
              </Link>
            </li>
            <li>
              <Link className="text-[rgb(3,158,29)] font-medium" href="/directorates/sports-council">
                Sports Council
              </Link>
            </li>
            <li>
              <Link className="hover:underline text-black/80" href="/directorates/works-department">
                Works Department
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        <section className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-2xl md:text-3xl font-semibold">About the Sports Council</h2>
            <p className="text-black/80 leading-relaxed">
              The Sports Council of Federal College of Education, Ofeme-Ohuhu coordinates sporting activities,
              recreational programmes, and physical fitness initiatives for students and staff. It supports a
              balanced campus culture where academic excellence is complemented by health, discipline, and
              teamwork.
            </p>
            <p className="text-black/80 leading-relaxed">
              Through organized competitions, training sessions, and inter-school events, the Council develops
              sporting talent, strengthens school spirit, and promotes fair play across the College community.
            </p>
            <p className="text-black/80 leading-relaxed">
              The Council works with Student Affairs, Schools, and relevant College units to ensure that sports
              facilities are utilized effectively and that sporting programmes remain inclusive, safe, and well
              coordinated.
            </p>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
              <h3 className="font-semibold text-lg">Council Leadership</h3>
              <p className="mt-3 text-sm text-black/70">Director / Sports Coordinator</p>
              <p className="mt-1 font-medium">Sports Council Office</p>
              <p className="mt-4 text-sm text-black/70">Contact</p>
              <p className="mt-1 text-sm">sports@fceofemeohuhu.edu.ng</p>
              <p className="mt-1 text-sm">+234 808 506 9125</p>
            </div>
            <div className="rounded-xl border border-black/[.08] p-6 bg-[rgb(3,158,29)] text-white">
              <h3 className="font-semibold text-lg">Join a Team</h3>
              <p className="mt-2 text-sm text-white/90">
                Students interested in competitive or recreational sports should register with the Sports Council
                at the start of each semester.
              </p>
            </div>
          </aside>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">Sports Programmes</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            Structured sporting programmes designed to build fitness, skill, and healthy competition across the
            College.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMMES.map((item) => (
              <div key={item.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <div className="h-1 w-10 bg-[rgb(3,158,29)] rounded mb-4" />
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-black/75 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
            <h2 className="text-xl md:text-2xl font-semibold">Key Responsibilities</h2>
            <ul className="mt-4 space-y-2.5 list-disc ps-5 text-sm text-black/80">
              {RESPONSIBILITIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
            <h2 className="text-xl md:text-2xl font-semibold">Sports Calendar Highlights</h2>
            <ul className="mt-5 space-y-3">
              {CALENDAR.map((row) => (
                <li
                  key={row.period}
                  className="flex items-start justify-between gap-4 border-b border-black/[.06] pb-3 last:border-0 last:pb-0"
                >
                  <span className="text-sm font-medium">{row.period}</span>
                  <span className="text-sm text-black/70 text-right">{row.activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">Facilities</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            Sports facilities are maintained to support training, recreation, and competitive events for the College
            community.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((item) => (
              <div key={item.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <h3 className="font-semibold text-[rgb(3,158,29)]">{item.title}</h3>
                <p className="mt-2 text-sm text-black/75 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-black/[.08] overflow-hidden">
          <div className="bg-[rgb(3,158,29)] px-6 py-4">
            <h2 className="text-xl md:text-2xl font-semibold text-white">Participation & Conduct</h2>
          </div>
          <div className="p-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-semibold">Eligibility</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Registered students and staff of the College may participate in approved sports programmes, subject
                to Council guidelines and medical fitness where required.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Sportsmanship</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                All participants are expected to uphold fair play, respect for officials and opponents, and proper
                use of College sports facilities and equipment.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Safety</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Training and competitions are organized with attention to safety. Injuries and facility concerns
                should be reported promptly to the Sports Council Office.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

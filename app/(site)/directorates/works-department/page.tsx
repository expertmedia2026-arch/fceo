import Link from "next/link";
import PageHero from "../../../components/hero/PageHero";

const SERVICES = [
  {
    title: "Building Maintenance",
    text: "Routine and corrective maintenance of classrooms, offices, hostels, laboratories, and other College buildings.",
  },
  {
    title: "Electrical Services",
    text: "Power distribution support, lighting repairs, and electrical safety checks across campus facilities.",
  },
  {
    title: "Plumbing & Water Supply",
    text: "Maintenance of water systems, sanitation facilities, and related plumbing infrastructure.",
  },
  {
    title: "Roads & Drainage",
    text: "Upkeep of campus access roads, walkways, drainage channels, and erosion-control measures.",
  },
  {
    title: "Grounds & Environment",
    text: "Campus beautification, waste management support, and maintenance of open spaces and landscaping.",
  },
  {
    title: "Project Supervision",
    text: "Technical support and site supervision for approved construction, renovation, and facility upgrade projects.",
  },
];

const RESPONSIBILITIES = [
  "Maintain College buildings, utilities, and physical infrastructure in functional condition.",
  "Respond promptly to works requests from Schools, Departments, and administrative units.",
  "Inspect facilities regularly and report defects requiring urgent attention.",
  "Ensure safe handling of maintenance tools, materials, and technical equipment.",
  "Support campus cleanliness, sanitation, and environmental upkeep.",
  "Supervise contractors and artisans engaged for approved works projects.",
  "Maintain records of maintenance activities, materials used, and completed jobs.",
  "Advise Management on facility improvement priorities and resource needs.",
];

const FOCUS_AREAS = [
  { title: "Lecture Halls & Classrooms", text: "Repairs, seating, fixtures, ventilation, and readiness for teaching." },
  { title: "Offices & Administrative Blocks", text: "Maintenance of workspaces, fittings, and service utilities." },
  { title: "Hostels & Student Areas", text: "Support for living spaces, sanitation, and related campus facilities." },
  { title: "Laboratories & Workshops", text: "Upkeep of specialized spaces used for practical instruction." },
  { title: "Utilities Infrastructure", text: "Electrical, water, and related utility systems across campus." },
  { title: "Security Infrastructure Support", text: "Assistance with fencing, lighting, and physical access facilities." },
];

const REQUEST_STEPS = [
  {
    step: "01",
    title: "Submit Request",
    text: "Departments and units submit works requests describing the fault, location, and urgency.",
  },
  {
    step: "02",
    title: "Assessment",
    text: "Works officers inspect the site, confirm requirements, and determine materials and timeline.",
  },
  {
    step: "03",
    title: "Execution",
    text: "Approved repairs or maintenance works are carried out by assigned technical staff or contractors.",
  },
  {
    step: "04",
    title: "Verification",
    text: "Completed works are checked with the requesting unit and documented for records.",
  },
];

export default function WorksDepartmentPage() {
  return (
    <div>

      <PageHero
        eyebrow="Directorates"
        title="Works Department"
        description="Maintaining a safe, functional, and conducive campus environment"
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
              <Link className="hover:underline text-black/80" href="/directorates/sports-council">
                Sports Council
              </Link>
            </li>
            <li>
              <Link className="text-[rgb(3,158,29)] font-medium" href="/directorates/works-department">
                Works Department
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        <section className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-2xl md:text-3xl font-semibold">About the Works Department</h2>
            <p className="text-black/80 leading-relaxed">
              The Works Department of Federal College of Education, Ofeme-Ohuhu is responsible for the
              maintenance, repair, and upkeep of the College’s physical facilities and infrastructure. It
              supports teaching, learning, research, and administration by ensuring that campus buildings and
              utilities remain safe, functional, and conducive for use.
            </p>
            <p className="text-black/80 leading-relaxed">
              The Department covers building maintenance, electrical and plumbing services, roads and drainage,
              grounds keeping, and technical supervision of approved facility projects. It works closely with
              Management and other units to prioritize maintenance needs and implement lasting solutions.
            </p>
            <p className="text-black/80 leading-relaxed">
              In line with the College Quality Assurance Policy, the Works Department contributes to a safe and
              well-maintained institutional environment through regular inspections, corrective action, and
              responsible resource utilization.
            </p>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
              <h3 className="font-semibold text-lg">Department Leadership</h3>
              <p className="mt-3 text-sm text-black/70">Head of Works / Director</p>
              <p className="mt-1 font-medium">Works Department Office</p>
              <p className="mt-4 text-sm text-black/70">Contact</p>
              <p className="mt-1 text-sm">works@fceofemeohuhu.edu.ng</p>
              <p className="mt-1 text-sm">+234 808 506 9125</p>
            </div>
            <div className="rounded-xl border border-black/[.08] p-6 bg-[rgb(3,158,29)] text-white">
              <h3 className="font-semibold text-lg">Report a Fault</h3>
              <p className="mt-2 text-sm text-white/90">
                Offices and departments should report facility faults promptly for assessment and scheduled
                maintenance response.
              </p>
            </div>
          </aside>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">Core Services</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            Technical and maintenance services that keep College facilities operational for academic and
            administrative activities.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((item) => (
              <div key={item.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <div className="h-1 w-10 bg-[rgb(3,158,29)] rounded mb-4" />
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-black/75 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">Facility Focus Areas</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            Priority areas of maintenance coverage across the College campus.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FOCUS_AREAS.map((item) => (
              <div key={item.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <h3 className="font-semibold text-[rgb(3,158,29)]">{item.title}</h3>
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
            <h2 className="text-xl md:text-2xl font-semibold">Working Hours</h2>
            <ul className="mt-5 space-y-3">
              <li className="flex items-start justify-between gap-4 border-b border-black/[.06] pb-3">
                <span className="text-sm font-medium">Monday – Friday</span>
                <span className="text-sm text-black/70 text-right">8:00 AM – 4:00 PM</span>
              </li>
              <li className="flex items-start justify-between gap-4 border-b border-black/[.06] pb-3">
                <span className="text-sm font-medium">Emergency Call-outs</span>
                <span className="text-sm text-black/70 text-right">As approved by Management</span>
              </li>
              <li className="flex items-start justify-between gap-4">
                <span className="text-sm font-medium">Weekends & Public Holidays</span>
                <span className="text-sm text-black/70 text-right">On essential duty only</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-black/55">
              Urgent faults affecting safety, power, or water supply should be reported immediately to the Works
              Office.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-semibold">Works Request Process</h2>
          <p className="mt-2 text-black/70 max-w-3xl">
            A simple pathway for reporting and completing facility maintenance across the College.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REQUEST_STEPS.map((item) => (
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
            <h2 className="text-xl md:text-2xl font-semibold text-white">Standards & Safety</h2>
          </div>
          <div className="p-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-semibold">Quality of Work</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Maintenance and repairs are expected to meet approved technical standards and restore facilities to
                safe, usable condition.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Workplace Safety</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Works staff and contractors must follow safety procedures, especially for electrical, elevated, and
                construction-related tasks.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Accountability</h3>
              <p className="mt-2 text-sm text-black/75 leading-relaxed">
                Materials, tools, and job records are managed responsibly to support transparency and effective use
                of College resources.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

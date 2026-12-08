import PageHero from "../../../components/hero/PageHero";

const PARTS = [
  { id: "part-one", label: "Part One: Foundation" },
  { id: "part-two", label: "Part Two: Framework" },
  { id: "part-three", label: "Part Three: Responsibilities" },
  { id: "part-four", label: "Part Four: Monitoring" },
  { id: "part-five", label: "Part Five: Implementation" },
  { id: "appendix", label: "Appendix" },
];

const OBJECTIVES = [
  "Establish and maintain appropriate quality standards for academic and non-academic activities.",
  "Monitor the effective implementation of approved curricula and academic programmes.",
  "Evaluate teaching effectiveness, student learning experiences and academic outcomes.",
  "Ensure that academic assessments, examinations and certification processes are credible, fair and transparent.",
  "Promote regular evaluation of staff performance and professional competence.",
  "Assess the adequacy and functionality of classrooms, laboratories, workshops, libraries and other learning facilities.",
  "Monitor the effectiveness of administrative departments, directorates, units and other service delivery points.",
  "Promote research, innovation, publications and community engagement.",
  "Strengthen student support services, welfare, discipline and participation in institutional governance.",
  "Ensure compliance with regulatory standards, institutional policies and approved procedures.",
  "Establish effective mechanisms for receiving, investigating and addressing complaints and feedback.",
  "Promote accountability in the management of institutional resources.",
  "Encourage evidence-based decision-making and institutional planning.",
  "Establish a system for identifying institutional weaknesses and implementing corrective measures.",
  "Promote a sustainable culture of quality consciousness among staff and students.",
];

const SCOPE_ITEMS = [
  "Office of the Provost and other management offices",
  "Schools and Academic Departments",
  "Directorate of Academic Planning",
  "Directorate of Quality Assurance",
  "Registry and Administrative departments",
  "Bursary Department",
  "Library services",
  "ICT and Management Information Systems",
  "Student Affairs Division",
  "Works and Services Department",
  "Health Services",
  "Security Services",
  "Teaching Practice activities",
  "Entrepreneurship and skills development programmes (SIWES)",
  "Research and publications",
  "Examinations and academic records",
  "Procurement and stores",
  "Student Union Government and recognized student associations",
  "All other directorates, units, committees and institutional service points",
];

const PRINCIPLES = [
  {
    title: "Commitment to Excellence",
    text: "The College shall continuously strive to maintain high standards in teaching, learning, research, administration and service delivery.",
  },
  {
    title: "Institutional Responsibility",
    text: "Quality assurance shall be the responsibility of every member of the College community.",
  },
  {
    title: "Transparency and Accountability",
    text: "Quality assurance activities shall be conducted openly, fairly and objectively. Individuals and departments shall be accountable for their responsibilities and performance.",
  },
  {
    title: "Continuous Improvement",
    text: "The College shall regularly review its activities, identify weaknesses and implement appropriate improvements.",
  },
  {
    title: "Evidence-Based Decision-Making",
    text: "Decisions relating to quality shall be informed by reliable records, assessment reports, feedback, performance indicators and other relevant evidence.",
  },
  {
    title: "Fairness and Objectivity",
    text: "Quality assessments shall be conducted without discrimination, victimization, favouritism or personal bias.",
  },
  {
    title: "Stakeholder Participation",
    text: "Staff, students, employers, alumni, parents, regulatory agencies and other stakeholders shall be encouraged to contribute to institutional quality improvement.",
  },
  {
    title: "Professional Integrity",
    text: "Academic and administrative activities shall be guided by honesty, ethical conduct, professional competence and respect for institutional regulations.",
  },
  {
    title: "Confidentiality",
    text: "Information obtained during quality assurance exercises shall be handled responsibly and shared only with authorized persons, subject to applicable laws and institutional procedures.",
  },
];

const FRAMEWORK_AREAS = [
  "Academic quality assurance",
  "Teaching and learning",
  "Curriculum implementation",
  "Assessment and examination management",
  "Research and innovation",
  "Staff recruitment, development and performance",
  "Student admission, progression and welfare",
  "Administrative and management services",
  "Financial management and accountability",
  "Infrastructure and learning resources",
  "Library and information services",
  "ICT and digital services",
  "Health, safety and environmental management",
  "Community engagement and institutional partnerships",
  "Monitoring, evaluation and institutional performance",
];

const RESPONSIBILITIES = [
  {
    title: "26.1 Governing Council",
    items: [
      "Provide overall policy direction and institutional oversight.",
      "Approve the institutional Quality Assurance Policy.",
      "Provide strategic support and ensure that adequate resources are considered.",
      "Review major institutional quality assurance reports where necessary.",
      "Promote accountability and institutional effectiveness.",
    ],
  },
  {
    title: "26.2 The Provost",
    items: [
      "Provide overall leadership and ensure implementation across the College.",
      "Promote institutional commitment to quality assurance.",
      "Ensure compliance with approved standards.",
      "Support the Directorate of Quality Assurance.",
      "Review reports and direct appropriate corrective actions.",
      "Ensure cooperation by departments and directorates.",
    ],
  },
  {
    title: "26.3 College Management",
    items: [
      "Coordinate implementation through administration and resource allocation.",
      "Consider reports submitted by the Directorate.",
      "Approve improvement measures within its authority.",
      "Ensure identified weaknesses are addressed.",
      "Monitor departmental and directorate performance.",
    ],
  },
  {
    title: "26.4 Directorate of Quality Assurance",
    items: [
      "Develop and review quality assurance instruments.",
      "Coordinate internal quality assurance exercises.",
      "Conduct periodic academic and administrative inspections.",
      "Monitor teaching and learning activities.",
      "Coordinate student evaluation of teaching.",
      "Review departmental and directorate performance reports.",
      "Monitor compliance with NCCE standards.",
      "Coordinate institutional self-assessment and programme reviews.",
      "Collect, analyze and interpret quality assurance data.",
      "Prepare institutional quality assurance reports.",
      "Monitor implementation of recommendations.",
      "Advise Management on quality improvement.",
      "Maintain quality assurance records and support external accreditation.",
      "Promote quality awareness and develop institutional quality indicators.",
    ],
  },
  {
    title: "26.5 Director of Quality Assurance",
    items: [
      "Provide leadership and professional direction.",
      "Prepare annual quality assurance plans.",
      "Coordinate monitoring and evaluation exercises.",
      "Supervise quality assurance personnel.",
      "Prepare reports for Management.",
      "Liaise with NCCE and other relevant agencies.",
      "Coordinate departmental quality assurance activities.",
      "Monitor corrective actions and recommend improvements.",
    ],
  },
  {
    title: "26.6 Schools, Deans and Heads of Departments",
    items: [
      "Ensure effective curriculum implementation.",
      "Monitor lecturers’ attendance and lecture delivery.",
      "Ensure proper examination procedures.",
      "Maintain accurate academic records.",
      "Conduct departmental self-assessments.",
      "Respond to observations and implement recommendations.",
      "Submit periodic performance reports.",
      "Ensure proper use of departmental facilities.",
    ],
  },
  {
    title: "26.7 Heads of Administrative Departments and Directors",
    items: [
      "Maintain proper administrative records.",
      "Ensure timely delivery of services.",
      "Monitor staff performance.",
      "Identify operational challenges.",
      "Respond to quality assurance observations.",
      "Submit periodic reports and implement approved measures.",
    ],
  },
  {
    title: "26.8 Quality Assurance Representatives",
    items: [
      "Serve as liaison between units and the Directorate.",
      "Assist in collecting quality assurance information.",
      "Monitor compliance with approved standards.",
      "Coordinate unit self-assessment exercises.",
      "Report challenges and follow up recommendations.",
    ],
  },
  {
    title: "26.9 Staff and Students",
    items: [
      "Support quality assurance activities by providing accurate information.",
      "Participate in evaluation exercises.",
      "Comply with approved institutional standards.",
      "Contribute constructively to institutional improvement.",
    ],
  },
];

const PERFORMANCE_INDICATORS = [
  { area: "Teaching and Learning", indicators: "Lecture attendance, completion of course contents, classroom observation reports" },
  { area: "Curriculum Implementation", indicators: "Compliance with approved curriculum and course specifications" },
  { area: "Examination Management", indicators: "Examination moderation, timely marking and result processing" },
  { area: "Student Performance", indicators: "Pass rates, progression rates and completion rates" },
  { area: "Staff Development", indicators: "Number of staff participating in professional development" },
  { area: "Research", indicators: "Research output, publications and conference participation" },
  { area: "Student Welfare", indicators: "Availability and effectiveness of student support services" },
  { area: "Infrastructure", indicators: "Adequacy, functionality and maintenance of facilities" },
  { area: "Library Services", indicators: "Availability, utilization and adequacy of learning resources" },
  { area: "Administration", indicators: "Timeliness, accuracy and efficiency of service delivery" },
  { area: "ICT", indicators: "Availability and functionality of digital services" },
  { area: "Financial Management", indicators: "Budget compliance, financial reporting and audit observations" },
  { area: "Community Engagement", indicators: "Outreach activities and stakeholder participation" },
  { area: "Regulatory Compliance", indicators: "Compliance with NCCE and other applicable standards" },
];

const IMPLEMENTATION_PHASES = [
  {
    title: "Phase One: Policy Approval and Dissemination",
    text: "Present the policy to Management, obtain approval from the appropriate authorities, disseminate it to Schools, Departments, Directorates and Units, and sensitize staff and students.",
  },
  {
    title: "Phase Two: Development of Quality Assurance Instruments",
    text: "Develop classroom observation forms, lecturer evaluation questionnaires, student satisfaction questionnaires, departmental self-assessment forms, administrative service evaluation forms, infrastructure checklists, Teaching Practice monitoring forms, examination monitoring forms and corrective-action forms.",
  },
  {
    title: "Phase Three: Institutional Baseline Assessment",
    text: "Conduct an initial assessment of academic programmes, administrative services, personnel and physical facilities. Findings shall provide a baseline for future comparisons.",
  },
  {
    title: "Phase Four: Routine Monitoring and Evaluation",
    text: "Commence regular quality assurance activities across the College in accordance with an approved schedule.",
  },
  {
    title: "Phase Five: Reporting and Corrective Action",
    text: "Communicate findings to relevant authorities and monitor implementation of improvement measures.",
  },
  {
    title: "Phase Six: Annual Review",
    text: "Assess the effectiveness of implementation and recommend necessary improvements.",
  },
];

const EXPECTED_OUTCOMES = [
  "Improved quality of teaching and learning.",
  "Better compliance with NCCE minimum standards.",
  "Improved academic performance and student progression.",
  "More credible examination and assessment procedures.",
  "Improved staff commitment and professional effectiveness.",
  "Greater efficiency in administrative service delivery.",
  "Better maintenance and utilization of institutional facilities.",
  "Improved student welfare and satisfaction.",
  "Stronger research and publication activities.",
  "Improved institutional accountability and transparency.",
  "Better preparation for external accreditation exercises.",
  "Improved stakeholder confidence in the College.",
  "A stronger institutional culture of quality and continuous improvement.",
];

const INSTRUMENTS = [
  { sn: 1, name: "Lecturer Evaluation Form", purpose: "Assess lecturers’ effectiveness" },
  { sn: 2, name: "Classroom Observation Form", purpose: "Monitor lecture delivery" },
  { sn: 3, name: "Departmental Assessment Form", purpose: "Evaluate departmental performance" },
  { sn: 4, name: "Administrative Performance Form", purpose: "Assess administrative efficiency" },
  { sn: 5, name: "Student Satisfaction Form", purpose: "Measure students’ experiences" },
  { sn: 6, name: "Infrastructure Inspection Form", purpose: "Assess facilities and equipment" },
  { sn: 7, name: "Examination Monitoring Form", purpose: "Monitor examination procedures" },
  { sn: 8, name: "Teaching Practice Monitoring Form", purpose: "Assess Teaching Practice activities" },
  { sn: 9, name: "Library Assessment Form", purpose: "Evaluate library services" },
  { sn: 10, name: "Staff Development Assessment Form", purpose: "Monitor staff training and development" },
  { sn: 11, name: "Corrective Action Form", purpose: "Monitor implementation of recommendations" },
  { sn: 12, name: "Annual Quality Assurance Report Template", purpose: "Document institutional performance" },
];

const CALENDAR = [
  { period: "First month of First Semester", activity: "Departmental and administrative baseline assessment" },
  { period: "Second month", activity: "Classroom observation and lecture monitoring" },
  { period: "Third month", activity: "Student evaluation of lecturers" },
  { period: "Fourth month", activity: "Infrastructure and facilities inspection" },
  { period: "Examination period", activity: "Examination monitoring" },
  { period: "End of first semester", activity: "Semester quality assurance report" },
  { period: "First month of Second Semester", activity: "Follow-up assessment and corrective action monitoring" },
  { period: "Second month", activity: "Administrative and departmental assessment" },
  { period: "Third month", activity: "Student satisfaction assessment" },
  { period: "Fourth month", activity: "Internal programme review" },
  { period: "Examination period", activity: "Examination monitoring" },
  { period: "End of academic session", activity: "Annual institutional quality assurance report" },
];

const SCORE_BANDS = [
  { score: "80–100%", classification: "Excellent" },
  { score: "70–79%", classification: "Very Good" },
  { score: "60–69%", classification: "Good" },
  { score: "50–59%", classification: "Satisfactory" },
  { score: "Below 50%", classification: "Requires Improvement" },
];

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <h3 className="text-xl md:text-2xl font-semibold text-[rgb(3,158,29)]">
      <span className="text-black/40 mr-2">{number}</span>
      {title}
    </h3>
  );
}

function PartBanner({ id, label }: { id: string; label: string }) {
  return (
    <div id={id} className="scroll-mt-24 rounded-xl bg-[rgb(3,158,29)] text-white px-5 py-4">
      <p className="text-sm uppercase tracking-widest text-white/80">Quality Assurance Policy</p>
      <h2 className="text-xl md:text-2xl font-semibold mt-1">{label}</h2>
    </div>
  );
}

export default function QAPolicyPage() {
  return (
    <div>

      <PageHero
        eyebrow="About"
        title="Quality Assurance Policy"
        description="Federal College of Education, Ofeme-Ohuhu · December 2026"
      />

      <nav className="bg-white border-y border-black/[.08] sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 overflow-x-auto">
          <ul className="flex gap-5 py-3 text-sm whitespace-nowrap">
            {PARTS.map((part) => (
              <li key={part.id}>
                <a className="hover:underline text-black/80 hover:text-[rgb(3,158,29)]" href={`#${part.id}`}>
                  {part.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <article className="max-w-6xl mx-auto px-6 py-12 space-y-14 text-black/85 leading-relaxed">
        {/* PART ONE */}
        <section className="space-y-10">
          <PartBanner id="part-one" label="Part One: Introduction and Policy Foundation" />

          <div className="space-y-4">
            <SectionHeading number="1.0" title="Introduction" />
            <p>
              Quality assurance is a fundamental instrument for achieving institutional excellence, sustaining educational standards
              and ensuring effective service delivery in modern higher education institutions. In the contemporary educational
              environment, the quality of an institution is measured not merely by its academic programmes, certificates awarded or
              number of graduates produced, but also by the relevance of its curriculum, effectiveness of teaching and learning,
              professional competence of its workforce, integrity of its assessment processes, adequacy of its infrastructure,
              efficiency of its administrative systems and the overall experiences and achievements of its students.
            </p>
            <p>
              Federal College of Education, Ofeme-Ohuhu, recognizes that excellence in teacher education requires a deliberate,
              systematic and sustainable approach to quality management. As an institution committed to preparing competent,
              innovative, ethically responsible and professionally equipped teachers, the College acknowledges its responsibility to
              maintain standards that are consistent with national educational objectives, regulatory requirements and emerging
              global best practices in teacher preparation.
            </p>
            <p>
              The College therefore considers quality assurance an essential component of institutional governance, strategic
              planning, academic development and operational effectiveness. It shall be integrated into the everyday activities of
              all Schools, Departments, Directorates, administrative units and service delivery points, rather than treated as an
              occasional exercise undertaken only in preparation for accreditation or external evaluation.
            </p>
            <p>
              This Quality Assurance Policy establishes a comprehensive institutional framework for planning, implementing,
              monitoring, evaluating and continuously improving the academic, administrative and support services of the College.
              It defines the quality standards, operational procedures, institutional responsibilities, performance indicators and
              accountability mechanisms required to promote excellence and ensure that institutional objectives are achieved
              effectively and sustainably.
            </p>
            <p>
              The policy is designed to strengthen internal quality assurance, complement external regulatory assessment, promote
              compliance with the National Commission for Colleges of Education (NCCE) Minimum Standards and other applicable
              educational regulations and establish a functional system for identifying institutional gaps and implementing
              appropriate corrective and preventive measures.
            </p>
            <p>
              Quality assurance shall operate on the principles of shared responsibility, transparency, accountability, fairness,
              professional integrity, inclusiveness and continuous improvement. Management, academic staff, non-teaching staff,
              students and other relevant stakeholders shall therefore be actively involved in promoting and sustaining
              institutional quality.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="2.0" title="Background and Rationale" />
            <p>
              The changing nature of teacher education in Nigeria requires Colleges of Education to maintain high standards in
              curriculum delivery, professional preparation, research, institutional administration and student development.
            </p>
            <p>
              As an institution responsible for contributing to the preparation of competent, knowledgeable, skilled and
              professionally responsible teachers, Federal College of Education, Ofeme-Ohuhu, has a responsibility to ensure that
              its academic programmes and institutional operations meet established standards.
            </p>
            <p>
              The National Commission for Colleges of Education (NCCE), as the regulatory body responsible for teacher education
              in Colleges of Education, provides minimum standards and accreditation requirements for the sector. In line with
              these requirements, the College recognizes the importance of establishing an effective internal quality assurance
              system that complements external accreditation, monitoring and evaluation activities.
            </p>
            <p>
              This policy is developed to establish a structured approach to quality assurance; promote excellence in teaching,
              learning and academic service delivery; ensure compliance with relevant regulatory requirements; strengthen
              accountability and transparency; improve staff effectiveness and professional development; promote student
              satisfaction and academic achievement; and ensure that academic programmes remain relevant to contemporary
              educational and societal needs.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
              <SectionHeading number="3.0" title="Vision Statement" />
              <p className="mt-3">
                To establish a sustainable institutional quality assurance system that promotes academic excellence, professional
                integrity, effective administration, accountability and continuous improvement in all activities of Federal College
                of Education, Ofeme-Ohuhu.
              </p>
            </div>
            <div className="rounded-xl border border-black/[.08] p-6 bg-white/70">
              <SectionHeading number="4.0" title="Mission Statement" />
              <p className="mt-3">
                To develop, implement and sustain effective quality assurance mechanisms that ensure the delivery of relevant,
                accessible and high-quality teacher education, supported by efficient administrative services, competent personnel,
                adequate facilities and a strong commitment to institutional excellence.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <SectionHeading number="5.0" title="Policy Goal" />
            <p>
              The overall goal of this policy is to institutionalize a functional and sustainable quality assurance system that
              guarantees the maintenance of academic standards, administrative efficiency, effective service delivery and
              continuous institutional development.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="6.0" title="Specific Objectives" />
            <ul className="grid gap-2 sm:grid-cols-2 list-disc ps-5">
              {OBJECTIVES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <SectionHeading number="7.0" title="Scope of the Policy" />
            <p>
              This policy shall apply to all academic and non-academic activities of Federal College of Education, Ofeme-Ohuhu.
              It shall cover:
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 list-disc ps-5">
              {SCOPE_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              The policy shall apply to all members of staff, students, contractors, service providers and other individuals or
              organizations undertaking activities on behalf of the College.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="8.0" title="Guiding Principles of Quality Assurance" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRINCIPLES.map((principle) => (
                <div key={principle.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                  <h4 className="font-semibold">{principle.title}</h4>
                  <p className="mt-2 text-sm">{principle.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PART TWO */}
        <section className="space-y-10">
          <PartBanner id="part-two" label="Part Two: Institutional Quality Assurance Framework" />

          <div className="space-y-4">
            <SectionHeading number="9.0" title="Institutional Quality Assurance Framework" />
            <p>
              The College shall operate an integrated quality assurance framework covering the following areas. Each area shall
              have clearly defined standards, performance indicators, monitoring procedures and reporting responsibilities.
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 list-disc ps-5">
              {FRAMEWORK_AREAS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <SectionHeading number="10.0" title="Academic Quality Assurance" />
            <p>
              Academic quality assurance shall ensure that all programmes offered by the College meet approved academic standards
              and provide students with the knowledge, skills, competencies and professional attitudes required for effective
              teaching and other relevant career opportunities.
            </p>
            <p>
              The College shall ensure that all academic programmes are approved by the appropriate regulatory authorities before
              implementation; departments use current approved NCCE minimum standards and relevant curriculum documents; academic
              activities follow approved academic calendars; lecturers prepare course outlines and instructional materials before
              each semester; courses are delivered according to approved specifications and credit requirements; students are
              informed about course objectives and assessment procedures; departments maintain accurate records of lectures,
              attendance and assessments; teaching and learning are regularly monitored; academic programmes are periodically
              reviewed; and accreditation recommendations are properly implemented.
            </p>
            <p>
              The Directorate of Quality Assurance shall work with the Directorate of Academic Planning, Deans, Heads of
              Departments and other relevant offices to ensure compliance.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="11.0" title="Quality Assurance in Teaching and Learning" />
            <p>
              Effective teaching and learning are central to the Dual Mandate of the College. Lecturers shall prepare adequately
              for assigned courses, follow approved course contents and instructional schedules, use appropriate teaching methods,
              demonstrate mastery of their subject areas, make suitable use of instructional materials and technology, encourage
              critical thinking and problem-solving, complete approved course content and maintain professional relationships with
              students.
            </p>
            <p>
              The Directorate of Quality Assurance, in collaboration with Academic departments, shall conduct periodic classroom
              observations to assess lecturer preparedness, attendance and punctuality, mastery of subject matter, communication,
              use of instructional materials, student participation, classroom management, coverage of course content and overall
              teaching effectiveness.
            </p>
            <p>
              Students shall be provided with opportunities to evaluate teaching effectiveness through approved evaluation
              instruments. Departments with practical components shall ensure adequate practical training. Laboratories,
              workshops, studios, demonstration farms and specialized facilities shall be maintained and equipped.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="12.0" title="Curriculum Development and Implementation" />
            <p>
              The College shall ensure that all academic programmes are implemented in accordance with approved curriculum
              requirements and regulatory standards. Departments shall maintain current copies of approved curriculum documents.
              Course contents shall be consistent with approved programme requirements, curriculum implementation shall be
              monitored and lecturers shall ensure adequate coverage of prescribed contents. Practical and professional components
              shall receive appropriate attention. Curriculum gaps and implementation challenges shall be identified and reported.
              Departments shall periodically assess programme relevance to current educational and labour-market needs, and
              recommendations for improvement shall be submitted through the appropriate academic structures.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="13.0" title="Quality Assurance in Examinations and Student Assessment" />
            <p>
              The College shall maintain credible, transparent and reliable assessment procedures that accurately reflect
              students’ academic achievements. The policy shall cover continuous assessment, semester examinations, practical
              examinations, teaching practice assessment and other approved assessment activities.
            </p>
            <p>
              Examination questions shall be based on approved course contents, appropriately structured and moderated before use.
              Marking schemes shall be prepared alongside questions, examination materials shall be handled securely, and
              timetables shall be communicated in good time. Examinations shall be conducted according to approved regulations.
              Continuous assessment shall follow approved NCCE and institutional guidelines. Internal moderation shall be
              compulsory for relevant examinations, while external moderation shall be conducted where required. Results shall be
              accurately computed, checked and approved. Academic records shall be securely maintained, complaints shall be
              addressed through established procedures, and results shall be released within approved timelines.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="14.0" title="Quality Assurance in Teaching Practice" />
            <p>
              Teaching Practice is an important component of professional teacher preparation. Placements shall be properly
              coordinated, students shall receive orientation before deployment and placement schools shall provide appropriate
              teaching and learning environments. Supervisors shall possess relevant professional experience and supervision visits
              shall follow approved schedules. Students’ lesson plans, teaching methods, classroom management and professional
              conduct shall be assessed. Cooperating schools shall be encouraged to provide constructive feedback. Teaching
              Practice records shall be documented, challenges shall be reported and addressed, and assessment procedures shall be
              reviewed periodically.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="15.0" title="Research, Innovation and Publication Quality" />
            <p>
              The College shall promote research that contributes to educational development, professional practice, innovation
              and societal advancement. It shall encourage staff and students to undertake relevant research, promote ethical
              research practices, encourage publication in reputable academic journals, monitor research activities and outcomes,
              require proper referencing and acknowledgement of sources, discourage plagiarism and research misconduct, encourage
              collaboration and interdisciplinary studies, and promote dissemination of findings. Research involving human
              participants or animals shall comply with applicable ethical requirements and receive appropriate institutional
              approval before commencement.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="16.0" title="Staff Recruitment, Development and Performance" />
            <p>
              The quality of an institution depends significantly on the competence, commitment and professional conduct of its
              workforce. Recruitment and placement shall follow approved government and institutional procedures. Staff shall
              possess required academic and professional qualifications, recruitment shall be transparent and merit-based,
              responsibilities shall reflect qualifications and experience, records shall be maintained and new employees shall
              receive orientation.
            </p>
            <p>
              The College shall encourage continuous staff development through workshops, seminars, conferences, professional
              training, further studies, ICT training, leadership development, research, publications and professional
              certification. Staff performance shall be evaluated in accordance with approved regulations for both academic and
              non-teaching staff.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="17.0" title="Student Admission, Progression and Academic Records" />
            <p>
              The College shall maintain transparent admission procedures and ensure that students are admitted in accordance with
              approved entry requirements. Quality assurance shall cover compliance with admission requirements, verification of
              credentials, accurate admission records, registration and course enrolment, monitoring of academic progression,
              secure academic records, fair result processing, handling of academic complaints, graduation and certification
              processes. Admission and registration procedures shall be reviewed regularly to minimize unnecessary delays.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="18.0" title="Student Welfare and Support Services" />
            <p>
              The College recognizes that students require a supportive environment to achieve their academic and personal
              development goals. Where hostel accommodation is provided, cleanliness, sanitation, safety, water supply,
              electricity and general living conditions shall be monitored. Students shall have access to appropriate health
              services and emergency medical support. Guidance and counselling shall be available for academic, career, personal
              and social concerns. Sports and recreational programmes shall be promoted.
            </p>
            <p>
              Accessible channels shall be established for students to report concerns relating to academic activities, welfare,
              administration and facilities. The College shall promote a safe and respectful environment free from sexual
              harassment, bullying, intimidation, discrimination and other forms of abuse.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="19.0" title="Administrative and Management Quality Assurance" />
            <p>
              All administrative departments, directorates, units and offices shall operate in accordance with approved
              responsibilities, procedures and service standards. The Registry shall maintain accurate institutional, personnel and
              student records; manage official correspondence; document committee meetings; and ensure effective records
              management and retrieval. The Bursary shall maintain transparent financial procedures covering budget preparation,
              revenue collection, expenditure control, payroll, financial reporting, documentation and compliance with financial
              regulations. Procurement and stores management shall promote transparency, value for money and proper utilization of
              resources in line with applicable public procurement laws and government regulations.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="20.0" title="Financial Management and Accountability" />
            <p>
              The College shall promote prudent financial management and responsible utilization of public resources. Quality
              assurance shall focus on compliance with financial regulations, transparency in revenue and expenditure, budget
              monitoring, documentation of transactions, regular financial reporting, internal controls, asset management,
              implementation of audit recommendations and prevention of financial irregularities and waste. The Directorate of
              Quality Assurance shall not replace the statutory functions of the Bursary or Internal Audit. It shall assess the
              effectiveness of relevant institutional processes and make recommendations where weaknesses are identified.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="21.0" title="Infrastructure and Physical Facilities" />
            <p>
              The College shall maintain a safe, functional and conducive environment for teaching, learning, research and
              administration. Inspections shall cover lecture theatres and classrooms, offices, laboratories and workshops,
              libraries and reading rooms, ICT facilities, hostels, toilets and sanitation, water supply, electricity, roads and
              drainage, sports facilities, security infrastructure, fire safety equipment and waste disposal facilities.
              Assessments shall consider availability, adequacy, functionality, cleanliness, safety and maintenance.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="22.0" title="Library and Information Services" />
            <p>
              The library shall provide relevant academic resources and services. The College shall ensure availability of
              adequate and relevant books, current journals and publications, digital learning resources where practicable,
              properly maintained facilities, suitable reading spaces, appropriate opening hours, effective user assistance and
              periodic updating of resources. The Directorate shall assess library utilization, resource adequacy and user
              satisfaction.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="23.0" title="Information and Communication Technology" />
            <p>
              The College shall promote effective use of ICT in academic and administrative operations. Quality assurance shall
              cover internet availability, computer laboratory functionality, digital record management, online registration,
              electronic communication, digital learning platforms, data protection, information security, ICT support and staff
              and student ICT competence. Digital solutions that improve efficiency, accessibility, accountability and service
              delivery shall be encouraged.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="24.0" title="Health, Safety and Environmental Management" />
            <p>
              The College shall maintain an environment that protects the health, safety and well-being of staff, students and
              visitors. Measures shall include regular building inspections, appropriate safety equipment, proper waste disposal,
              clean water and sanitary facilities, adequate security, emergency response procedures, fire prevention, safe handling
              of laboratory chemicals and equipment, electrical safety and periodic awareness programmes.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="25.0" title="Community Engagement and Institutional Partnerships" />
            <p>
              The College shall maintain meaningful relationships with its host community, educational institutions, employers,
              professional bodies, government agencies and other stakeholders. Quality assurance shall assess community
              development, educational outreach, school partnerships, Teaching Practice relationships, professional collaborations,
              research partnerships, consultancy, skills initiatives and alumni engagement.
            </p>
          </div>
        </section>

        {/* PART THREE */}
        <section className="space-y-10">
          <PartBanner id="part-three" label="Part Three: Structure and Responsibilities for Quality Assurance" />

          <div className="space-y-4">
            <SectionHeading number="26.0" title="Structure and Responsibilities for Quality Assurance" />
            <p>
              Quality assurance shall operate through a coordinated institutional structure involving Management, the Directorate
              of Quality Assurance, academic departments, administrative units and other relevant stakeholders. The Directorate
              shall be provided with reasonable administrative and operational independence to enable objective assessment and
              reporting without undue interference.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {RESPONSIBILITIES.map((block) => (
              <div key={block.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <h4 className="font-semibold text-[rgb(3,158,29)]">{block.title}</h4>
                <ul className="mt-3 space-y-1.5 text-sm list-disc ps-5">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* PART FOUR */}
        <section className="space-y-10">
          <PartBanner id="part-four" label="Part Four: Monitoring, Evaluation and Improvement" />

          <div className="space-y-4">
            <SectionHeading number="27.0" title="Quality Assurance Monitoring and Evaluation" />
            <p>
              The College shall establish a systematic monitoring and evaluation mechanism to determine the extent to which
              institutional activities meet approved standards. Monitoring shall include periodic institutional inspections;
              departmental self-assessment; classroom observation; student and staff feedback; stakeholder evaluation; and
              internal accreditation exercises. Departments and units shall be assessed against approved standards and relevant
              performance indicators.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="28.0" title="Quality Assurance Indicators" />
            <p>
              The College shall adopt measurable indicators for evaluating institutional performance. Indicators shall be reviewed
              periodically and annual targets shall be established by Management in consultation with relevant departments and
              directorates.
            </p>
            <div className="overflow-x-auto rounded-xl border border-black/[.08]">
              <table className="w-full text-sm text-left">
                <thead className="bg-[rgb(3,158,29)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Quality Area</th>
                    <th className="px-4 py-3 font-semibold">Performance Indicators</th>
                  </tr>
                </thead>
                <tbody>
                  {PERFORMANCE_INDICATORS.map((row, index) => (
                    <tr key={row.area} className={index % 2 === 0 ? "bg-white" : "bg-black/[.03]"}>
                      <td className="px-4 py-3 font-medium align-top">{row.area}</td>
                      <td className="px-4 py-3">{row.indicators}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <SectionHeading number="29.0" title="Quality Assurance Reporting System" />
            <p>
              The Directorate shall maintain a structured reporting system. Monthly activity reports may highlight inspections,
              observations, challenges and immediate recommendations. Quarterly reports shall assess performance, compliance and
              progress on recommendations. Semester reports shall cover academic activities, teaching and learning, examinations
              and student feedback. An annual report shall provide a comprehensive assessment of institutional performance,
              activities undertaken, units assessed, major findings, areas of compliance, deficiencies, corrective actions,
              progress on previous recommendations, challenges, resource requirements and priorities for the following year.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="30.0" title="Corrective and Preventive Actions" />
            <p>
              Where deficiencies are identified, the Directorate shall document the findings, communicate them to the affected
              unit, recommend corrective measures, agree on a reasonable implementation timeline, identify the responsible officer
              or unit, conduct follow-up monitoring, evaluate effectiveness and document the outcome. Where similar problems recur,
              preventive measures shall be recommended to address underlying causes. Findings shall primarily serve institutional
              improvement rather than punishment. Serious misconduct, negligence or violations shall be referred to the appropriate
              disciplinary authority.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="31.0" title="Complaints, Feedback and Grievance Management" />
            <p>
              Accessible channels shall be established for staff, students and stakeholders to communicate concerns relating to
              institutional quality. Complaints may concern teaching delivery, absence from duty, examination irregularities,
              administrative delays, facilities, unprofessional conduct, discrimination, harassment, student support or other
              matters affecting performance. Complaints shall be documented, assigned to appropriate officers, handled
              confidentially where necessary, investigated fairly and addressed within reasonable timelines. Complainants shall be
              protected against retaliation and informed of outcomes where appropriate.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="32.0" title="Internal and External Quality Assurance" />
            <p>
              Internal quality assurance shall be conducted through institutional self-assessment, departmental inspections,
              classroom observation, staff and student evaluations, programme reviews, administrative assessments, internal
              accreditation and corrective-action monitoring. External quality assurance shall involve authorized assessment by
              recognized regulatory and professional bodies, including the National Commission for Colleges of Education (NCCE),
              Federal Ministry of Education, Teachers Registration Council of Nigeria (TRCN) where applicable, and other relevant
              agencies.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="33.0" title="Quality Assurance Documentation and Record Management" />
            <p>
              The Directorate shall maintain records of policies, monitoring and evaluation reports, departmental self-assessments,
              classroom observations, student evaluation reports, relevant staff evaluation records, internal and external
              accreditation reports, examination moderation, Teaching Practice assessments, infrastructure inspections, stakeholder
              feedback, corrective actions and annual reports. Records shall be stored securely in physical or electronic formats
              and made available to authorized officers when required.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="34.0" title="Quality Assurance Capacity Building and Awareness" />
            <p>
              The College shall organize periodic sensitization and capacity-building programmes to improve staff and student
              understanding of quality assurance. Activities may include workshops, staff orientation, departmental meetings,
              training on self-assessment, NCCE accreditation requirements, monitoring and evaluation, academic standards, records
              management and continuous improvement.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="35.0" title="Resources for Quality Assurance Implementation" />
            <p>
              The College shall provide reasonable resources to support implementation, including annual budgetary provision,
              office accommodation, computers and ICT facilities, internet connectivity, monitoring instruments, printing and
              documentation materials, transportation for inspections, training opportunities, appropriate staffing, and data
              collection and analysis facilities. The Directorate shall prepare an annual operational plan and budget for
              Management’s consideration.
            </p>
          </div>
        </section>

        {/* PART FIVE */}
        <section className="space-y-10">
          <PartBanner id="part-five" label="Part Five: Implementation and Governance" />

          <div className="space-y-4">
            <SectionHeading number="36.0" title="Implementation Strategy" />
            <p>Implementation shall be undertaken in phases to ensure coordination, institutional understanding and sustainability.</p>
            <div className="grid gap-4 md:grid-cols-2">
              {IMPLEMENTATION_PHASES.map((phase) => (
                <div key={phase.title} className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                  <h4 className="font-semibold">{phase.title}</h4>
                  <p className="mt-2 text-sm">{phase.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <SectionHeading number="37.0" title="Implementation Responsibilities" />
            <p>
              Implementation shall be shared across the College. The Governing Council shall provide policy approval and oversight;
              the Provost shall provide leadership; Management shall coordinate administration and resources; the Directorate of
              Quality Assurance shall coordinate monitoring and evaluation; Academic Planning shall support academic planning and
              programme compliance; Deans and Heads of Departments shall maintain quality within Schools and departments;
              administrative heads shall maintain service quality; and all staff and students shall participate and comply with the
              policy.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="38.0" title="Risk Management and Institutional Continuity" />
            <p>
              The College shall identify and manage risks that may affect implementation. These may include inadequate funding,
              shortage of qualified personnel, poor facility maintenance, weak records management, inadequate ICT infrastructure,
              resistance to quality assurance, delays in implementing recommendations, poor interdepartmental communication and
              non-compliance with regulatory requirements. The Directorate shall identify such risks and recommend practical
              mitigation measures.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="39.0" title="Policy Review and Amendment" />
            <p>
              This policy shall be reviewed every three years or earlier where significant institutional, regulatory or operational
              changes make review necessary. The Directorate of Quality Assurance shall coordinate the review in consultation with
              Management, Schools, Departments, Directorates and other stakeholders. Proposed amendments shall be submitted to the
              appropriate authorities for consideration and approval.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="40.0" title="Compliance and Enforcement" />
            <p>
              All departments, directorates, units, staff and students shall be expected to comply with this policy. Compliance
              shall be promoted through awareness, professional development, monitoring and institutional support. Where
              non-compliance is identified, corrective measures shall be recommended. Serious violations shall be referred to the
              appropriate authority in accordance with College regulations and applicable government policies.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="41.0" title="Expected Outcomes" />
            <ul className="grid gap-2 sm:grid-cols-2 list-disc ps-5">
              {EXPECTED_OUTCOMES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <SectionHeading number="42.0" title="Conclusion" />
            <p>
              Quality assurance is not a one-time exercise or an activity that should only become important when an accreditation
              team is expected to visit the College. It is a continuous institutional responsibility that must be reflected in the
              everyday activities of all departments, directorates, offices, staff and students.
            </p>
            <p>
              Federal College of Education, Ofeme-Ohuhu, recognizes that achieving institutional excellence requires commitment,
              cooperation, discipline and a willingness to improve. Every aspect of the College’s operations, from classroom
              instruction to administrative services, financial management, student welfare and infrastructure development, must
              reflect the standards and values expected of a reputable institution of teacher education.
            </p>
            <p>
              This policy provides a common framework for assessing institutional performance, addressing identified weaknesses and
              strengthening existing practices. Its successful implementation will depend on the collective commitment of
              Management, staff, students and other stakeholders. Quality assurance shall remain a shared responsibility and a
              permanent commitment of Federal College of Education, Ofeme-Ohuhu.
            </p>
          </div>

          <div className="space-y-4">
            <SectionHeading number="43.0" title="Approval and Effective Date" />
            <p>
              This Quality Assurance Policy shall become operational upon approval by the appropriate authorities of Federal
              College of Education, Ofeme-Ohuhu.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <p className="text-xs uppercase tracking-widest text-black/50">Recommended by</p>
                <p className="mt-2 font-semibold">Zakari, Muhammad Nuradeen</p>
                <p className="text-sm">Director of Quality Assurance</p>
                <p className="text-sm mt-2 text-black/60">24th November, 2026</p>
              </div>
              <div className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <p className="text-xs uppercase tracking-widest text-black/50">Approved by</p>
                <p className="mt-2 font-semibold">High Chief Dr. Sunday Titus Ezeme</p>
                <p className="text-sm">The Provost</p>
                <p className="text-sm mt-2 text-black/60">27th November, 2026</p>
              </div>
              <div className="rounded-xl border border-black/[.08] p-5 bg-white/70">
                <p className="text-xs uppercase tracking-widest text-black/50">Ratified by</p>
                <p className="mt-2 font-semibold">Hajia Rabiat Hussain</p>
                <p className="text-sm">Chairman, Governing Council</p>
                <p className="text-sm mt-2 text-black/60">1st December, 2026</p>
              </div>
            </div>
          </div>
        </section>

        {/* APPENDIX */}
        <section className="space-y-10">
          <PartBanner id="appendix" label="Appendix: Additional Operational Recommendations" />

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">A). Establishment of a College Quality Assurance Committee</h3>
            <p>
              The College should establish a College Quality Assurance Committee comprising representatives from the Directorate
              of Quality Assurance, Directorate of Academic Planning, Registry, Bursary, Library, Student Affairs, ICT Unit, Works
              and Services, Schools and Academic departments and other relevant administrative units. The Committee should meet
              quarterly to review reports and discuss institutional improvement priorities.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">B). Departmental Quality Assurance Assessment</h3>
            <p>
              Every School, Department, Directorate and Administrative unit should undertake a self-assessment at least once every
              semester. The assessment should cover staff attendance and punctuality, performance of assigned responsibilities,
              service delivery, record keeping, compliance with institutional regulations, challenges and recommendations.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">C). Standard Quality Assurance Instruments</h3>
            <div className="overflow-x-auto rounded-xl border border-black/[.08]">
              <table className="w-full text-sm text-left">
                <thead className="bg-[rgb(3,158,29)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold w-16">S/N</th>
                    <th className="px-4 py-3 font-semibold">Instrument</th>
                    <th className="px-4 py-3 font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {INSTRUMENTS.map((row, index) => (
                    <tr key={row.sn} className={index % 2 === 0 ? "bg-white" : "bg-black/[.03]"}>
                      <td className="px-4 py-3">{row.sn}</td>
                      <td className="px-4 py-3 font-medium">{row.name}</td>
                      <td className="px-4 py-3">{row.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">D). Annual Quality Assurance Calendar</h3>
            <div className="overflow-x-auto rounded-xl border border-black/[.08]">
              <table className="w-full text-sm text-left">
                <thead className="bg-[rgb(3,158,29)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Period</th>
                    <th className="px-4 py-3 font-semibold">Activity</th>
                  </tr>
                </thead>
                <tbody>
                  {CALENDAR.map((row, index) => (
                    <tr key={`calendar-${index}`} className={index % 2 === 0 ? "bg-white" : "bg-black/[.03]"}>
                      <td className="px-4 py-3 font-medium align-top">{row.period}</td>
                      <td className="px-4 py-3">{row.activity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">E). Quality Assurance Performance Dashboard</h3>
            <p>
              The Directorate should develop a simple performance dashboard to track the quality performance of each School,
              Department, Directorate and administrative unit. The dashboard will help Management identify areas performing well
              and those requiring attention.
            </p>
            <div className="overflow-x-auto rounded-xl border border-black/[.08] max-w-xl">
              <table className="w-full text-sm text-left">
                <thead className="bg-[rgb(3,158,29)] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Score</th>
                    <th className="px-4 py-3 font-semibold">Performance Classification</th>
                  </tr>
                </thead>
                <tbody>
                  {SCORE_BANDS.map((row, index) => (
                    <tr key={row.score} className={index % 2 === 0 ? "bg-white" : "bg-black/[.03]"}>
                      <td className="px-4 py-3 font-medium">{row.score}</td>
                      <td className="px-4 py-3">{row.classification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-black/60">
              These classifications are proposed internal management indicators and are not replacements for NCCE accreditation
              rating criteria.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">F). Regulatory Alignment</h3>
            <p>
              Before formal adoption, the policy should undergo institutional review to ensure consistency with the current NCCE
              Minimum Standards, the College’s enabling legislation and applicable Federal Government regulations. The policy is
              intended to complement and not replace, statutory responsibilities assigned to regulatory agencies and existing
              College offices.
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}

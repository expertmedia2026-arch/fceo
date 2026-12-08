"use client";

import { FormEvent, useState } from "react";

const OFFICES = [
  {
    title: "Main Campus",
    lines: ["Ofeme-Ohuhu", "PMB 7324, Umuahia North LGA", "Abia State, Nigeria"],
  },
  {
    title: "General Enquiries",
    lines: ["+234 808 506 9125", "+234 803 545 4592", "info@fceofemeohuhu.edu.ng"],
  },
  {
    title: "Registry",
    lines: ["+234 703 214 3454", "+234 803 089 3777", "registrarfceofeme@gmail.com"],
  },
];

const DEPARTMENTS = [
  { name: "Admissions / Application", detail: "Use the Application portal for admission-related requests." },
  { name: "ICT Center", detail: "Technical support, portal access, and digital services." },
  { name: "Library & Publications", detail: "Library access, journals, and research resources." },
  { name: "Student Affairs", detail: "Student welfare, guidance, and campus life enquiries." },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#f7f8f6]">

      <main className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <header className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[rgb(3,158,29)] font-medium">
            Federal College of Education, Ofeme-Ohuhu
          </p>
          <h1 className="mt-3 text-3xl md:text-4xl font-semibold text-[#142034]">Contact Us</h1>
          <p className="mt-3 text-black/70 leading-relaxed">
            Reach the College for academic, administrative, and general enquiries. We aim to respond promptly
            during official working hours.
          </p>
        </header>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {OFFICES.map((office) => (
            <div key={office.title} className="border border-black/[.08] bg-white px-5 py-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[rgb(3,158,29)]">
                {office.title}
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-black/75">
                {office.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-10 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3 border border-black/[.08] bg-white p-6 md:p-8">
            <h2 className="text-xl font-semibold text-[#142034]">Send a Message</h2>
            <p className="mt-2 text-sm text-black/65">
              Complete the form below and our team will direct your enquiry to the appropriate office.
            </p>

            {submitted ? (
              <div className="mt-8 border border-[rgb(3,158,29)]/30 bg-[rgb(3,158,29)]/5 px-5 py-6">
                <p className="font-medium text-[#142034]">Thank you. Your message has been received.</p>
                <p className="mt-2 text-sm text-black/70">
                  We will get back to you as soon as possible during official College hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm font-medium text-[rgb(3,158,29)] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="font-medium text-[#142034]">Full Name</span>
                    <input
                      required
                      name="name"
                      type="text"
                      className="mt-1.5 w-full border border-black/15 bg-[#fafafa] px-3 py-2.5 outline-none focus:border-[rgb(3,158,29)] focus:bg-white"
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="font-medium text-[#142034]">Email Address</span>
                    <input
                      required
                      name="email"
                      type="email"
                      className="mt-1.5 w-full border border-black/15 bg-[#fafafa] px-3 py-2.5 outline-none focus:border-[rgb(3,158,29)] focus:bg-white"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="font-medium text-[#142034]">Phone Number</span>
                    <input
                      name="phone"
                      type="tel"
                      className="mt-1.5 w-full border border-black/15 bg-[#fafafa] px-3 py-2.5 outline-none focus:border-[rgb(3,158,29)] focus:bg-white"
                      placeholder="+234 ..."
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="font-medium text-[#142034]">Subject</span>
                    <select
                      required
                      name="subject"
                      defaultValue=""
                      className="mt-1.5 w-full border border-black/15 bg-[#fafafa] px-3 py-2.5 outline-none focus:border-[rgb(3,158,29)] focus:bg-white"
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      <option value="general">General Enquiry</option>
                      <option value="admissions">Admissions</option>
                      <option value="academic">Academic Affairs</option>
                      <option value="ict">ICT / Portal Support</option>
                      <option value="library">Library & Publications</option>
                      <option value="other">Other</option>
                    </select>
                  </label>
                </div>

                <label className="block text-sm">
                  <span className="font-medium text-[#142034]">Message</span>
                  <textarea
                    required
                    name="message"
                    rows={6}
                    className="mt-1.5 w-full resize-y border border-black/15 bg-[#fafafa] px-3 py-2.5 outline-none focus:border-[rgb(3,158,29)] focus:bg-white"
                    placeholder="How can we help you?"
                  />
                </label>

                <button
                  type="submit"
                  className="bg-[rgb(3,158,29)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[rgb(2,140,25)] transition"
                >
                  Submit Message
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-2 space-y-6">
            <div className="border border-black/[.08] bg-white p-6">
              <h2 className="text-lg font-semibold text-[#142034]">Working Hours</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-black/[.06] pb-3">
                  <dt className="text-black/70">Monday – Friday</dt>
                  <dd className="font-medium text-[#142034]">8:00 AM – 4:00 PM</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-black/[.06] pb-3">
                  <dt className="text-black/70">Saturday</dt>
                  <dd className="font-medium text-[#142034]">By appointment</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-black/70">Sunday & Public Holidays</dt>
                  <dd className="font-medium text-[#142034]">Closed</dd>
                </div>
              </dl>
            </div>

            <div className="border border-black/[.08] bg-white p-6">
              <h2 className="text-lg font-semibold text-[#142034]">Direct Your Enquiry</h2>
              <ul className="mt-4 space-y-4">
                {DEPARTMENTS.map((item) => (
                  <li key={item.name} className="border-b border-black/[.06] pb-3 last:border-0 last:pb-0">
                    <p className="text-sm font-medium text-[#142034]">{item.name}</p>
                    <p className="mt-1 text-sm text-black/65">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-black/[.08] bg-[#142034] p-6 text-white">
              <h2 className="text-lg font-semibold">Campus Location</h2>
              <p className="mt-3 text-sm text-white/80 leading-relaxed">
                Federal College of Education, Ofeme-Ohuhu, PMB 7324, Umuahia North LGA, Abia State, Nigeria.
              </p>
              <p className="mt-4 text-xs uppercase tracking-wide text-white/50">
                Visitors are advised to report at the main gate for directions.
              </p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

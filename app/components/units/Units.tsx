"use client";
import React from "react";
import PageHero from "../hero/PageHero";

export type UnitsProps = {
  unitLeader: string;
  item1: string;
  item2: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  homeLink: string;
  brandText: string;
  brandName: string;
  statement: string;
  vision: string;
  mission: string;
  unitPhone: string;
  unitEmail: string;
};

export default function Units(props: UnitsProps) {
  const {
    unitLeader,
    item1,
    item2,
    option1,
    option2,
    option3,
    option4,
    homeLink,
    brandText,
    brandName,
    statement,
    vision,
    mission,
    unitPhone,
    unitEmail,
  } = props;

  return (
    <div>
      <PageHero
        eyebrow={brandText}
        title={brandName}
        imageSrc="/images/ict/1.png"
        breadcrumbs={[
          { label: item1, href: homeLink },
          { label: item2 },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div data-aos="fade-up" className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-semibold">Overview</h2>
            <p className="text-black/80 dark:text-white/80 whitespace-pre-line">{statement}</p>
          </div>
          <div data-aos="fade-up" className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-semibold">Vision</h2>
            <p className="text-black/80 dark:text-white/80 whitespace-pre-line">{vision}</p>
          </div>
          <div data-aos="fade-up" className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-semibold">Mission</h2>
            <p className="text-black/80 dark:text-white/80 whitespace-pre-line">{mission}</p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border border-black/[.08] dark:border-white/[.145] p-6 bg-white/70 dark:bg-white/5">
            <h3 className="font-semibold text-lg">Contact</h3>
            <p className="mt-2 text-sm text-black/80 dark:text-white/80">Leader: {unitLeader}</p>
            <p className="mt-1 text-sm text-black/80 dark:text-white/80">Phone: {unitPhone}</p>
            <p className="mt-1 text-sm text-black/80 dark:text-white/80">Email: {unitEmail}</p>
          </div>
          <div className="rounded-lg border border-black/[.08] dark:border-white/[.145] p-6 bg-white/70 dark:bg-white/5">
            <h3 className="font-semibold text-lg">Units</h3>
            <ul className="mt-2 text-sm space-y-2">
              {[option1, option2, option3, option4].map((opt) => (
                <li key={opt} className="text-black/80 dark:text-white/80">{opt}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}

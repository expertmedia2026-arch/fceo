"use client";

import { useEffect, useMemo, useState } from "react";
import PageHero from "../../../components/hero/PageHero";

type LeadershipItem = {
  id: string;
  imageDataUrl: string;
  fullName?: string | null;
  profile?: string | null;
  officeTitle: string;
};

const FALLBACK_LEADERS: LeadershipItem[] = [
  { id: "fallback-1", fullName: "", officeTitle: "Chairman", imageDataUrl: "/images/officers/pro-chancellor.jpg", profile: "" },
  {
    id: "fallback-2",
    fullName: "",
    officeTitle: "Provost",
    imageDataUrl: "/images/officers/provost.jpg",
    profile: "Ph.D(English), MA, BA, NCE, FICAN, NATRESL, MNATECEP.",
  },
  {
    id: "fallback-3",
    fullName: "",
    officeTitle: "Registrar",
    imageDataUrl: "/images/officers/registrar.jpg",
    profile: "M.Sc(PA), PGDPA, HND, MNIM, FCAI(JP).",
  },
  { id: "fallback-4", fullName: "", officeTitle: "Bursar", imageDataUrl: "/images/officers/bursar.jpg", profile: "B.Sc, CITM, FIIA, CNA" },
  {
    id: "fallback-5",
    fullName: "",
    officeTitle: "Librarian",
    imageDataUrl: "/images/officers/liberian.jpg",
    profile: "BLS, MLS, PDE, CCA, LRCN.",
  },
];

const isFeaturedOffice = (officeTitle: string) => {
  const title = officeTitle.trim().toLowerCase();
  return (
    title.includes("chairman") ||
    title.includes("pro-chancellor") ||
    title.includes("prochancellor") ||
    title === "provost"
  );
};

function LeaderCard({ leader, featured = false }: { leader: LeadershipItem; featured?: boolean }) {
  return (
    <article className="flex flex-col rounded-xl border border-black/[.08] bg-white overflow-hidden shadow-sm">
      <div
        className={`relative w-full bg-gradient-to-b from-slate-100 to-slate-50 ${
          featured ? "aspect-[3/4] sm:aspect-[4/5]" : "aspect-[3/4]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={leader.imageDataUrl}
          alt={leader.fullName || leader.officeTitle}
          className="absolute inset-0 h-full w-full object-contain object-center p-2 sm:p-3"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5 text-center">
        {leader.fullName ? (
          <h3 className="font-semibold text-[#142034] leading-snug">{leader.fullName}</h3>
        ) : null}
        <p
          className={`font-semibold text-[rgb(3,158,29)] ${
            leader.fullName ? "text-sm mt-1" : "text-base"
          }`}
        >
          {leader.officeTitle}
        </p>
        {leader.profile ? (
          <p className="mt-2 text-sm text-black/65 leading-relaxed">{leader.profile}</p>
        ) : null}
      </div>
    </article>
  );
}

export default function LeadershipPage() {
  const [leaders, setLeaders] = useState<LeadershipItem[]>(FALLBACK_LEADERS);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/leadership", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && Array.isArray(data) && data.length > 0) {
          setLeaders(data);
        }
      } catch {
        // keep fallback
      }
    })();
  }, []);

  const { featured, others } = useMemo(() => {
    const featuredList: LeadershipItem[] = [];
    const otherList: LeadershipItem[] = [];

    for (const leader of leaders) {
      if (isFeaturedOffice(leader.officeTitle)) {
        featuredList.push(leader);
      } else {
        otherList.push(leader);
      }
    }

    // Prefer Chairman / Pro-Chancellor then Provost on the first row
    featuredList.sort((a, b) => {
      const rank = (title: string) => {
        const t = title.toLowerCase();
        if (t.includes("chairman") || t.includes("pro-chancellor") || t.includes("prochancellor")) return 0;
        if (t === "provost") return 1;
        return 2;
      };
      return rank(a.officeTitle) - rank(b.officeTitle);
    });

    return { featured: featuredList, others: otherList };
  }, [leaders]);

  return (
    <div>
      <PageHero eyebrow="About" title="Leadership" />
      <section className="max-w-6xl mx-auto px-6 py-12 space-y-10">
        {featured.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            {featured.map((leader) => (
              <LeaderCard key={leader.id} leader={leader} featured />
            ))}
          </div>
        )}
        {others.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((leader) => (
              <LeaderCard key={leader.id} leader={leader} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

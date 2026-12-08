"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [aboutHover, setAboutHover] = useState(false);
  const [isAcademicsOpen, setIsAcademicsOpen] = useState(false);
  const [academicsHover, setAcademicsHover] = useState(false);
  const [programsHover, setProgramsHover] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [publicationsHover, setPublicationsHover] = useState(false);
  const [isPublicationsOpen, setIsPublicationsOpen] = useState(false);
  const [directoratesHover, setDirectoratesHover] = useState(false);
  const [isDirectoratesOpen, setIsDirectoratesOpen] = useState(false);
  const toggleNavbar = () => setIsOpen((v) => !v);

  useEffect(() => {
    setIsOpen(false);
    setIsAboutOpen(false);
    setIsAcademicsOpen(false);
    setIsProgramsOpen(false);
    setIsPublicationsOpen(false);
    setIsDirectoratesOpen(false);
    setAboutHover(false);
    setAcademicsHover(false);
    setProgramsHover(false);
    setPublicationsHover(false);
    setDirectoratesHover(false);
  }, [pathname]);

  return (
    <nav className="absolute inset-x-0 top-0 z-50 pt-3 text-white bg-gradient-to-b from-black/55 via-black/25 to-transparent">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-12 h-12 relative">
            <Image className="rounded object-cover" src="/images/fceo-logo.jpg" alt="logo" fill />
          </div>
          <h2 className="text-sm font-semibold tracking-wide">FCE Ofeme Ohuhu</h2>
        </Link>
        <button className="md:hidden text-xl" onClick={toggleNavbar}>☰</button>
        <div className={`hidden md:flex items-center gap-6 text-sm font-medium tracking-wide ${isOpen ? "flex" : "hidden"} md:!flex`}>
          <div
            className="relative"
            onMouseEnter={() => setAboutHover(true)}
            onMouseLeave={() => setAboutHover(false)}
          >
            <button type="button" className="hover:text-white/70">About ▾</button>
            <div
              className={`absolute left-0 top-full ${aboutHover ? "block" : "hidden"} bg-white text-black rounded shadow-lg min-w-[220px] py-2 z-20`}
              onMouseEnter={() => setAboutHover(true)}
              onMouseLeave={() => setAboutHover(false)}
            >
              <Link href="/about/history" className="block px-4 py-2 hover:bg-black/5">History</Link>
              <Link href="/about/qa-policy" className="block px-4 py-2 hover:bg-black/5">QA Policy</Link>
              <Link href="/about/leadership" className="block px-4 py-2 hover:bg-black/5">Leadership</Link>
              <Link href="/gallery" className="block px-4 py-2 hover:bg-black/5">Gallery</Link>
              <Link href="/about/campuses" className="block px-4 py-2 hover:bg-black/5">Campuses</Link>
            </div>
          </div>
          <div
            className="relative"
            onMouseEnter={() => setAcademicsHover(true)}
            onMouseLeave={() => setAcademicsHover(false)}
          >
            <button type="button" className="hover:text-white/70">Academics ▾</button>
            <div
              className={`absolute left-0 top-full ${academicsHover ? "block" : "hidden"} bg-white text-black rounded shadow-lg min-w-[220px] py-2 z-20`}
              onMouseEnter={() => setAcademicsHover(true)}
              onMouseLeave={() => setAcademicsHover(false)}
            >
              <div
                className="relative"
                onMouseEnter={() => setProgramsHover(true)}
                onMouseLeave={() => setProgramsHover(false)}
              >
                <button type="button" className="block w-full text-left px-4 py-2 hover:bg-black/5">Programs ▸</button>
                <div
                  className={`absolute left-full top-0 ${programsHover ? "block" : "hidden"} bg-white text-black rounded shadow-lg min-w-[240px] py-2 z-30`}
                >
                  <Link href="/academics/programs/nce-full-time" className="block px-4 py-2 hover:bg-black/5">NCE (Full-time)</Link>
                  <Link href="/academics/programs/nce-part-time" className="block px-4 py-2 hover:bg-black/5">NCE (Part-time)</Link>
                  <Link href="/academics/programs/degree" className="block px-4 py-2 hover:bg-black/5">Degree</Link>
                </div>
              </div>
              <Link href="/schools" className="block px-4 py-2 hover:bg-black/5">Schools</Link>
            </div>
          </div>
          <div
            className="relative"
            onMouseEnter={() => setDirectoratesHover(true)}
            onMouseLeave={() => setDirectoratesHover(false)}
          >
            <button type="button" className="hover:text-white/70">Directorates ▾</button>
            <div
              className={`absolute left-0 top-full ${directoratesHover ? "block" : "hidden"} bg-white text-black rounded shadow-lg min-w-[220px] py-2 z-20`}
              onMouseEnter={() => setDirectoratesHover(true)}
              onMouseLeave={() => setDirectoratesHover(false)}
            >
              <Link href="/ict" className="block px-4 py-2 hover:bg-black/5">ICT Center</Link>
              <Link href="/directorates/sports-council" className="block px-4 py-2 hover:bg-black/5">Sports Council</Link>
              <Link href="/directorates/works-department" className="block px-4 py-2 hover:bg-black/5">Works Department</Link>
            </div>
          </div>
          <div
            className="relative"
            onMouseEnter={() => setPublicationsHover(true)}
            onMouseLeave={() => setPublicationsHover(false)}
          >
            <button type="button" className="hover:text-white/70">Publications ▾</button>
            <div
              className={`absolute left-0 top-full ${publicationsHover ? "block" : "hidden"} bg-white text-black rounded shadow-lg min-w-[220px] py-2 z-20`}
              onMouseEnter={() => setPublicationsHover(true)}
              onMouseLeave={() => setPublicationsHover(false)}
            >
              <Link href="/publications/library" className="block px-4 py-2 hover:bg-black/5">Library</Link>
              <Link href="/publications/journals" className="block px-4 py-2 hover:bg-black/5">Journals</Link>
            </div>
          </div>
          <Link href="/news" className="hover:text-white/70">News</Link>
          <Link
            href="/admission/application-form"
            className="bg-red-600 text-white px-3.5 py-1.5 rounded text-sm font-medium hover:bg-red-700 transition"
          >
            Application
          </Link>
          <Link href="/student-login" className="border border-white/70 px-3.5 py-1.5 rounded text-sm font-medium hover:bg-white hover:text-[rgb(3,158,29)] transition">Portal</Link>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 bg-[rgb(20,20,52)]">
          <button onClick={() => setIsAboutOpen((v) => !v)} className="text-left">About ▾</button>
          {isAboutOpen && (
            <div className="pl-4 flex flex-col gap-2">
              <Link href="/about/history" onClick={toggleNavbar}>History</Link>
              <Link href="/about/qa-policy" onClick={toggleNavbar}>QA Policy</Link>
              <Link href="/about/leadership" onClick={toggleNavbar}>Leadership</Link>
              <Link href="/gallery" onClick={toggleNavbar}>Gallery</Link>
              <Link href="/about/campuses" onClick={toggleNavbar}>Campuses</Link>
            </div>
          )}
          <button onClick={() => setIsAcademicsOpen((v) => !v)} className="text-left">Academics ▾</button>
          {isAcademicsOpen && (
            <div className="pl-4 flex flex-col gap-2">
              <button onClick={() => setIsProgramsOpen((v) => !v)} className="text-left">Programs ▾</button>
              {isProgramsOpen && (
                <div className="pl-4 flex flex-col gap-2">
                  <Link href="/academics/programs/nce-full-time" onClick={toggleNavbar}>NCE (Full-time)</Link>
                  <Link href="/academics/programs/nce-part-time" onClick={toggleNavbar}>NCE (Part-time)</Link>
                  <Link href="/academics/programs/degree" onClick={toggleNavbar}>Degree</Link>
                </div>
              )}
              <Link href="/schools" onClick={toggleNavbar}>Schools</Link>
            </div>
          )}
          <button onClick={() => setIsDirectoratesOpen((v) => !v)} className="text-left">Directorates ▾</button>
          {isDirectoratesOpen && (
            <div className="pl-4 flex flex-col gap-2">
              <Link href="/ict" onClick={toggleNavbar}>ICT Center</Link>
              <Link href="/directorates/sports-council" onClick={toggleNavbar}>Sports Council</Link>
              <Link href="/directorates/works-department" onClick={toggleNavbar}>Works Department</Link>
            </div>
          )}
          <button onClick={() => setIsPublicationsOpen((v) => !v)} className="text-left">Publications ▾</button>
          {isPublicationsOpen && (
            <div className="pl-4 flex flex-col gap-2">
              <Link href="/publications/library" onClick={toggleNavbar}>Library</Link>
              <Link href="/publications/journals" onClick={toggleNavbar}>Journals</Link>
            </div>
          )}
          <Link href="/news" onClick={toggleNavbar}>News</Link>
          <Link
            href="/admission/application-form"
            onClick={toggleNavbar}
            className="bg-red-600 text-white px-4 py-2 rounded font-medium text-center hover:bg-red-700 transition"
          >
            Application
          </Link>
          <Link href="/dashboard/super-admin" onClick={toggleNavbar} className="border px-4 py-2 rounded self-center w-1/2 text-center">Portal</Link>
        </div>
      )}
    </nav>
  );
}



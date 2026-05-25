"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { contacts, profile, sections, ui, type Locale } from "@/lib/site-data";

export function PortfolioHome() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") {
      return "zh";
    }

    const savedLocale = window.localStorage.getItem("portfolio-locale");
    return savedLocale === "en" ? "en" : "zh";
  });
  const t = ui[locale];
  const nextLocale: Locale = locale === "zh" ? "en" : "zh";

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-[#080b1a] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-12%] top-[-12%] h-80 w-80 rounded-full bg-[#f7c873]/25 blur-3xl" />
        <div className="absolute right-[-8%] top-[18%] h-96 w-96 rounded-full bg-[#38bdf8]/20 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[24%] h-96 w-96 rounded-full bg-[#c084fc]/20 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080b1a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="group flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#f7c873]/50 bg-white/10 text-sm font-bold text-[#f7c873] shadow-[0_0_30px_rgba(247,200,115,0.25)]">
              {profile.logo}
            </span>
            <span className="text-sm font-semibold tracking-[0.22em] text-white/86 transition group-hover:text-[#f7c873]">
              {profile.name[locale]}
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-white/68 md:flex">
            <a className="transition hover:text-[#f7c873]" href="#top">{t.home}</a>
            <a className="transition hover:text-[#f7c873]" href="#sections">{t.experience}</a>
            <Link className="transition hover:text-[#f7c873]" href="/sections/skills">{t.skills}</Link>
            <Link className="transition hover:text-[#f7c873]" href="/sections/about-me">{t.about}</Link>
            <a className="transition hover:text-[#f7c873]" href="#contact">{t.contact}</a>
          </nav>
          <button
            className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#f7c873]/70 hover:bg-[#f7c873]/15 hover:text-[#f7c873]"
            onClick={() => {
              window.localStorage.setItem("portfolio-locale", nextLocale);
              setLocale(nextLocale);
            }}
          >
            {t.switchLanguage}
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-14 md:grid-cols-[minmax(0,1fr)_300px] md:items-center md:pb-24 md:pt-20">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-[#f7c873]/30 bg-[#f7c873]/10 px-4 py-2 text-sm font-semibold tracking-[0.14em] text-[#f7c873]">
            PERSONAL PORTFOLIO
          </p>
          <h1 className="max-w-3xl text-[42px] font-semibold leading-tight">
            {profile.headline[locale]}
          </h1>
          <p className="mt-5 text-[17px] font-medium leading-8 text-[#9ee7ff]">{profile.subtitle[locale]}</p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/68">{profile.intro[locale]}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="rounded-full bg-[#f7c873] px-6 py-3 text-sm font-bold text-[#17110a] shadow-[0_14px_44px_rgba(247,200,115,0.26)] transition hover:-translate-y-0.5 hover:bg-[#ffe0a3]" href="#contact">
              {t.contactMe}
            </a>
            <a className="rounded-full border border-white/16 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#38bdf8]/60 hover:bg-[#38bdf8]/15" href="#sections">
              {t.viewDetails}
            </a>
          </div>
        </div>

        <aside className="relative mx-auto w-full max-w-[300px]">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#f7c873]/30 via-[#38bdf8]/20 to-[#c084fc]/30 blur-2xl" />
          <div className="relative rounded-[1.5rem] border border-white/14 bg-white/[0.08] p-3 shadow-2xl backdrop-blur">
            <div className="overflow-hidden rounded-[1.1rem] border border-[#f7c873]/35 bg-[#0f172a]/70 text-center">
              <div className="relative aspect-[4/5]">
                <Image
                  src={profile.photoSrc}
                  alt={profile.photoHint[locale]}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 340px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-sm font-semibold tracking-[0.2em] text-[#f7c873]">{t.basics}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {profile.basics.map((item) => (
            <div key={item.label.en} className="rounded-xl border border-white/12 bg-white/[0.07] p-5 backdrop-blur transition hover:-translate-y-1 hover:border-[#f7c873]/45 hover:bg-white/[0.1]">
              <p className="text-sm text-white/50">{item.label[locale]}</p>
              <p className={`mt-3 text-base font-semibold leading-6 text-white ${locale === "zh" ? "whitespace-nowrap" : ""}`}>
                {item.value[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="sections" className="border-y border-white/10 bg-white/[0.04]">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-[#38bdf8]">{t.explore}</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t.viewDetails}</h2>
            </div>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <Link
                key={section.slug}
                href={`/sections/${section.slug}`}
                className="group rounded-2xl border border-white/12 bg-[#0f172a]/70 p-5 shadow-xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/28 hover:bg-[#111c36]"
              >
                <div className={`mb-5 h-1.5 w-24 rounded-full bg-gradient-to-r ${section.accent}`} />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">{section.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-semibold">{section.title[locale]}</h3>
                <p className="mt-4 min-h-14 text-sm leading-7 text-white/62">{section.summary[locale]}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#f7c873]">
                  {t.enter}
                  <span className="transition group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-2xl border border-white/12 bg-white/[0.08] p-6 backdrop-blur md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-[#f7c873]">{t.contactTitle}</p>
              <h2 className="mt-3 text-3xl font-semibold">{t.contactMe}</h2>
            </div>
            <a className="text-sm font-semibold text-[#9ee7ff] hover:text-[#f7c873]" href="#top">
              {t.backTop}
            </a>
          </div>
          <div className="mt-7 grid gap-3 md:grid-cols-5">
            {contacts.map((contact) => (
              <a key={contact.label.en} href={contact.href} className="rounded-xl border border-white/10 bg-[#080b1a]/48 p-4 transition hover:border-[#38bdf8]/55 hover:bg-[#38bdf8]/10">
                <p className="text-xs text-white/45">{contact.label[locale]}</p>
                <p className="mt-2 break-words text-sm font-semibold text-white">{contact.value[locale]}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

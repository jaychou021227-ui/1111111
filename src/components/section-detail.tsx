"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { contacts, profile, ui, type Locale, type ProfileSection } from "@/lib/site-data";

export function SectionDetail({ section }: { section: ProfileSection }) {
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
        <div className="absolute left-[-10%] top-[-12%] h-80 w-80 rounded-full bg-[#f7c873]/22 blur-3xl" />
        <div className="absolute right-[-12%] top-[20%] h-96 w-96 rounded-full bg-[#38bdf8]/18 blur-3xl" />
        <div className="absolute bottom-[-12%] left-[20%] h-96 w-96 rounded-full bg-[#c084fc]/20 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080b1a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/#sections" className="text-sm font-semibold text-white/70 transition hover:text-[#f7c873]">
            ← {t.backHome}
          </Link>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-semibold text-white/78 transition hover:border-[#38bdf8]/60 hover:text-[#9ee7ff] sm:inline-flex">
              {t.contact}
            </a>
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
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_340px] md:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f7c873]">
              {t.sectionFile} / {section.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">{section.title[locale]}</h1>
            <p className="mt-5 text-lg leading-8 text-[#9ee7ff]">{section.summary[locale]}</p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/64">{section.detail[locale]}</p>
          </div>

          <aside className="rounded-2xl border border-white/12 bg-white/[0.08] p-4 backdrop-blur">
            <div className={`mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r ${section.accent}`} />
            {section.imageSrc ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/18 bg-[#0f172a]/72">
                <Image
                  src={section.imageSrc}
                  alt={section.imageAlt?.[locale] ?? section.title[locale]}
                  fill
                  sizes="(max-width: 768px) 90vw, 340px"
                  className="scale-125 object-cover object-[28%_72%]"
                />
              </div>
            ) : (
              <div className="grid aspect-[4/3] place-items-center rounded-xl border border-dashed border-white/18 bg-[#0f172a]/72 text-center">
                <div className="px-6">
                  <p className="font-semibold text-[#f7c873]">{t.imageSlot}</p>
                  <p className="mt-3 text-sm leading-6 text-white/58">{section.imageHint[locale]}</p>
                </div>
              </div>
            )}
          </aside>
        </div>

        <section className="mt-12">
          <p className="text-sm font-semibold tracking-[0.22em] text-[#38bdf8]">{t.timeline}</p>
          <div className="mt-7 space-y-5">
            {section.entries.map((entry, index) => (
              <article key={`${entry.title.en}-${index}`} className="group relative rounded-2xl border border-white/12 bg-[#0f172a]/72 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-[#f7c873]/40 hover:bg-[#111c36] md:grid md:grid-cols-[250px_1fr] md:gap-7">
                <div className="mb-4 md:mb-0">
                  <div className="font-mono text-sm font-semibold text-[#f7c873]">{entry.period[locale]}</div>
                  {entry.imageSrc && (
                    <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-xl border border-white/12 bg-white">
                      <Image
                        src={entry.imageSrc}
                        alt={entry.imageAlt?.[locale] ?? entry.title[locale]}
                        fill
                        sizes="(max-width: 768px) 80vw, 250px"
                        className="object-contain p-3"
                      />
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{entry.title[locale]}</h2>
                  <p className="mt-3 leading-7 text-white/62">{entry.description[locale]}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span key={tag.en} className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-xs font-semibold text-white/68 transition group-hover:border-[#38bdf8]/45 group-hover:text-[#9ee7ff]">
                        {tag[locale]}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-2xl border border-white/12 bg-white/[0.08] p-6 backdrop-blur">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-white/48">{profile.name[locale]}</p>
              <h2 className="mt-1 text-2xl font-semibold">{t.contactTitle}</h2>
            </div>
            <a className="text-sm font-semibold text-[#9ee7ff] hover:text-[#f7c873]" href="#top">
              {t.backTop}
            </a>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-5">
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

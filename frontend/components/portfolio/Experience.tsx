"use client";
import Image from "next/image";
import { AWARDS, TIMELINE } from "./data";
import { Reveal, SectionHeading, SubHeading } from "@/components/portfolio/Reveal";

import { Award } from "lucide-react";

export function Experience() {
    const jmuGradTimelineEntry = TIMELINE.findIndex((i) => i.id === "jmu-education");
    const relevantCoursework = [
        "Operating Systems",
        "Machine Learning",
        "Algorithms",
        "Software Engineering",
        "Computer Systems",
        "Database Systems",
        "Programming Languages",
        "Computer Networking",
    ];

    return (
        <section id="experience" className="relative px-4 py-24 sm:py-32 text-[oklch(0.96_0.006_190)]">
            <div className="mx-auto max-w-4xl">
                <SectionHeading
                    index="04"
                    title="Experience & Education"
                    kicker="Where I've studied, worked, and show up."
                />

                <div className="relative pl-8 sm:pl-12">
                    <span className="absolute top-2 bottom-2 left-1.75 w-px bg-border sm:left-2.75" />

                    {TIMELINE.map((item, i) => {
                        return (<Reveal key={item.title + i} delay={i * 0.06} className={`mb-2 last:mb-0`}>
                            <div className="relative pb-10 last:pb-0">
                                <span className="absolute top-2 -left-8 grid size-4 place-items-center sm:-left-12">
                                    <span className="size-2.5 rounded-full bg-primary ring-4 ring-primary/15" />
                                </span>

                                <div className="rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
                                    <div className={`space-y-5`}>
                                        <div className={`flex items-start gap-4`}>
                                            {item.logo ?
                                                (
                                                    <Image
                                                        src={item.logo}
                                                        alt="James Madison University logo"
                                                        className={`size-16 shrink-0 rounded-lg object-contain`}
                                                    />
                                                ) :
                                                (
                                                    <div className={`grid grid-cols-1 place-items-center size-16 shrink-0 rounded-lg object-contain bg-primary text-primary-foreground text-lg`}>
                                                        {item.org[0].toUpperCase()}
                                                    </div>
                                                )}

                                            <div className={`min-w-0`}>
                                                <h3 className={`text-lg font-bold`}>
                                                    {item.org}
                                                </h3>

                                                <p className={`text-sm text-primary`}>
                                                    {item.title}
                                                </p>

                                                <p className={`mt-1 text-sm text-muted-foreground`}>
                                                    {item.period}
                                                </p>

                                                {item.distinction && (
                                                    <span className={`mt-2 inline-flex items-center gap-1.5 rounded-full border border-ok/40 bg-ok/10 px-3 py-1 text-xs font-medium text-ok`}>
                                                        <Award className={`size-3.5`} />
                                                        {item.distinction}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className={`h-px w-full bg-border`} />

                                        {item.points && item.points.length > 0 && (
                                            <div>
                                                <ul className="mt-4 space-y-2">
                                                    {item.points.map((p) => (
                                                        <li
                                                            key={p}
                                                            className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                                                        >
                                                            <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                                                            {p}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {item.achievements && (
                                            <div>
                                                <h4 className={`mb-3 text-sm font-semibold`}>
                                                    Academic achievements
                                                </h4>

                                                <ul className={`space-y-2`}>
                                                    {item.achievements?.map((achievement) => (
                                                        <li
                                                            key={achievement}
                                                            className={`flex gap-2.5 text-sm leading-relaxed text-muted-foreground`}
                                                        >
                                                            <span className={`mt-2 size-1 shrink-0 rounded-full bg-primary`} />
                                                            {achievement}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {item.coursework && (
                                            <div>
                                                <h4 className={`mb-3 text-sm font-semibold`}>
                                                    Relevant coursework
                                                </h4>

                                                <div className={`flex flex-wrap gap-2`}>
                                                    {item.coursework?.map((course) => (
                                                        <span
                                                            key={course}
                                                            className={`rounded-full border border-primary/30 bg-primary10 px-2.5 py-1 text-xs text-primary transition-colors hover:bg-primary hover:text-primary-foreground`}
                                                        >
                                                            {course}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <span className={`block font-mono text-[11px] uppercase tracking-wide text-muted-foreground`}>
                                            {item.kind}
                                        </span>
                                    </div>
                                    {/* {i === jmuGradTimelineEntry ? (
                                        <div className={`space-y-5`}>
                                            <div className={`flex items-start gap-4`}>
                                                {item.logo ?
                                                    (
                                                        <Image
                                                            src={item.logo}
                                                            alt="James Madison University logo"
                                                            className={`size-16 shrink-0 rounded-lg object-contain`}
                                                        />
                                                    ) :
                                                    (
                                                        <div className={`grid grid-cols-1 place-items-center size-16 shrink-0 rounded-lg object-contain bg-primary text-primary-foreground text-lg`}>
                                                            {item.org[0].toUpperCase()}
                                                        </div>
                                                    )}

                                                <div className={`min-w-0`}>
                                                    <h3 className={`text-lg font-bold`}>
                                                        {item.org}
                                                    </h3>

                                                    <p className={`text-sm text-primary`}>
                                                        {item.title}
                                                    </p>

                                                    <p className={`mt-1 text-sm text-muted-foreground`}>
                                                        {item.period}
                                                    </p>

                                                    {item.distinction && (
                                                        <span className={`mt-2 inline-flex items-center gap-1.5 rounded-full border border-ok/40 bg-ok/10 px-3 py-1 text-xs font-medium text-ok`}>
                                                            <Award className={`size-3.5`} />
                                                            {item.distinction}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className={`h-px w-full bg-border`} />

                                            {item.points && item.points.length > 0 && (
                                                <div>
                                                    <ul className="mt-4 space-y-2">
                                                        {item.points.map((p) => (
                                                            <li
                                                                key={p}
                                                                className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                                                            >
                                                                <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                                                                {p}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {item.achievements && (
                                                <div>
                                                    <h4 className={`mb-3 text-sm font-semibold`}>
                                                        Academic achievements
                                                    </h4>

                                                    <ul className={`space-y-2`}>
                                                        {item.achievements?.map((achievement) => (
                                                            <li
                                                                key={achievement}
                                                                className={`flex gap-2.5 text-sm leading-relaxed text-muted-foreground`}
                                                            >
                                                                <span className={`mt-2 size-1 shrink-0 rounded-full bg-primary`} />
                                                                {achievement}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {item.coursework && (
                                                <div>
                                                    <h4 className={`mb-3 text-sm font-semibold`}>
                                                        Relevant coursework
                                                    </h4>

                                                    <div className={`flex flex-wrap gap-2`}>
                                                        {item.coursework?.map((course) => (
                                                            <span
                                                                key={course}
                                                                className={`rounded-full border border-primary/30 bg-primary10 px-2.5 py-1 text-xs text-primary transition-colors hover:bg-primary hover:text-primary-foreground`}
                                                            >
                                                                {course}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            <span className={`block font-mono text-[11px] uppercase tracking-wide text-muted-foreground`}>
                                                {item.kind}
                                            </span>
                                        </div>

                                    ) :
                                        (
                                            <>
                                                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
                                                    <div className="min-w-8">
                                                        <h3 className="truncate text-lg font-semibold">
                                                            {item.title}
                                                        </h3>
                                                        <p className="truncate text-sm text-primary">{item.org}</p>
                                                    </div>
                                                    <span className="shrink-0 rounded-full border border-border px-4 py-1 font-mono text-[11px] text-muted-foreground">
                                                        {item.period}
                                                    </span>
                                                </div>

                                                <ul className="mt-4 space-y-2">
                                                    {item.points.map((p) => (
                                                        <li
                                                            key={p}
                                                            className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                                                        >
                                                            <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                                                            {p}
                                                        </li>
                                                    ))}
                                                </ul>

                                                <span className="mt-4 inline-block font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                                                    {item.kind}
                                                </span>
                                            </>
                                        )
                                    } */}
                                </div>
                            </div>
                        </Reveal>);
                    })}
                </div>
            </div>
            <SubHeading
                title="Awards & Achievements"
            />

            <div className={`mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2`}>
                {AWARDS.map((award, i) => {
                    const Icon = award.icon;
                    const dates = award.dates.join(", ");
                    return (
                        <Reveal
                            key={award.title}
                            delay={i * 0.08}
                        >
                            <div className={`group relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-golden/40 hover:shadow-[0_0_24px_var(--golden-glow)]`}>
                                <div className={`flex size-12 items-center justify-center rounded-xl border border-golden/20 bg-golden/10 transition-transform duration-300 group-hover:scale-110`}>
                                    <Icon className={`size-6 text-golden`} />
                                </div>

                                <div className={`flex flex-col gap-1`}>
                                    <h3 className={`text-lg font-semibold tracking-tight text-foreground`}>
                                        {award.title}
                                    </h3>

                                    <p className={`text-sm text-muted-foreground`}>
                                        {award.caption}
                                    </p>
                                </div>

                                <div className={`text-xs text-muted-foreground`}>
                                    {dates}
                                </div>
                            </div>
                        </Reveal>
                    )
                })}
            </div>
        </section>
    );
}
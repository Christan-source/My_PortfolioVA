/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { Header } from './components/Header';
import { PortraitImage } from './components/PortraitImage';
import { ResumeModal } from './components/ResumeModal';
import {
  CONTACT_ROWS,
  CORE_VALUES,
  CURRENTLY_BUILDING,
  PROFILE,
  PROJECTS,
  SERVICES,
  TOOLS_I_USE,
} from './data/portfolio';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      <Header />

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-surface py-section-sm md:py-section-lg">
          <div className="max-w-5xl mx-auto px-gutter-lg">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
              <div className="md:col-span-8 flex flex-col items-start gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                    {PROFILE.name}
                  </h1>
                  <p className="font-title text-title-lg text-on-surface-variant text-balance">
                    {PROFILE.role}
                  </p>
                </div>

                <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                  {PROFILE.heroBio}
                </p>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a
                    href="#work"
                    className="inline-flex items-center justify-center rounded bg-primary text-on-primary px-5 py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    View My Work
                  </a>
                  <a
                    href="#connect"
                    className="inline-flex items-center justify-center rounded bg-surface text-on-surface border border-outline px-5 py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    Let’s Connect
                  </a>
                </div>
              </div>

              <div className="md:col-span-4 flex justify-start md:justify-end">
                <PortraitImage />
              </div>
            </div>
          </div>
        </section>

        {/* My Story Section */}
        <section
          id="my-story"
          className="bg-surface-container border-y border-outline py-section-sm md:py-section-lg"
        >
          <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="max-w-prose flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                My Story
              </h2>
              {PROFILE.storyParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-body-md text-on-surface-variant text-pretty"
                >
                  {paragraph}
                </p>
              ))}
              <blockquote className="border-l-2 border-primary pl-gutter-md py-gutter-xs">
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {PROFILE.storyQuote}
                </p>
              </blockquote>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
              {CORE_VALUES.map((value) => (
                <article
                  key={value.title}
                  className="h-full bg-surface border border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <header>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {value.title}
                    </h3>
                  </header>
                  <div>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {value.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* What I Do Section */}
        <section id="what-i-do" className="bg-surface py-section-sm md:py-section-lg">
          <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                What I Do
              </h2>
            </div>

            {/* 2x2 Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
              {SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="h-full bg-surface border border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <header>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {service.title}
                    </h3>
                  </header>
                  <div>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Strengths & Tool Tags */}
            <div className="border-t border-outline pt-gutter-lg md:pt-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs max-w-prose">
                <h3 className="font-title text-title-md text-on-surface">Strengths</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {PROFILE.strengths}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-md text-on-surface">
                    Tools I use
                  </h3>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {TOOLS_I_USE.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center rounded-sm bg-surface-container border border-outline px-3 py-1 font-label text-label-md text-on-surface"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-md text-on-surface">
                    Currently building
                  </h3>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {CURRENTLY_BUILDING.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-sm bg-surface border border-outline px-3 py-1 font-label text-label-md text-on-surface-variant"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section
          id="work"
          className="bg-surface-container border-y border-outline py-section-sm md:py-section-lg"
        >
          <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-prose">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Work I’m Proud Of
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                These are simulated practice projects, not client work.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className={`h-full bg-surface border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md ${
                    project.fullWidthOnDesktop ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <header className="flex items-start justify-between gap-gutter-sm">
                      <h3 className="font-title text-title-lg text-on-surface text-balance">
                        {project.title}
                      </h3>
                      <span
                        role="status"
                        className="shrink-0 inline-flex items-center rounded-sm bg-surface-container border border-outline px-2.5 py-0.5 font-label text-label-sm text-on-surface"
                      >
                        {project.status}
                      </span>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {project.description}
                    </p>
                    <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                      <p className="font-body text-body-md text-on-surface-variant">
                        <span className="font-label text-label-md text-on-surface">
                          Tools:
                        </span>{' '}
                        {project.tools}
                      </p>
                      <p className="font-body text-body-md text-on-surface-variant">
                        <span className="font-label text-label-md text-on-surface">
                          Demonstrates:
                        </span>{' '}
                        {project.demonstrates}
                      </p>
                    </div>
                  </div>
                  <footer className="pt-gutter-md border-t border-outline">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface hover:opacity-75 transition-opacity duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Connect Section */}
        <section id="connect" className="bg-surface py-section-sm md:py-section-lg">
          <div className="max-w-2xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-xl">
            <div className="flex flex-col items-center gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Let’s Connect
              </h2>
              <p className="font-title text-title-lg text-on-surface text-balance">
                Could your workday use a little more order?
              </p>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                Tell me what’s taking up your time. I’d be glad to hear about your
                business and see whether I can help.
              </p>
            </div>

            <div className="w-full border border-outline rounded-md bg-surface p-gutter-lg text-left flex flex-col gap-gutter-sm">
              {CONTACT_ROWS.map((row, index) => (
                <div
                  key={row.label}
                  className={`flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-gutter-xs ${
                    index < CONTACT_ROWS.length - 1 ? 'border-b border-outline' : ''
                  }`}
                >
                  <span className="font-label text-label-md text-on-surface shrink-0">
                    {row.label}
                  </span>
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.external ? '_blank' : undefined}
                      rel={row.external ? 'noopener noreferrer' : undefined}
                      className={`font-body text-body-md text-on-surface-variant hover:text-on-surface underline underline-offset-4 transition-colors duration-state-change ease-state-change ${
                        row.breakAll ? 'break-all' : ''
                      } ${row.tabularNums ? 'tabular-nums' : ''} sm:text-right`}
                    >
                      {row.displayValue}
                    </a>
                  ) : (
                    <span
                      className={`font-body text-body-md text-on-surface-variant ${
                        row.tabularNums ? 'tabular-nums' : ''
                      }`}
                    >
                      {row.displayValue}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-gutter-md">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center rounded bg-primary text-on-primary px-6 py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Let’s Connect
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded bg-surface text-on-surface border border-outline px-6 py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline bg-surface py-gutter-lg">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-xs sm:gap-gutter-sm text-center">
          <span className="font-label text-label-sm text-on-surface-variant">
            {PROFILE.name}
          </span>
          <span className="font-label text-label-sm text-on-surface-variant">
            {PROFILE.footerRole}
          </span>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

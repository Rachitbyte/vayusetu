import { useState } from "react";
import type { TranslationDictionary } from "../../i18n/types";
import { Card } from "../common/Card";
import { AlertTriangleIcon, ChevronDownIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface LearnViewProps {
  t: TranslationDictionary;
}

export function LearnView({ t }: LearnViewProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(t.learn.faqs[0]?.id ?? null);

  return (
    <div className="space-y-6">
      <Card ariaLabelledBy="learn-heading">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="info" label={t.nav.learn.label} />
        </div>
        <h1
          id="learn-heading"
          className="mt-2 text-xl font-semibold tracking-tight text-[var(--vs-text)] sm:text-2xl"
        >
          {t.learn.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[var(--vs-text-secondary)]">{t.learn.subtitle}</p>
      </Card>

      {/* Official Indian AQI Categories: Stacked cards on mobile, Table on md+ */}
      <Card ariaLabelledBy="aqi-bands-heading">
        <h2 id="aqi-bands-heading" className="text-lg font-semibold text-[var(--vs-text)]">
          {t.learn.bandsTitle}
        </h2>
        <p className="mt-1.5 text-sm text-[var(--vs-text-secondary)]">{t.learn.bandsNote}</p>

        {/* Mobile stacked cards (< md) */}
        <div className="mt-4 space-y-2.5 md:hidden">
          {t.learn.bands.map((band) => (
            <div
              key={band.id}
              className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/60 p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${band.badgeClass}`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: band.swatchHex }}
                  />
                  <span>{band.label}</span>
                </span>
                <span className="text-xs font-semibold text-[var(--vs-text)]">
                  AQI {band.range}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                {band.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table (md+) */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--vs-border-strong)] text-xs font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]">
                <th className="py-2.5 pr-4">{t.learn.rangeCol}</th>
                <th className="py-2.5 pr-4">{t.learn.categoryCol}</th>
                <th className="py-2.5">{t.learn.contextCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--vs-border)]">
              {t.learn.bands.map((band) => (
                <tr key={band.id}>
                  <td className="py-3 pr-4 font-semibold whitespace-nowrap text-[var(--vs-text)]">
                    {band.range}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${band.badgeClass}`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: band.swatchHex }}
                      />
                      <span>{band.label}</span>
                    </span>
                  </td>
                  <td className="py-3 text-[var(--vs-text-secondary)]">{band.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pollutant Glossary */}
      <section aria-labelledby="pollutants-heading" className="space-y-3">
        <h2 id="pollutants-heading" className="text-lg font-semibold text-[var(--vs-text)]">
          {t.learn.pollutantsTitle}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.learn.pollutants.map((pollutant) => (
            <Card key={pollutant.code} as="article">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-[var(--vs-primary)]">
                  {pollutant.code}
                </h3>
                <span className="rounded-md bg-[var(--vs-surface-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--vs-text-muted)]">
                  {pollutant.unit}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-[var(--vs-text)]">{pollutant.name}</p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                {pollutant.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Limitations & FAQs */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card ariaLabelledBy="limitations-heading" className="lg:col-span-5">
          <h2 id="limitations-heading" className="text-lg font-semibold text-[var(--vs-text)]">
            {t.learn.limitationsTitle}
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[var(--vs-text-secondary)]">
            {t.learn.limitations.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--vs-primary)]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card ariaLabelledBy="faq-heading" className="lg:col-span-7">
          <h2 id="faq-heading" className="text-lg font-semibold text-[var(--vs-text)]">
            {t.learn.faqTitle}
          </h2>
          <div className="mt-3 divide-y divide-[var(--vs-border)]">
            {t.learn.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 py-1.5 text-left text-sm font-semibold text-[var(--vs-text)] hover:text-[var(--vs-primary)]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDownIcon
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-2 text-sm leading-relaxed text-[var(--vs-text-secondary)]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Medical & safety disclaimer */}
      <Card subtle ariaLabelledBy="medical-disclaimer-heading">
        <div className="flex items-start gap-3">
          <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-amber-text)]" />
          <div className="space-y-1">
            <h2
              id="medical-disclaimer-heading"
              className="text-sm font-semibold text-[var(--vs-text)]"
            >
              {t.learn.medicalDisclaimerTitle}
            </h2>
            <p className="text-sm text-[var(--vs-text-secondary)]">{t.learn.medicalDisclaimer}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

import { CheckCircle2, ClipboardCheck, Factory, FileSearch, FlaskConical, HeartPulse, Layers, ShieldCheck, Users } from 'lucide-react'
import { PageHero } from '@/components/layout/page-hero'
import { PartnerCTA } from '@/components/layout/partner-cta'
import { Photo } from '@/components/ui/photo'
import { ImageReveal, Reveal } from '@/components/ui/motion'
import { productionSteps, qaVsQc, qualityBenefits, qualityIntro, qualitySafety, qualitySections } from '@/data/content'
import { photos } from '@/data/images'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Committed to Quality-Focused Pharmaceutical Processes',
  description: 'How McASTRO PHARMA LLP approaches quality commitment, GMP-focused manufacturing partners, quality assurance, quality control and traceability.',
  path: '/quality-production',
})

const icons = [Layers, Factory, ClipboardCheck, FlaskConical, Users, FileSearch]
const stats = [
  { v: 'GMP', l: 'focused manufacturing partners' },
  { v: 'QA + QC', l: 'systems and testing together' },
  { v: '6', l: 'quality principles' },
  { v: 'India', l: 'made with trusted partners' },
]

export default function Quality() {
  return (
    <>
      <PageHero eyebrow="Our Quality Production" title={<>Committed to <em>Quality-Focused</em> Pharmaceutical Processes</>} intro="We work with GMP-focused manufacturing partners in India, and we value clear processes, careful testing and traceable records." crumbs={[{ name: 'Quality Production', path: '/quality-production' }]} photo={photos.tabletLine} position="75% 50%" />

      <section className="border-b border-royal/10 bg-white">
        <div className="wrap grid grid-cols-2 gap-px py-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.v} delay={i * 0.05} className="px-4 py-2 text-center md:border-l md:border-royal/10 md:first:border-l-0">
              <p className="font-display text-2xl text-royal md:text-3xl">{s.v}</p>
              <p className="mt-1 text-sm text-slate">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-10 lg:py-14">
        <div className="wrap grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <div>
            <Reveal><p className="eyebrow">Our commitment</p></Reveal>
            <Reveal delay={0.05}><h2 className="h-display mt-3 text-[clamp(1.9rem,2.8vw,2.7rem)]">Quality is the foundation of a responsible brand</h2></Reveal>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-slate lg:text-[1.05rem]">
            {qualityIntro.map((t, i) => <Reveal key={i} delay={i * 0.05}><p>{t}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-ice/70 py-10 lg:py-14">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="lg:sticky lg:top-28">
            <Reveal><p className="eyebrow">What quality means here</p></Reveal>
            <Reveal delay={0.05}><h2 className="h-display mt-3 text-[clamp(1.9rem,2.8vw,2.7rem)]">Six things we stand on</h2></Reveal>
            <Reveal delay={0.1}><p className="mt-3 max-w-md text-base leading-relaxed text-slate">Pharmaceutical quality is not one test. It is a chain of careful steps, and every link matters.</p></Reveal>
            <ImageReveal className="relative mt-6 hidden aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_30px_60px_-35px_rgba(9,43,76,.55)] lg:block"><Photo photo={photos.qcLab} position="65% 45%" sizes="40vw" /></ImageReveal>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {qualitySections.map((q, i) => {
              const Icon = icons[i]
              return (
                <Reveal key={q.title} delay={i * 0.05} className={`rounded-2xl border border-royal/10 bg-white p-5 shadow-[0_10px_30px_-24px_rgba(9,43,76,.5)] transition hover:-translate-y-0.5 hover:border-accent/50 ${i === 0 ? 'sm:col-span-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal"><Icon className="size-5" /></span>
                    <h3 className="text-lg font-semibold leading-snug text-navy">{q.title}</h3>
                  </div>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-slate">{q.body}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-10 lg:py-14">
        <div className="wrap">
          <Reveal><p className="eyebrow">QA &amp; QC</p></Reveal>
          <Reveal delay={0.05}><h2 className="h-display mt-3 text-[clamp(1.9rem,2.8vw,2.7rem)]">Two checks, one standard</h2></Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {qaVsQc.map((c, i) => (
              <Reveal key={c.k} delay={i * 0.06} className="flex gap-5 rounded-2xl border border-royal/10 bg-ice/60 p-6">
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-royal font-display text-lg text-white">{c.k}</span>
                <div>
                  <h3 className="text-xl font-semibold text-navy">{c.title}</h3>
                  <ul className="mt-3 grid gap-1.5 text-base text-slate sm:grid-cols-2">
                    {c.points.map((x) => <li key={x} className="flex items-start gap-2"><CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" />{x}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-ice/70 to-white py-10 lg:py-14">
        <div className="wrap">
          <Reveal><p className="eyebrow">Ensuring quality</p></Reveal>
          <Reveal delay={0.05}><h2 className="h-display mt-3 max-w-3xl text-[clamp(1.9rem,2.8vw,2.7rem)]">Why we keep investing in quality</h2></Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {qualityBenefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06} className="rounded-2xl border border-royal/10 bg-white p-6">
                <p className="font-display text-3xl text-accent">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-navy">{b.title}</h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-slate">{b.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark relative isolate overflow-hidden bg-midnight py-10 lg:py-14">
        <div className="absolute inset-0 -z-10"><Photo photo={photos.cleanroom} position="center" sizes="100vw" className="opacity-15 mix-blend-luminosity" /></div>
        <div className="grid-lines absolute inset-0 -z-10 opacity-30" />
        <div className="wrap relative">
          <Reveal><p className="eyebrow light">Production process</p></Reveal>
          <Reveal delay={0.05}><h2 className="h-display light mt-3 text-[clamp(1.9rem,2.8vw,2.7rem)]">From material to <em>medicine</em></h2></Reveal>
          <ol className="mt-7 grid gap-3 md:grid-cols-5">
            {productionSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.05} className="rounded-xl border border-white/15 bg-white/[.06] p-5">
                <p className="font-display text-3xl text-cyan">{s.n}</p>
                <h3 className="mt-2 text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-10 lg:py-14">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
          <div>
            <Reveal><p className="eyebrow">Safety</p></Reveal>
            <Reveal delay={0.05}><h2 className="h-display mt-3 text-[clamp(1.9rem,2.8vw,2.7rem)]">{qualitySafety.title}</h2></Reveal>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate lg:text-[1.05rem]">
              {qualitySafety.body.map((t, i) => <Reveal key={i} delay={i * 0.05}><p>{t}</p></Reveal>)}
            </div>
          </div>
          <Reveal className="rounded-2xl border border-royal/10 bg-ice/60 p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-royal text-white"><HeartPulse className="size-5" /></span>
            <ul className="mt-4 space-y-3 text-base text-slate">
              {qualitySafety.points.map((x) => <li key={x} className="flex items-start gap-2.5"><CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" />{x}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-10 lg:py-12">
        <div className="wrap">
          <Reveal className="rounded-2xl border border-royal/10 bg-ice/60 p-6 md:flex md:items-center md:gap-8 md:p-8">
            <span className="mb-4 grid size-12 shrink-0 place-items-center rounded-xl bg-royal text-white md:mb-0"><ShieldCheck className="size-6" /></span>
            <div>
              <h2 className="text-xl font-semibold text-navy">Our approach to standards</h2>
              <p className="mt-2 text-base leading-relaxed text-slate">Credibility must be earned and evidenced. Licences, certifications and approvals are published only when verified, and partners are welcome to ask us for documentation directly.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <PartnerCTA />
    </>
  )
}

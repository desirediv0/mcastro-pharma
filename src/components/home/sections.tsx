import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Factory, FlaskConical, Handshake, Layers, MessageSquareText, ShieldCheck, TrendingUp } from 'lucide-react'
import { Reveal, ImageReveal, Stagger, StaggerItem } from '../ui/motion'
import { Photo } from '../ui/photo'
import { CategoryPanel } from '../products/category-panel'
import { categories } from '@/data/categories'
import { milestones, whyChoose } from '@/data/content'
import { photos } from '@/data/images'

const H2 = 'h-display mt-5 text-[clamp(2.5rem,3.7vw,3.4rem)]'
const LEAD = 'mt-6 max-w-xl text-lg leading-relaxed text-slate lg:text-xl'

export function Intro() {
  const pillars = [
    { I: ShieldCheck, t: 'Quality-focused processes', b: 'A commitment to quality-oriented standards.' },
    { I: Handshake, t: 'Long-term relationships', b: 'Lasting partnerships built on responsible practice.' },
    { I: TrendingUp, t: 'Continuous growth', b: 'A forward-looking approach to business development.' },
  ]
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-ice to-white py-14 lg:py-24">
      <div className="pointer-events-none absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-sky/70 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-16 lg:grid-cols-[1.02fr_1fr] lg:gap-20">
        {/* Photo collage */}
        <div className="relative order-2 pb-14 pr-6 lg:order-1 lg:pb-16 lg:pr-12">
          <div className="absolute -left-5 -top-5 hidden h-40 w-40 rounded-[20px] border-2 border-cyan/50 lg:block" aria-hidden="true" />
          <ImageReveal className="relative aspect-[5/4.4] overflow-hidden rounded-[22px] shadow-[0_50px_90px_-45px_rgba(9,43,76,.6)] ring-1 ring-mist">
            <Photo photo={photos.labInterior} position="35% 50%" sizes="(min-width:1024px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
          </ImageReveal>
          <Reveal delay={0.25} className="absolute bottom-0 right-0 hidden aspect-[4/3] w-[44%] overflow-hidden rounded-[18px] border-[6px] border-white shadow-[0_30px_60px_-30px_rgba(9,43,76,.6)] sm:block">
            <Photo photo={photos.labTeam} position="60% 45%" sizes="25vw" />
          </Reveal>
          <Reveal delay={0.35} className="absolute -bottom-2 left-4 max-w-[290px] rounded-2xl bg-navy p-6 text-white shadow-[0_30px_60px_-24px_rgba(9,43,76,.7)] lg:left-8">
            <div className="h-1 w-12 rounded-full bg-gradient-to-r from-cyan to-white/80" />
            <p className="mt-3 font-display text-[1.45rem] leading-snug">Quality, responsibility and long-term partnership.</p>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal><p className="eyebrow">Company introduction · Since 1999</p></Reveal>
          <Reveal delay={0.08}><h2 className={H2}>Building Trust Through <em>Pharmaceutical Excellence</em></h2></Reveal>
          <Reveal delay={0.16}><p className={LEAD}>McASTRO PHARMA LLP is focused on developing a diverse pharmaceutical portfolio across multiple therapeutic categories. We believe in building long-term relationships through responsible business practices, quality-focused processes and a commitment to continuous growth.</p></Reveal>
          <ul className="mt-8 space-y-3">
            {pillars.map(({ I, t, b }, i) => (
              <Reveal key={t} delay={0.2 + i * 0.07}>
                <li className="flex items-center gap-4 rounded-2xl border border-mist bg-white p-4 pr-6 shadow-[0_10px_26px_-20px_rgba(9,43,76,.35)] transition-all hover:-translate-y-0.5 hover:border-cyan/60">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-royal to-cyan text-white"><I className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" /></span>
                  <div><p className="text-lg font-semibold text-navy">{t}</p><p className="text-base text-slate">{b}</p></div>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.45}><div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/founders-story" className="btn btn-primary">Discover Our Story<ArrowRight aria-hidden="true" /></Link>
            <Link href="/products" className="link-arrow">Explore {categories.length} categories<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div></Reveal>
        </div>
      </div>
    </section>
  )
}

export function FounderPreview() {
  const points = ['A vision', 'A growing portfolio', 'Lasting relationships']
  return (
    <section className="py-12 lg:py-16">
      <div className="wrap">
        <div className="on-dark relative isolate overflow-hidden rounded-[28px] bg-navy shadow-[0_60px_110px_-50px_rgba(9,43,76,.8)]">
          <div className="grid-lines absolute inset-0 -z-10 opacity-30" />
          <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-royal/50 blur-[110px]" aria-hidden="true" />
          <div className="grid lg:grid-cols-[.9fr_1.1fr]">
            {/* Photo side */}
            <ImageReveal className="relative min-h-[320px] lg:min-h-[560px]">
              <Photo photo={photos.pharmacy} position="30% 50%" sizes="(min-width:1024px) 45vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-navy" />
              <div className="absolute bottom-6 left-6 right-6 max-w-sm rounded-2xl border border-white/25 bg-white/12 p-6 backdrop-blur-xl lg:bottom-10 lg:left-10">
                <p className="font-display text-5xl leading-none text-cyan">“</p>
                <p className="mt-1 font-display text-2xl leading-snug text-white">A vision, a commitment and a growing portfolio.</p>
              </div>
            </ImageReveal>
            {/* Copy side */}
            <div className="p-8 sm:p-12 lg:p-14">
              <Reveal><p className="eyebrow light">Founder’s Story</p></Reveal>
              <Reveal delay={0.08}><h2 className={`${H2} light`}>A Journey Built on <em>Vision and Commitment</em></h2></Reveal>
              <Reveal delay={0.16}><p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 lg:text-xl">Every meaningful journey begins with a vision. McASTRO PHARMA LLP represents a commitment to pharmaceutical business development, growing product portfolios and lasting professional relationships.</p></Reveal>
              <ol className="mt-9 grid gap-4 sm:grid-cols-3">
                {points.map((t, i) => (
                  <Reveal key={t} delay={0.2 + i * 0.07}>
                    <li className="group h-full rounded-2xl border border-white/15 bg-white/[.06] p-5 transition-colors hover:border-cyan/60 hover:bg-white/[.1]">
                      <span className="font-display text-4xl leading-none text-cyan">0{i + 1}</span>
                      <span className="mt-4 block h-px w-full bg-gradient-to-r from-cyan/70 to-transparent" />
                      <p className="mt-4 text-lg font-semibold leading-snug text-white">{t}</p>
                    </li>
                  </Reveal>
                ))}
              </ol>
              <Reveal delay={0.4}><Link href="/founders-story" className="btn btn-light mt-10">Read Our Story<ArrowRight aria-hidden="true" /></Link></Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function MilestonesStrip() {
  return (
    <section className="on-dark relative overflow-hidden bg-midnight py-14 lg:py-20">
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-royal/40 blur-[120px]" />
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><p className="eyebrow light">Company milestones</p></Reveal>
            <Reveal delay={0.08}><h2 className={`${H2} light`}>Progress That Shapes <em>Our Journey</em></h2></Reveal>
            <Reveal delay={0.14}><p className="mt-5 max-w-lg text-lg text-white/70">Explore the journey, progress and evolving vision of McASTRO PHARMA LLP.</p></Reveal>
          </div>
          <Link href="/milestones" className="btn btn-outline-light">Full timeline<ArrowRight aria-hidden="true" /></Link>
        </div>
        <ol className="relative mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:gap-x-5">
          {milestones.filter((m) => m.home).map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08} className="relative min-w-0">
              <p className="whitespace-nowrap font-display text-[clamp(2.6rem,9vw,3.6rem)] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(140,201,242,.9)] lg:text-[clamp(2.2rem,3.1vw,3.4rem)]">{m.year}</p>
              <div className="mt-4 flex items-center" aria-hidden="true"><span className="h-3.5 w-3.5 shrink-0 rounded-full bg-cyan ring-[6px] ring-cyan/25" /><span className="ml-1 h-px flex-1 bg-gradient-to-r from-cyan/70 to-transparent" /></div>
              <p className="mt-5 text-[13px] font-bold uppercase tracking-[.14em] text-cyan">{m.group}</p>
              <h3 className="mt-2 font-display text-[1.35rem] leading-tight text-white">{m.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/70">{m.brief ?? m.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

const showcase = ['antibiotics', 'cough-syrup', 'gastro-care', 'anti-hypertensive', 'anti-diabetic', 'neuropathy', 'nutraceuticals', 'anti-allergic']
export function CategoryShowcase() {
  const idx = (s: string) => categories.findIndex((c) => c.slug === s)
  const cell = (s: string, span: string, size: 'lg' | 'md' | 'sm') => <StaggerItem key={s} className={span}><CategoryPanel c={categories[idx(s)]} size={size} index={idx(s)} /></StaggerItem>
  return (
    <section className="py-14 lg:py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><p className="eyebrow">Product portfolio</p></Reveal>
            <Reveal delay={0.08}><h2 className={`${H2} max-w-2xl`}>Explore Our <em>Pharmaceutical Portfolio</em></h2></Reveal>
            <Reveal delay={0.14}><p className="mt-5 max-w-xl text-lg text-slate">Discover the McASTRO PHARMA portfolio across multiple pharmaceutical categories and formulations.</p></Reveal>
          </div>
          <Link href="/products" className="btn btn-ghost">View All Categories<ArrowRight aria-hidden="true" /></Link>
        </div>
        <Stagger className="mt-10 grid auto-rows-[250px] gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[230px]">
          {cell(showcase[0], 'sm:col-span-2 lg:col-span-6 lg:row-span-2', 'lg')}
          {cell(showcase[1], 'lg:col-span-6 lg:row-span-1', 'md')}
          {cell(showcase[2], 'lg:col-span-3', 'sm')}
          {cell(showcase[3], 'lg:col-span-3', 'sm')}
          {cell(showcase[4], 'lg:col-span-3', 'sm')}
          {cell(showcase[5], 'lg:col-span-3', 'sm')}
          {cell(showcase[6], 'lg:col-span-3', 'sm')}
          {cell(showcase[7], 'lg:col-span-3', 'sm')}
        </Stagger>
      </div>
    </section>
  )
}

export { FeaturedShowcase as FeaturedProducts } from './featured-showcase'

export function QualityBand() {
  return (
    <section className="relative bg-white pb-8 pt-4">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[20px] bg-navy shadow-[0_50px_100px_-50px_rgba(9,43,76,.7)] lg:grid-cols-[1.25fr_1fr]">
          <div className="relative min-h-[360px] lg:min-h-[640px]">
            <Photo photo={photos.cleanroom} position="55% 50%" sizes="(min-width: 1024px) 60vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy/40" />
          </div>
          <div className="on-dark relative flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <div className="grain absolute inset-0 opacity-60" />
            <Reveal className="relative">
              <p className="eyebrow light">Our Quality Production</p>
              <h2 className="h-display light mt-5 text-[clamp(2.3rem,3.4vw,3.2rem)]">Quality Is at the Heart of <em>Our Approach</em></h2>
              <p className="mt-6 text-lg leading-relaxed text-white/80">We believe in the importance of quality-focused processes, responsible manufacturing practices and continuous attention to pharmaceutical product standards.</p>
              <ul className="mt-8 space-y-3">
                {['Quality-focused processes', 'Responsible manufacturing practices', 'Attention to product standards'].map((q) => <li key={q} className="flex items-center gap-3 text-lg font-semibold text-white"><ShieldCheck className="h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />{q}</li>)}
              </ul>
              <Link href="/quality-production" className="btn btn-light mt-10">Explore Our Quality Commitment<ArrowRight aria-hidden="true" /></Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Manufacturing partnerships: copy supplied by the client. */
export function ManufacturingBand() {
  const points = [
    { I: Factory, t: 'Trusted manufacturing partners', b: 'We collaborate with advanced, reliable, top-tier manufacturing facilities in India.' },
    { I: MessageSquareText, t: 'Feedback from the field', b: 'Market feedback, particularly from doctors, and real-time data are shared with our manufacturing facilities.' },
    { I: FlaskConical, t: 'Better formulations', b: 'Standard formulations are enhanced into more advanced versions, guided by doctor and patient feedback.' },
  ]
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-ice py-14 lg:py-24">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div>
          <Reveal><p className="eyebrow">Manufacturing &amp; formulations</p></Reveal>
          <Reveal delay={0.08}><h2 className={H2}>Built with India’s <em>most reliable manufacturing partners</em></h2></Reveal>
          <Reveal delay={0.16}><p className={LEAD}>McASTRO has been collaborating with the most advanced, reliable and top-tier manufacturing facilities in India. With a diverse range of formulations in various forms addressing multiple therapeutic areas, ensuring the highest quality of our specialties has been our top priority.</p></Reveal>
          <Reveal delay={0.22}><p className="mt-5 max-w-xl text-lg leading-relaxed text-slate lg:text-xl">Providing market feedback, particularly from doctors, and real-time data to the manufacturing facilities has enabled us to develop optimal formulations, especially for critical care products. Enhancing standard formulations to more advanced versions, while considering feedback from doctors and patients, has been a strength of McASTRO.</p></Reveal>
          <Reveal delay={0.3}><Link href="/quality-production" className="btn btn-primary mt-9">Our Quality &amp; Production<ArrowRight aria-hidden="true" /></Link></Reveal>
        </div>
        <ul className="grid gap-4">
          {points.map(({ I, t, b }, i) => (
            <Reveal key={t} delay={0.12 + i * 0.08}>
              <li className="group flex gap-5 rounded-2xl border border-mist bg-white p-6 shadow-[0_14px_36px_-24px_rgba(9,43,76,.3)] transition-all hover:-translate-y-1 hover:border-cyan/60 hover:shadow-[0_30px_60px_-30px_rgba(7,84,154,.45)] lg:p-8">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-royal to-cyan text-white"><I className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" /></span>
                <div><h3 className="font-display text-[1.5rem] leading-tight text-navy">{t}</h3><p className="mt-2 text-lg leading-relaxed text-slate">{b}</p></div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PresenceBand() {
  return (
    <section className="on-dark relative isolate mt-10 overflow-hidden bg-navy py-14 lg:py-20">
      <div className="absolute inset-0 -z-10"><Photo photo={photos.warehouse} position="center 55%" sizes="100vw" className="opacity-30 mix-blend-luminosity" /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-royal/55" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr]">
        <div>
          <Reveal><p className="eyebrow light">Our Presence</p></Reveal>
          <Reveal delay={0.08}><h2 className={`${H2} light`}>Growing Connections, <em>Expanding Reach</em></h2></Reveal>
          <Reveal delay={0.16}><p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80 lg:text-xl">Since 1999 our network has grown from three headquarters to all of Madhya Pradesh and Chhattisgarh and into Maharashtra, built on business relationships and long-term collaboration.</p></Reveal>
          <Reveal delay={0.24}><Link href="/our-presence" className="btn btn-light mt-9">Discover Our Presence<ArrowRight aria-hidden="true" /></Link></Reveal>
        </div>
        <ConnectionMap />
      </div>
    </section>
  )
}

/** Stylised, animated network of the three states we work in. Positions are schematic, not a real map. */
export function ConnectionMap() {
  const hubs = [
    { name: 'Madhya Pradesh', since: 'Since 1999', x: 36, y: 30, r: 3.4, ly: -7.5 },
    { name: 'Chhattisgarh', since: 'Since 1999', x: 72, y: 50, r: 2.8, ly: -6.5 },
    { name: 'Maharashtra', since: 'Since 2017', x: 40, y: 74, r: 2.6, ly: 8.5 },
  ]
  const links: [number, number][] = [[0, 1], [0, 2], [1, 2]]
  const sats = [[-11, -3], [-8, 8], [9, -9], [12, 5], [2, 12], [-3, -13]]
  const bg = Array.from({ length: 13 * 11 }, (_, i) => ({ x: 4 + (i % 13) * 7.6, y: 4 + Math.floor(i / 13) * 8, i }))
  return (
    <div className="net relative mx-auto aspect-[10/9] w-full max-w-2xl" role="img" aria-label="Illustration of the McASTRO PHARMA network across Madhya Pradesh, Chhattisgarh and Maharashtra">
      <svg viewBox="0 0 100 90" className="net-float h-full w-full overflow-visible">
        {bg.map((d) => <circle key={d.i} className="net-dot" style={{ animationDelay: `${((d.i * 37) % 50) / 10}s` }} cx={d.x} cy={d.y} r=".45" fill="#8cc9f2" fillOpacity=".3" />)}
        {links.map(([i, j], n) => {
          const A = hubs[i], B = hubs[j]
          return (
            <g key={n}>
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#8cc9f2" strokeOpacity=".4" strokeWidth=".35" />
              <line className="net-flow" style={{ animationDelay: `${n * 0.5}s` }} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#bfe3fa" strokeWidth=".5" strokeLinecap="round" strokeDasharray="1.6 7" />
              <circle className="net-anim" r="1" fill="#fff">
                <animateMotion dur={`${3.6 + n * 0.7}s`} begin={`${n * 0.9}s`} repeatCount="indefinite" path={`M${A.x} ${A.y} L${B.x} ${B.y}`} />
              </circle>
              <circle className="net-anim" r=".8" fill="#8cc9f2">
                <animateMotion dur={`${4.2 + n * 0.5}s`} begin={`${n * 0.5 + 1.8}s`} repeatCount="indefinite" path={`M${B.x} ${B.y} L${A.x} ${A.y}`} />
              </circle>
            </g>
          )
        })}
        {hubs.map((h, i) => (
          <g key={h.name}>
            {sats.map(([dx, dy], k) => {
              const sx = h.x + dx * (0.8 + (i % 2) * 0.15), sy = h.y + dy * 0.9
              return (
                <g key={k}>
                  <line x1={h.x} y1={h.y} x2={sx} y2={sy} stroke="#8cc9f2" strokeOpacity=".3" strokeWidth=".25" />
                  <circle className="net-dot" style={{ animationDelay: `${(k * 0.7 + i) % 4}s` }} cx={sx} cy={sy} r=".9" fill="#bfe3fa" />
                </g>
              )
            })}
            <circle className="net-ring" style={{ animationDelay: `${i * 0.9}s`, transformOrigin: `${h.x}px ${h.y}px` }} cx={h.x} cy={h.y} r={h.r} fill="none" stroke="#8cc9f2" strokeWidth=".35" />
            <g className="net-hub" style={{ animationDelay: `${i * 0.5}s`, transformOrigin: `${h.x}px ${h.y}px` }}>
              <circle cx={h.x} cy={h.y} r={h.r * 1.9} fill="#8cc9f2" fillOpacity=".2" />
              <circle cx={h.x} cy={h.y} r={h.r} fill="#fff" />
              <circle cx={h.x} cy={h.y} r={h.r * 0.45} fill="#07549A" />
            </g>
            <text x={h.x} y={h.y + h.ly} textAnchor="middle" fill="#fff" fontSize="3.6" fontWeight="700">{h.name}</text>
            <text x={h.x} y={h.y + h.ly + 3.8} textAnchor="middle" fill="#bfe3fa" fontSize="2.7" fontWeight="600">{h.since}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

const whyIcons = { layers: Layers, shield: ShieldCheck, handshake: Handshake, trending: TrendingUp }
export function WhyChoose() {
  const items = whyChoose
  return (
    <section className="py-14 lg:py-20">
      <div className="wrap">
        <Reveal><p className="eyebrow">Why McASTRO PHARMA</p></Reveal>
        <Reveal delay={0.08}><h2 className={`${H2} max-w-2xl`}>Built Around <em>Commitment and Trust</em></h2></Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {items.map((w, i) => {
            const I = whyIcons[w.icon]
            const styles = [
              'lg:col-span-7 bg-gradient-to-br from-sky to-white',
              'lg:col-span-5 bg-navy text-white',
              'lg:col-span-5 bg-white',
              'lg:col-span-7 bg-gradient-to-br from-royal to-navy text-white',
            ][i]
            const dark = i === 1 || i === 3
            return (
              <Reveal key={w.title} delay={i * 0.07} className={`${styles} group relative overflow-hidden rounded-xl border border-mist p-8 lg:min-h-[290px] lg:p-11`}>
                <span className={`absolute -right-10 -top-10 h-44 w-44 rounded-full ${dark ? 'bg-white/10' : 'bg-royal/[.06]'} transition-transform duration-500 group-hover:scale-150`} aria-hidden="true" />
                <span className={`relative grid h-14 w-14 place-items-center rounded-xl ${dark ? 'bg-white/12 text-white ring-1 ring-white/25' : 'bg-gradient-to-br from-royal to-cyan text-white'}`}><I className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" /></span>
                <h3 className={`relative mt-9 font-display text-[2rem] leading-tight ${dark ? 'text-white' : 'text-navy'}`}>{w.title}</h3>
                <p className={`relative mt-3 max-w-md text-lg leading-relaxed ${dark ? 'text-white/80' : 'text-slate'}`}>{w.body}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ContactStrip() {
  return (
    <section className="border-t border-mist bg-ice py-10">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="h-display mt-4 text-4xl lg:text-5xl">Have a business enquiry?</h2>
          <p className="mt-4 max-w-xl text-lg text-slate">Send us your enquiry and our team will be ready to receive it.</p>
        </div>
        <Link href="/contact" className="btn btn-primary !px-8 !py-4">Contact Us<ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </section>
  )
}

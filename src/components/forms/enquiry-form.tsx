'use client'
import { useRef, useState } from 'react'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle, RotateCcw } from 'lucide-react'
import { company } from '@/data/company'

type Mode = 'partner' | 'general'
type Values = Record<string, string>
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'manual'

const businessTypes = ['Distributor', 'Stockist', 'Wholesaler', 'Business associate', 'Healthcare distribution partner', 'Other']
const required: Record<Mode, string[]> = {
  partner: ['name', 'company', 'email', 'phone', 'city', 'businessType', 'message'],
  general: ['name', 'email', 'message'],
}
const labels: Record<string, string> = { name: 'Full Name', company: 'Company Name', email: 'Email', phone: 'Phone', city: 'City', businessType: 'Business Type', message: 'Message' }
const placeholders: Record<Mode, Record<string, string>> = {
  partner: { name: 'Your full name', company: 'Your company or firm name', email: 'name@company.com', phone: 'e.g. +91 98765 43210', city: 'City you operate from', message: 'Tell us about your business, the regions you serve and the categories you are interested in.' },
  general: { name: 'Your full name', email: 'name@company.com', phone: 'e.g. +91 98765 43210 (optional)', message: 'How can we help you?' },
}

function validate(mode: Mode, v: Values) {
  const e: Values = {}
  for (const k of required[mode]) if (!v[k]?.trim()) e[k] = k === 'businessType' ? 'Please select a business type' : `Please enter your ${labels[k].toLowerCase()}`
  if (v.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address, e.g. name@company.com'
  if (v.phone?.trim() && !/^[+()\d\s-]{7,16}$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number (digits, +, spaces and - only)'
  if (v.message?.trim() && v.message.trim().length < 10) e.message = 'Please add a little more detail (at least 10 characters)'
  return e
}

function summary(mode: Mode, v: Values) {
  const head = mode === 'partner' ? 'Partnership enquiry (McASTRO PHARMA website)' : 'General enquiry (McASTRO PHARMA website)'
  const lines = (mode === 'partner' ? ['name', 'company', 'businessType', 'city', 'phone', 'email'] : ['name', 'phone', 'email']).filter((k) => v[k]?.trim()).map((k) => `${labels[k]}: ${v[k].trim()}`)
  return `${head}\n${lines.join('\n')}\n\nMessage:\n${v.message?.trim() ?? ''}`
}

/**
 * Enquiry form (partner + general). Validates, then POSTs to company.formEndpoint when configured
 * (NEXT_PUBLIC_FORM_ENDPOINT). With no endpoint it never pretends to have sent anything: it hands the
 * visitor a ready-made WhatsApp / email message instead.
 */
export function EnquiryForm({ mode }: { mode: Mode }) {
  const [values, setValues] = useState<Values>({})
  const [errors, setErrors] = useState<Values>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const sending = status === 'sending'

  const fields: { k: string; type?: string; select?: boolean; area?: boolean; span?: boolean; auto?: string; mode?: 'tel' | 'email' }[] =
    mode === 'partner'
      ? [{ k: 'name', auto: 'name' }, { k: 'company', auto: 'organization' }, { k: 'email', type: 'email', auto: 'email', mode: 'email' }, { k: 'phone', type: 'tel', auto: 'tel', mode: 'tel' }, { k: 'city', auto: 'address-level2' }, { k: 'businessType', select: true }, { k: 'message', area: true, span: true }]
      : [{ k: 'name', auto: 'name' }, { k: 'email', type: 'email', auto: 'email', mode: 'email' }, { k: 'phone', type: 'tel', auto: 'tel', mode: 'tel' }, { k: 'message', area: true, span: true }]

  const set = (k: string, val: string) => {
    setValues((s) => ({ ...s, [k]: val }))
    if (errors[k]) setErrors((s) => { const n = { ...s }; delete n[k]; return n })
    if (status === 'error') setStatus('idle')
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault()
    if (sending) return
    const form = ev.currentTarget as HTMLFormElement
    if ((form.elements.namedItem('website') as HTMLInputElement | null)?.value) return // honeypot
    const e = validate(mode, values)
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) { requestAnimationFrame(() => (document.getElementById(`${mode}-${first}`) as HTMLElement | null)?.focus()); return }
    if (!company.formEndpoint) { setStatus('manual'); return }
    setStatus('sending')
    try {
      const res = await fetch(company.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ formType: mode, ...values }) })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent'); setValues({})
    } catch { setStatus('error') }
  }

  const waHref = company.whatsapp ? `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(summary(mode, values))}` : null
  const mailHref = company.email ? `mailto:${company.email}?subject=${encodeURIComponent(mode === 'partner' ? 'Partnership enquiry' : 'Business enquiry')}&body=${encodeURIComponent(summary(mode, values))}` : null

  if (status === 'sent') {
    return (
      <div role="status" aria-live="polite" className="rounded-2xl border border-mist bg-ice p-8 text-center sm:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-royal to-cyan text-white"><CheckCircle2 className="h-9 w-9" aria-hidden="true" /></span>
        <h3 className="mt-5 font-display text-3xl text-navy">Thank you</h3>
        <p className="mx-auto mt-2 max-w-md text-lg text-slate">Your enquiry has been submitted. Our team will review it and get in touch.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-ghost mt-7">Send another enquiry</button>
      </div>
    )
  }

  if (status === 'manual') {
    return (
      <div role="status" aria-live="polite" className="rounded-2xl border border-mist bg-ice p-8 sm:p-10">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-royal to-cyan text-white"><CheckCircle2 className="h-8 w-8" aria-hidden="true" /></span>
        <h3 className="mt-5 font-display text-3xl text-navy">Your enquiry is ready</h3>
        <p className="mt-2 text-lg leading-relaxed text-slate">Your details have been checked. Please send them to our team with one tap. <strong className="text-navy">Nothing has been sent yet.</strong></p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {waHref && <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn !bg-[#25d366] !text-white hover:!bg-[#1fb458]"><MessageCircle aria-hidden="true" />Send on WhatsApp</a>}
          {mailHref && <a href={mailHref} className="btn btn-primary"><Mail aria-hidden="true" />Send by Email</a>}
        </div>
        <button type="button" onClick={() => setStatus('idle')} className="link-arrow mt-6"><RotateCcw className="h-4 w-4" aria-hidden="true" />Edit my details</button>
      </div>
    )
  }

  const errorList = Object.entries(errors)

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-busy={sending} aria-label={mode === 'partner' ? 'Partnership enquiry' : 'General enquiry'}>
      {errorList.length > 0 && (
        <div role="alert" className="mb-6 flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-[15px] text-destructive">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div><p className="font-semibold">Please check {errorList.length === 1 ? 'one field' : `${errorList.length} fields`} below.</p></div>
        </div>
      )}
      <fieldset disabled={sending} className="grid min-w-0 gap-5 border-0 p-0 sm:grid-cols-2">
        {/* honeypot: hidden from people, filled by bots */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true"><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {fields.map((f) => {
          const id = `${mode}-${f.k}`
          const err = errors[f.k]
          const common = { id, name: f.k, value: values[f.k] ?? '', onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement & HTMLTextAreaElement>) => set(f.k, e.target.value), 'aria-invalid': !!err, 'aria-required': required[mode].includes(f.k), 'aria-describedby': err ? `${id}-err` : undefined, autoComplete: f.auto }
const ph = placeholders[mode][f.k]
          return (
            <label key={f.k} htmlFor={id} data-invalid={!!err} className={`field ${f.span ? 'sm:col-span-2' : ''}`}>
              <span>{labels[f.k]}{required[mode].includes(f.k) ? <span aria-hidden="true" className="text-royal"> *</span> : <span className="ml-1 text-[13px] font-medium text-slate">(optional)</span>}</span>
              {f.select ? (
                <select {...common}><option value="">Select your business type</option>{businessTypes.map((b) => <option key={b}>{b}</option>)}</select>
              ) : f.area ? (
                <textarea {...common} placeholder={ph} rows={mode === 'partner' ? 5 : 4} maxLength={2000} />
              ) : (
                <input {...common} placeholder={ph} type={f.type ?? 'text'} inputMode={f.mode} />
              )}
              {err && <span id={`${id}-err`} className="err" role="alert"><AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />{err}</span>}
            </label>
          )
        })}
        <div className="sm:col-span-2">
          <button type="submit" disabled={sending} className="btn btn-primary w-full sm:w-auto sm:min-w-[240px]">
            {sending ? <><Loader2 className="animate-spin" aria-hidden="true" />Sending…</> : <>{mode === 'partner' ? 'Submit Partnership Enquiry' : 'Send Enquiry'}<ArrowRight aria-hidden="true" /></>}
          </button>
          {status === 'error' && (
            <div role="alert" className="mt-5 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-[15px] text-destructive">
              <p className="flex gap-2 font-semibold"><AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />We couldn’t send your enquiry. Your details are still here, so please try again.</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 pl-7">
                {waHref && <a href={waHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Send on WhatsApp</a>}
                {mailHref && <a href={mailHref} className="font-semibold underline">Send by email</a>}
              </div>
            </div>
          )}
          <p className="mt-4 text-sm leading-relaxed text-slate">We use your details only to respond to your enquiry.</p>
        </div>
      </fieldset>
    </form>
  )
}

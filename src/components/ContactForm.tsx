import { useState } from 'react'
import type { FormEvent } from 'react'
import { m } from 'framer-motion'
import { contactEmail } from '../data/portfolio'

const emptyForm = { name: '', email: '', message: '' }

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm)

  const handleChange = (field: keyof typeof emptyForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = `Portfolio message from ${form.name || 'visitor'}`
    const body = [
      `Name: ${form.name || '-'}`,
      `Email: ${form.email || '-'}`,
      '',
      form.message || 'Hi Reihan, I want to talk about a project.',
    ].join('\n')
    const query = new URLSearchParams({ view: 'cm', fs: '1', to: contactEmail, su: subject, body })
    window.open(`https://mail.google.com/mail/?${query}`, '_blank', 'noopener,noreferrer')
    setForm(emptyForm)
  }

  return (
    <m.form className="rounded-lg border border-white/10 bg-zinc-950/75 p-5 text-left shadow-2xl shadow-black/25 backdrop-blur-md" onSubmit={handleSubmit} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Name</span>
          <input className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-black/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-teal-300/70" name="name" type="text" required value={form.name} onChange={(event) => handleChange('name', event.target.value)} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Email</span>
          <input className="mt-2 h-12 w-full rounded-lg border border-white/10 bg-black/45 px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-teal-300/70" name="email" type="email" required value={form.email} onChange={(event) => handleChange('email', event.target.value)} placeholder="you@email.com" />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Message</span>
        <textarea className="mt-2 min-h-36 w-full resize-none rounded-lg border border-white/10 bg-black/45 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-400 focus:border-teal-300/70" name="message" required value={form.message} onChange={(event) => handleChange('message', event.target.value)} placeholder="Tell me about your project..." />
      </label>
      <m.button className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-teal-300/60 bg-teal-300 px-6 [font-family:var(--font-display)] text-2xl text-black shadow-2xl shadow-teal-300/20 sm:w-auto" type="submit" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Send Message</m.button>
      <p className="mt-4 text-xs leading-5 text-slate-500">This opens Gmail with your message ready to send.</p>
    </m.form>
  )
}

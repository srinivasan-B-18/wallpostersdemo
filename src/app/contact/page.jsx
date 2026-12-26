
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiMessageCircle,
  FiMapPin,
  FiInstagram,
  FiSend,
  FiClock,
} from 'react-icons/fi'

const WHATSAPP_NUMBER = '91XXXXXXXXXX'

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    subject: 'Poster Enquiry',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const message = `Hello Poster Universe!

Name: ${form.name}
Phone: ${form.phone}
Subject: ${form.subject}

Message: ${form.message}`

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  return (
    <main className="overflow-hidden bg-background text-green">
      <section className="px-5 pb-16 pt-28 sm:px-10 lg:px-20 lg:pb-24 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-10 bg-red" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-red">
              Get In Touch
            </span>
          </motion.div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-bebas text-[clamp(5rem,12vw,11rem)] leading-[0.8]"
            >
              LET'S
              <br />
              START A
              <br />
              <span className="text-red">CONVERSATION.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="max-w-md pb-2 text-lg leading-8 text-green/70"
            >
              Looking for your favourite poster? Have a question about an
              order? We'd love to hear from you. Let's make your walls
              unforgettable.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-10 lg:px-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between bg-green p-8 text-cream sm:p-10 lg:p-12"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-cream/55">
                Contact Information
              </span>
              <h2 className="mt-8 font-bebas text-6xl leading-[0.9] sm:text-7xl">
                WE'RE JUST
                <br />
                A MESSAGE
                <br />
                AWAY.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-cream/65">
                Have a poster in mind? Reach out to us and we'll help you find
                the right one.
              </p>
            </div>

            <div className="mt-14 space-y-7">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-cream/25 transition-colors group-hover:bg-cream group-hover:text-green">
                  <FiMessageCircle size={20} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-widest text-cream/50">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-sm font-semibold">
                    Chat With Us
                  </span>
                </span>
                <FiArrowUpRight className="ml-auto" size={20} />
              </a>

              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-cream/25">
                  <FiMapPin size={20} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-widest text-cream/50">
                    Our Location
                  </span>
                  <span className="mt-1 block text-sm font-semibold">
                    Chennai, Tamil Nadu, India
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-cream/25">
                  <FiClock size={20} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-widest text-cream/50">
                    Ordering
                  </span>
                  <span className="mt-1 block text-sm font-semibold">
                    Message Us Anytime
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-14 border-t border-cream/20 pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                Follow Our Universe
              </p>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-3 text-sm font-semibold transition-colors hover:text-white"
              >
                <FiInstagram size={19} />
                Instagram
                <FiArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 sm:p-10 lg:p-12"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-red">
              Send Us A Message
            </span>
            <h2 className="mt-5 font-bebas text-5xl sm:text-6xl">
              HOW CAN WE HELP?
            </h2>

            <form onSubmit={handleSubmit} className="mt-10 space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label className="mb-3 block text-xs font-bold uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full border-b border-green/20 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-green/35 focus:border-red"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs font-bold uppercase tracking-widest">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your number"
                    required
                    className="w-full border-b border-green/20 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-green/35 focus:border-red"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-xs font-bold uppercase tracking-widest">
                  Subject
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full border-b border-green/20 bg-transparent py-3 text-sm outline-none focus:border-red"
                >
                  <option>Poster Enquiry</option>
                  <option>Order Related</option>
                  <option>Bulk Order</option>
                  <option>Custom Request</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-3 block text-xs font-bold uppercase tracking-widest">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what you're looking for..."
                  rows={5}
                  required
                  className="w-full resize-none border-b border-green/20 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-green/35 focus:border-red"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between bg-red px-7 py-5 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-green"
              >
                Send Via WhatsApp
                <FiSend
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs text-green/45">
                Your message will open directly in WhatsApp. No account or
                form submission is stored on this website.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="bg-cream px-5 py-16 text-center sm:px-10 lg:px-20 lg:py-20">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-red">
          Poster Universe
        </span>
        <h2 className="mt-5 font-bebas text-6xl leading-none sm:text-8xl">
          LET YOUR WALLS
          <br />
          <span className="text-red">TELL YOUR STORY.</span>
        </h2>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center gap-3 border-b border-green pb-2 text-sm font-bold uppercase tracking-widest transition-all hover:gap-5"
        >
          Explore Posters
          <FiArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  )
}

export default ContactPage


'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiHeart,
  FiStar,
  FiTruck,
  FiMessageCircle,
} from 'react-icons/fi'

const highlights = [
  {
    number: '01',
    title: 'Art For Every Passion',
    description:
      'From iconic movie moments to anime legends, sports heroes and dream machines, find artwork that reflects what you love.',
    icon: FiHeart,
  },
  {
    number: '02',
    title: 'Made To Stand Out',
    description:
      'Give your walls a personality with carefully selected designs that turn ordinary spaces into something special.',
    icon: FiStar,
  },
  {
    number: '03',
    title: 'Easy WhatsApp Ordering',
    description:
      'Browse your favourite posters, message us on WhatsApp and place your order with a simple conversation.',
    icon: FiMessageCircle,
  },
]

const categories = [
  'MOVIES',
  'ANIME',
  'SERIES',
  'WWE',
  'CARS',
  'BIKES',
]

const AboutPage = () => {
  return (
    <main className="overflow-hidden bg-background text-green">
      <section className="relative px-5 pb-20 pt-28 sm:px-10 lg:px-20 lg:pb-28 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-12 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-red" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-red">
              The Story Behind The Walls
            </span>
          </motion.div>

          <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-bebas text-[clamp(4.5rem,11vw,10rem)] leading-[0.82] tracking-tight">
                WE BELIEVE
                <br />
                WALLS SHOULD
                <br />
                <span className="text-red">SPEAK.</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-md pb-2 lg:justify-self-end"
            >
              <p className="text-lg leading-8 text-green/75">
                Your favourite movie scene. The anime character you admire.
                The machine you dream of owning. Some things deserve more than
                a place in your memory. They deserve a place on your wall.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-flex items-center gap-3 border-b border-red pb-2 text-sm font-bold uppercase tracking-widest text-red transition-all hover:gap-5"
              >
                Explore Our Collection
                <FiArrowUpRight size={18} />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative mt-16 overflow-hidden bg-green p-5 sm:p-8 lg:mt-24 lg:p-12"
          >
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div className="relative z-10">
                <span className="text-xs uppercase tracking-[0.3em] text-cream/60">
                  More Than Decoration
                </span>
                <h2 className="mt-5 font-bebas text-6xl leading-[0.9] text-cream sm:text-7xl lg:text-8xl">
                  YOUR SPACE.
                  <br />
                  YOUR STORY.
                  <br />
                  YOUR UNIVERSE.
                </h2>
              </div>

              <div className="relative flex min-h-64 items-center justify-center">
                <div className="absolute h-56 w-56 rounded-full bg-cream/10 sm:h-72 sm:w-72" />
                <div className="relative rotate-[-8deg] border-[8px] border-white bg-white p-2 shadow-2xl">
                  <div className="flex h-52 w-36 items-center justify-center bg-red px-3 text-center font-bebas text-4xl leading-none text-cream sm:h-64 sm:w-44 sm:text-5xl">
                    MAKE
                    <br />
                    YOUR
                    <br />
                    WALLS
                    <br />
                    ICONIC.
                  </div>
                </div>
                <div className="absolute bottom-2 right-4 rotate-[9deg] border-[7px] border-white bg-white p-2 shadow-xl sm:bottom-0 sm:right-12">
                  <div className="flex h-36 w-28 items-center justify-center bg-cream px-2 text-center font-bebas text-3xl leading-none text-green sm:h-44 sm:w-32 sm:text-4xl">
                    LIVE
                    <br />
                    YOUR
                    <br />
                    PASSION.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-red">
              01 / Our Story
            </span>
            <h2 className="mt-5 font-bebas text-6xl leading-[0.9] sm:text-7xl lg:text-8xl">
              NOT JUST
              <br />
              A POSTER.
              <br />
              <span className="text-red">A FEELING.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-center gap-6">
            <p className="text-xl leading-9 text-green sm:text-2xl">
              Poster Universe was created for people who love expressing
              themselves through the things they are passionate about.
            </p>
            <p className="leading-8 text-green/65">
              We bring together posters inspired by movies, television
              series, anime, WWE, cars and bikes. Whether you are styling your
              bedroom, upgrading your workspace or creating your own
              collection, we want to help you find something that feels like
              you.
            </p>
            <p className="leading-8 text-green/65">
              Based in Chennai, we make discovering and ordering your
              favourite wall art simple. Explore our collection and connect
              with us directly on WhatsApp to place your order across Tamil
              Nadu.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-red">
                02 / What We Stand For
              </span>
              <h2 className="mt-5 font-bebas text-6xl leading-none sm:text-7xl lg:text-8xl">
                THE UNIVERSE
                <br />
                <span className="text-red">DIFFERENCE.</span>
              </h2>
            </div>
            <p className="max-w-sm leading-7 text-green/65">
              We are here to make your personal space feel a little more like
              you.
            </p>
          </div>

          <div className="grid gap-px bg-green/15 md:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="bg-background p-8 sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bebas text-3xl text-red">
                      {item.number}
                    </span>
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-16 font-bebas text-4xl leading-none">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-sm leading-7 text-green/65">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-green px-5 py-20 text-cream sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-cream/55">
                03 / Find Your Favourite
              </span>
              <h2 className="mt-6 font-bebas text-7xl leading-[0.85] sm:text-8xl lg:text-9xl">
                WHAT'S
                <br />
                YOUR
                <br />
                <span className="text-cream/45">UNIVERSE?</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              {categories.map((category) => (
                <span
                  key={category}
                  className="border border-cream/30 px-5 py-3 font-bebas text-2xl tracking-wider transition-colors hover:bg-cream hover:text-green"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden bg-cream px-6 py-16 text-center sm:px-12 lg:py-24">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-red">
              Your Walls Are Waiting
            </span>
            <h2 className="mx-auto mt-6 max-w-4xl font-bebas text-6xl leading-[0.9] sm:text-7xl lg:text-9xl">
              MAKE ROOM
              <br />
              FOR YOUR
              <span className="text-red"> PASSION.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg leading-7 text-green/70">
              Discover posters that match your personality. Find your
              favourites and order directly through WhatsApp.
            </p>
            <Link
              href="/shop"
              className="mt-9 inline-flex items-center gap-4 bg-red px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-green"
            >
              Explore Posters
              <FiArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutPage


'use client'

import { img } from '@/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiMove } from 'react-icons/fi'

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto grid min-h-[680px] max-w-[1600px] items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-20 lg:py-20">

        <div className="relative z-10 flex flex-col items-start">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="h-[2px] w-10 bg-red" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-green">
              Your walls. Your universe.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-bebas text-[76px] leading-[0.85] tracking-tight text-green sm:text-[100px] lg:text-[120px]"
          >
            DON'T JUST
            <br />
            DECORATE.
            <br />
            <span className="text-red">DOMINATE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 max-w-md text-base leading-8 text-green/70 sm:text-lg"
          >
            From legendary cinema to iconic anime and sporting
            legends. Bring your favourite worlds to life, one
            poster at a time.
          </motion.p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="group flex items-center gap-5 bg-red px-7 py-4 font-bebas text-lg tracking-widest text-white transition-all duration-300 hover:bg-green"
            >
              EXPLORE POSTERS
              <FiArrowUpRight className="text-xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/collections"
              className="flex items-center gap-2 border-b border-green px-2 py-4 font-bebas text-lg tracking-widest text-green transition-colors hover:border-red hover:text-red"
            >
              VIEW COLLECTIONS
            </Link>
          </div>

          <div className="mt-16 flex w-full max-w-md items-center justify-between border-t border-green/20 pt-6">
            <div>
              <p className="font-bebas text-3xl text-red">MOVIES</p>
              <p className="text-[10px] uppercase tracking-widest text-green/60">Iconic moments</p>
            </div>
            <div>
              <p className="font-bebas text-3xl text-red">ANIME</p>
              <p className="text-[10px] uppercase tracking-widest text-green/60">Epic characters</p>
            </div>
            <div>
              <p className="font-bebas text-3xl text-red">SPORTS</p>
              <p className="text-[10px] uppercase tracking-widest text-green/60">Living legends</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto h-[500px] w-full max-w-[570px] sm:h-[620px]">

          <div className="absolute left-1/2 top-1/2 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream sm:h-[490px] sm:w-[490px]" />

          <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red/20 sm:h-[440px] sm:w-[440px]" />

          <motion.div
            initial={{ opacity: 0, x: -60, rotate: -15 }}
            animate={{ opacity: 1, x: 0, rotate: -9 }}
            transition={{ duration: 0.9 }}
            className="absolute left-[5%] top-[12%] z-10"
          >
            <div className="bg-white p-2 pb-8 shadow-2xl sm:p-3 sm:pb-10">
              <Image
                src={img.cr_p_2}
                alt="Featured movie poster"
                width={300}
                height={430}
                priority
                className="h-[330px] w-[220px] object-cover object-top sm:h-[440px] sm:w-[285px]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotate: 15 }}
            animate={{ opacity: 1, x: 0, rotate: 9 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="absolute right-[2%] top-[19%] z-20"
          >
            <div className="bg-white p-2 pb-8 shadow-2xl sm:p-3 sm:pb-10">
              <Image
                src={img.fb_p_4}
                alt="Featured poster artwork"
                width={300}
                height={430}
                className="h-[330px] w-[220px] object-cover object-top sm:h-[440px] sm:w-[285px]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-[8%] left-[2%] z-30 flex items-center gap-3 bg-green px-5 py-4 text-cream shadow-xl"
          >
            <FiMove className="text-xl" />
            <div>
              <p className="font-bebas text-lg tracking-widest">MAKE IT YOURS</p>
              <p className="text-[9px] uppercase tracking-widest text-cream/70">Art for your space</p>
            </div>
          </motion.div>

          <div className="absolute right-[3%] top-[5%] z-30 rotate-6 bg-red px-5 py-3 text-cream shadow-lg">
            <p className="font-bebas text-xl tracking-widest">LIVE YOUR FANDOM.</p>
          </div>

        </div>
      </div>

      <div className="flex items-center justify-center gap-4 bg-green px-6 py-4 text-cream">
        <span className="h-1.5 w-1.5 rounded-full bg-cream" />
        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.25em] sm:text-xs">
          Premium Poster Collection · Order Across Tamil Nadu
        </p>
        <span className="h-1.5 w-1.5 rounded-full bg-cream" />
      </div>
    </section>
  )
}

export default Banner


import Link from 'next/link'
import { FiArrowLeft, FiArrowUpRight, FiFilm } from 'react-icons/fi'

const NotFound = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f1e9] px-5 py-24 text-[#24221f]">
      <div className="pointer-events-none absolute -right-20 top-20 rotate-12 select-none text-[180px] font-black leading-none text-[#24221f]/[0.025] sm:text-[300px]">
        404
      </div>

      <div className="pointer-events-none absolute -bottom-20 -left-20 -rotate-12 select-none text-[180px] font-black leading-none text-[#9b3c36]/[0.04] sm:text-[300px]">
        WW
      </div>

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-[#24221f]/15">
          <FiFilm size={22} />
        </div>

        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#9b3c36]">
          Wall Woosters · Lost in the frame
        </p> 

        <h1 className="text-[100px] font-bold leading-[0.85] tracking-[-0.09em] sm:text-[150px]">
          404<span className="text-[#9b3c36]">.</span>
        </h1>

        <div className="mx-auto my-8 h-px w-16 bg-[#9b3c36]" />

        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          This poster is missing.
        </h2>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#777168]">
          Looks like this page has gone off the wall. The link might be broken,
          or the page may have moved somewhere else.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="flex items-center justify-center gap-3 bg-[#24221f] px-7 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#9b3c36]"
          >
            <FiArrowLeft size={15} />
            Back to Home
          </Link>

          <Link
            href="/shop"
            className="flex items-center justify-center gap-3 border border-[#24221f]/20 px-7 py-4 text-xs font-semibold uppercase tracking-wider transition hover:border-[#9b3c36] hover:text-[#9b3c36]"
          >
            Explore Posters
            <FiArrowUpRight size={15} />
          </Link>
        </div>

        <p className="mt-16 text-[9px] font-medium uppercase tracking-[0.3em] text-[#777168]/70">
          Your passion. Your walls. Your universe.
        </p>
      </div>
    </main>
  )
}

export default NotFound

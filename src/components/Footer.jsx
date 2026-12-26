
import Link from 'next/link'
import {
  FiArrowUpRight,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi'

const Footer = () => {
  const shopLinks = [
    { name: 'All Posters', href: '/shop' },
    { name: 'Movies', href: '/collections/movies' },
    { name: 'Anime', href: '/collections/anime' },
    { name: 'Sports', href: '/collections/sports' },
    { name: 'Cars & Bikes', href: '/collections/vehicles' },
  ]

  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Collections', href: '/collections' },
    { name: 'Contact', href: '/contact' },
    { name: 'Shopping Bag', href: '/cart' },
  ]

  return (
    <footer className="bg-green text-cream">

      <div className="mx-auto max-w-[1600px] px-6 pt-16 md:px-12 lg:px-20 lg:pt-24">

        <div className="grid gap-14 border-b border-cream/20 pb-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20">

          <div className="flex flex-col items-start">

            <span className="mb-6 border border-cream/30 px-3 py-2 text-[10px] font-semibold uppercase tracking-[3px] text-cream/70">
              Art that defines you
            </span>

            <h2 className="font-bebas text-6xl leading-[0.9] tracking-wide sm:text-8xl">
              YOUR WALLS.
              <br />
              YOUR <span className="text-[#F5DABF]/60">UNIVERSE.</span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-7 text-cream/65">
              From iconic movie moments to legendary anime characters
              and sporting heroes. Discover posters that bring your
              personality to life.
            </p>

            <Link
              href="/shop"
              className="group mt-8 flex items-center gap-5 bg-red px-7 py-4 font-bebas text-lg tracking-widest text-white transition-all duration-300 hover:bg-cream hover:text-green"
            >
              EXPLORE COLLECTION
              <FiArrowUpRight className="text-xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2">

            <div>
              <h3 className="mb-7 font-bebas text-2xl tracking-wider">
                EXPLORE
              </h3>

              <ul className="flex flex-col gap-4">
                {shopLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/65 transition-colors hover:text-cream"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-7 font-bebas text-2xl tracking-wider">
                COMPANY
              </h3>

              <ul className="flex flex-col gap-4">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/65 transition-colors hover:text-cream"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        <div className="grid gap-10 border-b border-cream/20 py-12 md:grid-cols-2 lg:grid-cols-3">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <FiMapPin className="text-red" size={19} />
              <h3 className="font-bebas text-xl tracking-wider">LOCATION</h3>
            </div>
            <p className="text-sm leading-7 text-cream/60">
              Chennai, Tamil Nadu, India
            </p>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-3">
              <FiMail className="text-red" size={19} />
              <h3 className="font-bebas text-xl tracking-wider">GET IN TOUCH</h3>
            </div>
            <Link
              href="/contact"
              className="text-sm text-cream/60 transition-colors hover:text-cream"
            >
              Contact our team
            </Link>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-3">
              <FiPhone className="text-red" size={19} />
              <h3 className="font-bebas text-xl tracking-wider">ORDER WITH US</h3>
            </div>
            <p className="text-sm leading-7 text-cream/60">
              Order your favourite posters through WhatsApp.
            </p>
          </div>

        </div>

        <div className="flex flex-col items-center justify-between gap-6 py-8 sm:flex-row">

          <Link href="/" className="font-bebas text-3xl tracking-wide">
            POSTER<span className="text-red">.</span>UNIVERSE
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href="/contact"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 transition-all hover:border-red hover:bg-red"
            >
              <FiInstagram size={17} />
            </Link>
          </div>

          <p className="text-center text-[10px] uppercase tracking-widest text-cream/45">
           Poster Universe. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer

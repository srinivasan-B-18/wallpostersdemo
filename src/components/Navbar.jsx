
'use client'

import Link from 'next/link'
import { Suspense, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useAppProvider } from '@/context/AppContext'
import { BiShoppingBag } from 'react-icons/bi'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'

const NavbarContent = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const pathname = usePathname()
  const { cart = [] } = useAppProvider()

  const cartCount = cart.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  )

  const navLinks = [
    { name: 'Shop', href: '/shop/products' },
    { name: 'Collections', href: '/collections' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={`sticky top-0 z-50 bg-background text-green transition-all duration-500 ${
        scrolled ? 'shadow-md shadow-green/10' : ''
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 lg:px-16">
        <div
          className={`flex items-center justify-between border-b border-green/15 transition-all duration-500 ${
            scrolled ? 'h-[68px]' : 'h-[88px]'
          }`}
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex flex-col leading-none"
          >
            <h1 className="font-bebas text-[34px] tracking-wide text-green md:text-[40px]">
              POSTER<span className="text-red">.</span>UNIVERSE
            </h1>

            <span className="mt-1 text-[8px] font-semibold uppercase tracking-[4px] text-green/55">
              Art that defines you
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/shop/products' &&
                  pathname.startsWith(`${link.href}/`)) ||
                (link.href === '/shop/products' &&
                  pathname.startsWith('/shop'))

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group relative py-2 text-[11px] font-bold uppercase tracking-[1.5px] transition-colors duration-300 hover:text-red ${
                    isActive ? 'text-red' : 'text-green/75'
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-red transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/cart"
              className="group flex items-center gap-3 bg-red px-5 py-3 text-cream transition-all duration-300 hover:bg-green"
            >
              <BiShoppingBag size={19} />

              <span className="hidden text-[10px] font-bold uppercase tracking-[1.5px] sm:block">
                Your Bag
              </span>

              <span className="border-l border-white/30 pl-3 text-[10px]">
                {String(cartCount).padStart(2, '0')}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-11 w-11 items-center justify-center border border-green/20 text-green transition-colors hover:bg-green hover:text-cream lg:hidden"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            </button>
          </div>
        </div>

        <div
          className={`grid transition-all duration-500 ease-in-out lg:hidden ${
            menuOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <nav className="overflow-hidden">
            <div className="border-b border-green/15 py-4">
              {navLinks.map((link, index) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/shop/products' &&
                    pathname.startsWith(`${link.href}/`)) ||
                  (link.href === '/shop/products' &&
                    pathname.startsWith('/shop'))

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between border-b border-green/10 py-4 transition-colors hover:text-red ${
                      isActive ? 'text-red' : 'text-green'
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-bebas text-sm text-red/60">
                        0{index + 1}
                      </span>

                      <span className="text-sm font-bold uppercase tracking-widest">
                        {link.name}
                      </span>
                    </span>

                    <FiArrowUpRight size={18} />
                  </Link>
                )
              })}

              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex items-center justify-center gap-3 bg-green py-4 text-sm font-bold uppercase tracking-widest text-cream"
              >
                <BiShoppingBag size={19} />
                Shopping Bag
                <span className="text-cream/60">
                  {String(cartCount).padStart(2, '0')}
                </span>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

const Navbar = () => {
  return (
    <Suspense fallback={<div className="h-[88px] bg-background" />}>
      <NavbarContent />
    </Suspense>
  )
}

export default Navbar

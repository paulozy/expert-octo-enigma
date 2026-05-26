'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Sobre', href: '#about' },
    { label: 'Serviços', href: '#services' },
    // { label: 'Contato', href: '#contact' },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-dark-950/80 border-b border-white/10"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
              className="relative w-8 h-8 rounded-lg overflow-hidden ring-1 ring-white/10"
            >
              <Image
                src="/asanoturna.jpg"
                alt="luucck"
                fill
                sizes="32px"
                className="object-cover"
                priority
              />
            </motion.div>
            <span className="font-display text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 group-hover:from-pink-400 group-hover:to-blue-400 transition-all">
              luucck
            </span>
          </Link>

          {/* Desktop Menu */}
          <a href="#contact" className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ color: '#fff' }}
                className="text-white/60 hover:text-white font-medium text-sm transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-blue-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-pink-500/50 transition-shadow"
            >
              Contato
            </motion.button>
          </a>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 space-y-2 pb-4"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-blue-500 text-white font-semibold mt-4">
              Contato
            </a>
          </motion.div>
        )}
      </nav>
    </motion.header>
  )
}

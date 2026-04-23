'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import CircleAccent from '@/components/ui/CircleAccent'
import GoldButton from '@/components/ui/GoldButton'

const stats = [
  { value: '50+', label: 'Events Styled' },
  { value: '5★', label: 'Rated Experiences' },
  { value: '100%', label: 'Bespoke Every Time' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-black-soft overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: logo composition */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative flex items-center justify-center"
          >
            {/* Decorative circles */}
            <CircleAccent
              size={420}
              opacity={0.08}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            <CircleAccent
              size={300}
              opacity={0.12}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            <CircleAccent
              size={180}
              opacity={0.18}
              strokeWidth={1.5}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />

            {/* Logo */}
            <div className="relative z-10">
              <Image
                src="/brand/logo.png"
                alt="Pic Me Events"
                width={280}
                height={280}
                className="w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72"
              />
            </div>

            {/* Subtle gold glow behind logo */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle 200px at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)',
              }}
            />
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          >
            <SectionHeading
              eyebrow="About Us"
              title="Crafted for the Unforgettable"
              align="left"
              className="mb-8"
            />

            <p className="font-body text-text-secondary leading-relaxed mb-5">
              Pic Me Events was born from a simple belief: every celebration deserves to be extraordinary. We are a luxury event styling studio specialising in bespoke installations, immersive experiences, and setups that are designed to be remembered long after the last guest leaves.
            </p>
            <p className="font-body text-text-secondary leading-relaxed mb-8">
              From our signature Vogue cover frames to 360 video booths, mirror photo setups, and full venue transformations. Every element we create is considered, intentional, and entirely unique to you.
            </p>

            {/* Pull quote */}
            <div className="border-l-2 border-gold pl-5 mb-10">
              <p className="font-display italic text-xl text-gold-pale leading-relaxed">
                &ldquo;We don&apos;t just style events. We create moments people photograph, share, and talk about for years.&rdquo;
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl md:text-4xl text-gold leading-none mb-1">
                    {stat.value}
                  </p>
                  <p className="font-body text-xs text-text-muted tracking-wider uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <GoldButton href="#contact" size="md">
              Work With Us
            </GoldButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

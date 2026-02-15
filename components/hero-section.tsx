'use client'

import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Image
        src="/student-medic.jpg"
        alt="Student Medic"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          St. Joe Medic App
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto">
          Comprehensive healthcare services for St. Joseph's students. Your health and wellness is our priority.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button className="px-8 py-6 text-lg bg-primary text-white hover:bg-primary/90 font-bold">
            Book Appointment
          </Button>
          <Link href="/emergency">
            <Button className="px-8 py-6 text-lg bg-red-600 text-white border-red-600 hover:bg-black hover:text-white font-bold transition-all">
              Emergency Hotline
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

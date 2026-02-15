'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const reasons = [
  'General Check-up',
  'Cold/Flu',
  'Allergies',
  'Injury/Accident',
  'Medication Review',
  'Vaccination',
  'Other',
]

export function AppointmentBookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    class: '',
    date: '',
    time: '',
    reason: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Construct WhatsApp message
    const message = `Hello St. Joe Medic App, I would like to book an appointment:
Name: ${formData.name}
Email: ${formData.email}
Class/Grade: ${formData.class}
Reason: ${formData.reason}
Date: ${formData.date}
Time: ${formData.time}`

    const encodedMessage = encodeURIComponent(message)
    const whatsappNumber = '2349062000101' // Format: CountryCodeNumber without + or -
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank')

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', class: '', date: '', time: '', reason: '' })
    }, 3000)
  }

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-primary mb-4">Book an Appointment</h2>
          <p className="text-xl text-foreground/70">Schedule your visit to the infirmary</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <p className="text-foreground/70">Same-day appointments available</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-secondary/5 to-secondary/10">
              <div className="text-4xl font-bold text-secondary mb-2">24/7</div>
              <p className="text-foreground/70">Emergency support available</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-accent/5 to-accent/10">
              <div className="text-4xl font-bold text-accent mb-2">Walk-in</div>
              <p className="text-foreground/70">No appointment needed</p>
            </Card>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 bg-gradient-to-br from-gray-50 to-white p-8 rounded-lg border border-border">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✓</div>
                <h3 className="text-2xl font-bold text-primary mb-2">Appointment Request Sent!</h3>
                <p className="text-foreground/70">We will contact you soon to confirm your appointment.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="px-4 py-3 rounded-lg bg-white border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="px-4 py-3 rounded-lg bg-white border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Class/Grade"
                    className="px-4 py-3 rounded-lg bg-white border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.class}
                    onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                    required
                  />
                  <select
                    className="px-4 py-3 rounded-lg bg-white border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    required
                  >
                    <option value="">Select Reason for Visit</option>
                    {reasons.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="date"
                    className="px-4 py-3 rounded-lg bg-white border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                  <input
                    type="time"
                    className="px-4 py-3 rounded-lg bg-white border border-input focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                  />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white py-3 text-lg font-semibold">
                  Request Appointment
                </Button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

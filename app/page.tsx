import { HeroSection } from '@/components/hero-section'
import { AdmittedPatientsSection } from '@/components/admitted-patients-section'
import { DrugInventorySection } from '@/components/drug-inventory-section'
import { EmergencyContactsSection } from '@/components/emergency-contacts-section'
import { HealthTipsSection } from '@/components/health-tips-section'
import { AppointmentBookingSection } from '@/components/appointment-booking-section'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <AdmittedPatientsSection />
      <DrugInventorySection />
      <EmergencyContactsSection />
      <HealthTipsSection />
      <AppointmentBookingSection />
      <Footer />
    </main>
  )
}

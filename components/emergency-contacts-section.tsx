import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Phone } from 'lucide-react'

const contacts = [
  { id: 1, name: 'School Infirmary', number: '+234-906-2000-101', icon: '🏥' },
  { id: 2, name: 'Emergency Services', number: '112', icon: '🚨' },
  { id: 3, name: 'Poison Control', number: '+234-906-2000-202', icon: '☠️' },
  { id: 4, name: 'Mental Health Support', number: '+234-906-2000-303', icon: '🧠' },
  { id: 5, name: 'Ambulance Service', number: '+234-906-2000-404', icon: '🚑' },
  { id: 6, name: 'Hospital Referral', number: '+234-906-2000-505', icon: '🏨' },
]

export function EmergencyContactsSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-primary mb-4">Emergency Contacts</h2>
          <p className="text-xl text-foreground/70">Quick access to critical health services</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.map((contact) => (
            <Card key={contact.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{contact.icon}</div>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3">{contact.name}</h3>
              
              <div className="mb-4">
                <p className="text-lg font-mono font-semibold text-primary mb-4">{contact.number}</p>
              </div>
              
              <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

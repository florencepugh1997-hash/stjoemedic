import { Card } from '@/components/ui/card'

const patients = [
  {
    id: 1,
    name: 'Chisom Okafor',
    room: 'Room 101',
    condition: 'Flu & Cold',
    status: 'Stable',
    admissionDate: '2024-02-10',
  },
  {
    id: 2,
    name: 'Oluwadurotimi Adeyemi',
    room: 'Room 102',
    condition: 'Mild Gastroenteritis',
    status: 'Improving',
    admissionDate: '2024-02-08',
  },
  {
    id: 3,
    name: 'Amara Ejiofor',
    room: 'Room 103',
    condition: 'Malaria with Fever',
    status: 'Under Treatment',
    admissionDate: '2024-02-12',
  },
  {
    id: 4,
    name: 'Tobenna Nwosu',
    room: 'Room 104',
    condition: 'Ankle Sprain',
    status: 'Stable',
    admissionDate: '2024-02-11',
  },
]

export function AdmittedPatientsSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-primary mb-4">Currently Admitted</h2>
          <p className="text-xl text-foreground/70">Real-time updates on students in the infirmary</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {patients.map((patient) => (
            <Card key={patient.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{patient.name}</h3>
                  <p className="text-secondary font-semibold">{patient.room}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  patient.status === 'Stable' ? 'bg-green-100 text-green-800' :
                  patient.status === 'Improving' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {patient.status}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-foreground/70">Condition:</span>
                  <span className="font-semibold text-foreground">{patient.condition}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Admitted:</span>
                  <span className="font-semibold text-foreground">{new Date(patient.admissionDate).toLocaleDateString()}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

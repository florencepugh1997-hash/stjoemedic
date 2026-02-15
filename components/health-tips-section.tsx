import { Card } from '@/components/ui/card'

const tips = [
  {
    id: 1,
    title: 'Stay Hydrated',
    description: 'Drink at least 8 glasses of water daily to maintain optimal health and energy levels throughout the day.',
    icon: '💧',
  },
  {
    id: 2,
    title: 'Get Quality Sleep',
    description: 'Aim for 7-9 hours of sleep nightly. Good sleep boosts immunity and improves academic performance.',
    icon: '😴',
  },
  {
    id: 3,
    title: 'Exercise Regularly',
    description: 'Engage in at least 30 minutes of physical activity daily to strengthen your body and mind.',
    icon: '🏃',
  },
  {
    id: 4,
    title: 'Eat Balanced Meals',
    description: 'Include fruits, vegetables, proteins, and whole grains in your diet for proper nutrition.',
    icon: '🥗',
  },
  {
    id: 5,
    title: 'Practice Mindfulness',
    description: 'Take 10 minutes daily for meditation or deep breathing to reduce stress and anxiety.',
    icon: '🧘',
  },
  {
    id: 6,
    title: 'Maintain Hygiene',
    description: 'Wash hands regularly, maintain personal cleanliness, and prevent disease spread.',
    icon: '🧼',
  },
]

export function HealthTipsSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-primary mb-4">Daily Health Tips</h2>
          <p className="text-xl text-foreground/70">Simple wellness habits for a healthier you</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip) => (
            <Card key={tip.id} className="p-8 hover:shadow-lg transition-shadow text-center">
              <div className="text-5xl mb-4">{tip.icon}</div>
              <h3 className="text-2xl font-bold text-primary mb-3">{tip.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{tip.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

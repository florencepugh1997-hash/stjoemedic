import { Card } from '@/components/ui/card'

const drugs = [
  { id: 1, name: 'Paracetamol', dosage: '500mg', stock: 250, max: 300, category: 'Pain Relief' },
  { id: 2, name: 'Ibuprofen', dosage: '200mg', stock: 180, max: 250, category: 'Anti-inflammatory' },
  { id: 3, name: 'Antihistamine', dosage: '10mg', stock: 120, max: 200, category: 'Allergy' },
  { id: 4, name: 'Cough Syrup', dosage: '100ml', stock: 85, max: 150, category: 'Cough Relief' },
  { id: 5, name: 'Antacid', dosage: '750mg', stock: 200, max: 300, category: 'Digestive' },
  { id: 6, name: 'Antibiotic Cream', dosage: '30g', stock: 45, max: 100, category: 'Topical' },
]

export function DrugInventorySection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-primary mb-4">Pharmacy Inventory</h2>
          <p className="text-xl text-foreground/70">Current medication stock levels and availability</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drugs.map((drug) => {
            const percentage = (drug.stock / drug.max) * 100
            const stockStatus = percentage > 75 ? 'text-green-600' : percentage > 50 ? 'text-blue-600' : 'text-orange-600'
            
            return (
              <Card key={drug.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{drug.name}</h3>
                      <p className="text-sm text-foreground/70">{drug.dosage}</p>
                    </div>
                    <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">
                      {drug.category}
                    </span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-foreground/70">Stock Level</span>
                    <span className={`font-semibold ${stockStatus}`}>{drug.stock}/{drug.max}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        percentage > 75 ? 'bg-green-500' : percentage > 50 ? 'bg-blue-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
                
                <div className="text-sm text-foreground/70">
                  {percentage > 75 && '✓ Well stocked'}
                  {percentage > 50 && percentage <= 75 && '◐ Adequate'}
                  {percentage <= 50 && '⚠ Low stock'}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

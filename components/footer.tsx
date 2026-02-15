import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">St. Joe Medic</h3>
            <p className="text-white/80 mb-4">Providing comprehensive healthcare services to students at St. Joseph's school.</p>
            <p className="text-sm text-white/70">Your health is our priority</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-white/80 hover:text-white transition">Home</Link></li>
              <li><Link href="#" className="text-white/80 hover:text-white transition">Services</Link></li>
              <li><Link href="#" className="text-white/80 hover:text-white transition">Appointments</Link></li>
              <li><Link href="#" className="text-white/80 hover:text-white transition">Health Tips</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-white/80 hover:text-white transition">General Check-up</Link></li>
              <li><Link href="#" className="text-white/80 hover:text-white transition">Emergency Care</Link></li>
              <li><Link href="#" className="text-white/80 hover:text-white transition">Pharmacy</Link></li>
              <li><Link href="#" className="text-white/80 hover:text-white transition">Vaccinations</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-2">
              <div>
                <p className="text-white/80">Phone</p>
                <p className="font-semibold">+234-906-2000-101</p>
              </div>
              <div>
                <p className="text-white/80">Email</p>
                <p className="font-semibold">medic@stjoseph.edu.ng</p>
              </div>
              <div>
                <p className="text-white/80">Hours</p>
                <p className="font-semibold">24/7 Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Legal Links */}
            <div>
              <ul className="flex flex-wrap gap-4 text-sm">
                <li><Link href="#" className="text-white/80 hover:text-white transition">Privacy Policy</Link></li>
                <li><Link href="#" className="text-white/80 hover:text-white transition">Terms of Service</Link></li>
                <li><Link href="#" className="text-white/80 hover:text-white transition">Cookie Policy</Link></li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 md:justify-end">
              <a href="#" className="text-white/80 hover:text-white transition" title="Facebook">
                <span className="sr-only">Facebook</span>f
              </a>
              <a href="#" className="text-white/80 hover:text-white transition" title="Twitter">
                <span className="sr-only">Twitter</span>𝕏
              </a>
              <a href="#" className="text-white/80 hover:text-white transition" title="WhatsApp">
                <span className="sr-only">WhatsApp</span>W
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center border-t border-white/20 pt-8">
            <p className="text-white/70">&copy; 2024 St. Joseph's School Medical Center. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router'
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-charcoal border-t border-white/10 relative">
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display font-black text-2xl text-gold mb-4">Creative3design</h3>
            <p className="font-body text-platinum/60 text-sm leading-relaxed mb-6">
              مكتب استشاري هندسي معتمد متخصص في التصميم المعماري والداخلي والتشطيبات. نحول رؤيتك إلى واقع ملموس.
            </p>
            <a
              href="https://wa.me/2001019053288"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-sm w-full"
            >
              تواصل عبر واتساب
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg text-platinum mb-5">روابط سريعة</h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: 'الرئيسية', href: '/' },
                { label: 'من نحن', href: '/about' },
                { label: 'خدماتنا', href: '/services' },
                { label: 'أعمالنا', href: '/projects' },
                { label: 'اتصل بنا', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="font-body text-sm text-platinum/60 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-lg text-platinum mb-5">خدماتنا</h4>
            <nav className="flex flex-col gap-3">
              {['التصميم المعماري', 'التصميم الداخلي', 'التشطيبات', 'الإشراف الهندسي', 'التصميم التجاري'].map(
                (service) => (
                  <span
                    key={service}
                    className="font-body text-sm text-platinum/60 hover:text-gold transition-colors duration-300 cursor-default"
                  >
                    {service}
                  </span>
                )
              )}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg text-platinum mb-5">تواصل معنا</h4>
            <div className="flex flex-col gap-4">
              <a
                href="tel:+201019053288"
                className="flex items-center gap-3 text-platinum/60 hover:text-gold transition-colors"
              >
                <Phone size={18} className="text-gold shrink-0" />
                <span className="font-body text-sm" dir="ltr">+20 101 905 3288</span>
              </a>
              <a
                href="mailto:info@creative3design.com"
                className="flex items-center gap-3 text-platinum/60 hover:text-gold transition-colors"
              >
                <Mail size={18} className="text-gold shrink-0" />
                <span className="font-body text-sm">info@creative3design.com</span>
              </a>
              <div className="flex items-start gap-3 text-platinum/60">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span className="font-body text-sm">القاهرة، مصر</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container-main py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-platinum/40">
            © 2024 Creative3design. جميع الحقوق محفوظة.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-charcoal transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}

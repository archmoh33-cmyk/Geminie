import { Phone, MessageCircle } from 'lucide-react'

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href="tel:+201019053288"
        className="w-12 h-12 bg-gold rounded-full flex items-center justify-center shadow-lg shadow-gold/20 hover:scale-110 transition-transform duration-300"
        aria-label="Call us"
      >
        <Phone size={20} className="text-charcoal" />
      </a>
      <a
        href="https://wa.me/2001019053288"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 transition-transform duration-300"
        aria-label="WhatsApp"
      >
        <MessageCircle size={20} className="text-white" fill="white" />
      </a>
    </div>
  )
}

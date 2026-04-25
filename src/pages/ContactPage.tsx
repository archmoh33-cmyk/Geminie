import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SEOHead from '../components/SEOHead'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <>
      <SEOHead title="اتصل بنا — استشارة مجانية | Creative3design" description="تواصل معنا للحصول على استشارة مجانية. مكتب استشاري هندسي معتمد في القاهرة، مصر." />

      <section className="pt-40 pb-16 bg-charcoal">
        <div className="container-main">
          <ScrollReveal>
            <h1 className="font-display font-black text-5xl md:text-6xl text-platinum mb-6">اتصل بنا</h1>
            <p className="font-body text-platinum/60 text-lg max-w-2xl leading-relaxed">
              نحن هنا لمساعدتك. تواصل معنا للاستفسار أو لحجز استشارة مجانية لمشروعك.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding-lg bg-charcoal border-y border-white/5">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <ScrollReveal>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <h2 className="font-display font-bold text-2xl text-platinum mb-6">أرسل رسالتك</h2>
                {sent && (
                  <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center gap-3 text-green-400">
                    <CheckCircle size={20} />
                    <span className="font-body text-sm">تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</span>
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input
                      type="text" placeholder="الاسم الكامل *" required
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum placeholder:text-platinum/40 font-body text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    />
                    <input
                      type="email" placeholder="البريد الإلكتروني *" required
                      value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum placeholder:text-platinum/40 font-body text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input
                      type="tel" placeholder="رقم الهاتف"
                      value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum placeholder:text-platinum/40 font-body text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    />
                    <input
                      type="text" placeholder="الموضوع"
                      value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum placeholder:text-platinum/40 font-body text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>
                  <textarea
                    rows={5} placeholder="رسالتك *" required
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum placeholder:text-platinum/40 font-body text-sm focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  />
                  <button type="submit" className="btn-primary w-full gap-2">
                    <Send size={16} />
                    إرسال الرسالة
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.1}>
              <div className="space-y-8">
                <div>
                  <h2 className="font-display font-bold text-2xl text-platinum mb-6">معلومات التواصل</h2>
                  <div className="space-y-5">
                    <a href="tel:+201019053288" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors">
                      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                        <Phone size={20} className="text-gold" />
                      </div>
                      <div>
                        <div className="font-body text-xs text-platinum/50 mb-1">الهاتف</div>
                        <div className="font-body text-sm text-platinum" dir="ltr">+20 101 905 3288</div>
                      </div>
                    </a>
                    <a href="mailto:info@creative3design.com" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors">
                      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                        <Mail size={20} className="text-gold" />
                      </div>
                      <div>
                        <div className="font-body text-xs text-platinum/50 mb-1">البريد الإلكتروني</div>
                        <div className="font-body text-sm text-platinum">info@creative3design.com</div>
                      </div>
                    </a>
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                        <MapPin size={20} className="text-gold" />
                      </div>
                      <div>
                        <div className="font-body text-xs text-platinum/50 mb-1">العنوان</div>
                        <div className="font-body text-sm text-platinum">القاهرة، مصر</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                        <Clock size={20} className="text-gold" />
                      </div>
                      <div>
                        <div className="font-body text-xs text-platinum/50 mb-1">ساعات العمل</div>
                        <div className="font-body text-sm text-platinum">الأحد - الخميس: 9 ص - 6 م</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}

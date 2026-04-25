import { Link } from 'react-router'
import { ArrowLeft, Award, Users, Building2, MessageSquare } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SEOHead from '../components/SEOHead'

const stats = [
  { icon: Award, value: '22+', label: 'سنة خبرة' },
  { icon: Building2, value: '1100+', label: 'مشروع منجز' },
  { icon: Users, value: '850+', label: 'عميل راضٍ' },
  { icon: MessageSquare, value: '45+', label: 'خبير متخصص' },
]

const services = [
  { title: 'التصميم المعماري', desc: 'تصاميم معمارية مبتكرة تجمع بين الجمال والوظيفة' },
  { title: 'التصميم الداخلي', desc: 'مساحات داخلية فاخرة تعكس ذوقك الشخصي' },
  { title: 'التشطيبات', desc: 'تشطيبات عالية الجودة بمواد ممتازة' },
  { title: 'الإشراف الهندسي', desc: 'متابعة دقيقة لكل مراحل التنفيذ' },
]

const projects = [
  { title: 'فيلا الساحل', category: 'فلل', location: 'الساحل الشمالي' },
  { title: 'مطعم العبور', category: 'تجاري', location: 'مدينة العبور' },
  { title: 'برج الرحاب', category: 'عمارات', location: 'الرحاب' },
  { title: 'فندق العُلا', category: 'فنادق', location: 'العلا' },
]

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="مكتب استشاري هندسي معتمد | Creative3design"
        description="مكتب استشاري هندسي معتمد متخصص في التصميم المعماري والداخلي والتشطيبات. خبرة 22+ سنة في مصر والسعودية."
      />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.08)_0%,_transparent_70%)]" />
        <div className="container-main relative z-10 text-center pt-24">
          <ScrollReveal>
            <span className="inline-block font-body text-gold text-sm tracking-[0.2em] uppercase mb-6">
              مكتب استشاري هندسي معتمد
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-platinum mb-6 leading-tight">
              نحول رؤيتك إلى<br />
              <span className="text-gradient-gold">واقع ملموس</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-platinum/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              متخصصون في التصميم المعماري والداخلي والتشطيبات منذ أكثر من 22 عاماً. نقدم حلولاً هندسية متكاملة بأعلى معايير الجودة.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary gap-2">
                استشارة مجانية
                <ArrowLeft size={18} />
              </Link>
              <Link to="/projects" className="btn-outline">
                معرض الأعمال
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-charcoal border-y border-white/5">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors duration-300">
                  <stat.icon className="w-8 h-8 text-gold mx-auto mb-4" />
                  <div className="font-display font-black text-3xl md:text-4xl text-platinum mb-2">{stat.value}</div>
                  <div className="font-body text-sm text-platinum/60">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding-lg bg-charcoal">
        <div className="container-main">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="font-body text-gold text-sm tracking-[0.2em] uppercase mb-3 block">ما نقدمه</span>
              <h2 className="font-display font-black text-4xl md:text-5xl text-platinum mb-4">خدماتنا المتكاملة</h2>
              <p className="font-body text-platinum/60 max-w-xl mx-auto">حلول هندسية شاملة من الفكرة حتى التسليم</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.1}>
                <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 hover:bg-white/[0.07] transition-all duration-300">
                  <h3 className="font-display font-bold text-xl text-platinum mb-3 group-hover:text-gold transition-colors">{service.title}</h3>
                  <p className="font-body text-sm text-platinum/60 leading-relaxed">{service.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-12">
              <Link to="/services" className="btn-outline">اكتشف جميع الخدمات</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Projects */}
      <section className="section-padding-lg bg-charcoal border-y border-white/5">
        <div className="container-main">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="font-body text-gold text-sm tracking-[0.2em] uppercase mb-3 block">معرض الأعمال</span>
              <h2 className="font-display font-black text-4xl md:text-5xl text-platinum mb-4">مشاريعنا المميزة</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, i) => (
              <ScrollReveal key={project.title} delay={i * 0.1}>
                <div className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-gold/30 transition-all duration-300">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gold/20 to-charcoal flex items-center justify-center">
                    <Building2 size={48} className="text-gold/40" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-body text-gold">{project.category}</span>
                    <h3 className="font-display font-bold text-lg text-platinum mt-1 mb-2">{project.title}</h3>
                    <p className="font-body text-xs text-platinum/50">{project.location}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-12">
              <Link to="/projects" className="btn-outline">عرض جميع المشاريع</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-lg bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.06)_0%,_transparent_70%)]" />
        <div className="container-main relative z-10 text-center">
          <ScrollReveal>
            <h2 className="font-display font-black text-4xl md:text-5xl text-platinum mb-6">
              هل تفكر في مشروع جديد؟
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="font-body text-platinum/60 text-lg max-w-xl mx-auto mb-10">
              تواصل معنا الآن واحصل على استشارة مجانية لمشروعك
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Link to="/contact" className="btn-primary gap-2">
              احصل على استشارة مجانية
              <ArrowLeft size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

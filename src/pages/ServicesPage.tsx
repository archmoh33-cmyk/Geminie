import { Ruler, Paintbrush, HardHat, ClipboardCheck, Store, Home } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SEOHead from '../components/SEOHead'

const services = [
  {
    icon: Ruler,
    title: 'التصميم المعماري',
    desc: 'تصاميم معمارية مبتكرة تجمع بين الجمال والوظيفة، مع مراعاة الاستدامة والكفاءة الطاقية.',
    features: ['تصميم الواجهات', 'المخططات الإنشائية', 'النمذجة ثلاثية الأبعاد'],
  },
  {
    icon: Paintbrush,
    title: 'التصميم الداخلي',
    desc: 'مساحات داخلية فاخرة تعكس ذوقك الشخصي وتلبي احتياجاتك العملية بأسلوب عصري.',
    features: ['تصميم الفراغات', 'اختيار المواد', 'الإضاءة والديكور'],
  },
  {
    icon: HardHat,
    title: 'التشطيبات',
    desc: 'تشطيبات عالية الجودة بمواد ممتازة وإشراف دقيق على كل مرحلة من مراحل التنفيذ.',
    features: ['تشطيب فاخر', 'تشطيب اقتصادي', 'تجديد المساحات'],
  },
  {
    icon: ClipboardCheck,
    title: 'الإشراف الهندسي',
    desc: 'متابعة دقيقة لكل مراحل التنفيذ لضمان الالتزام بالتصاميم والمواصفات الفنية.',
    features: ['إشراف يومي', 'تقارير دورية', 'ضبط الجودة'],
  },
  {
    icon: Store,
    title: 'التصميم التجاري',
    desc: 'تصاميم تجارية تجذب العملاء وتعزز هوية علامتك التجارية.',
    features: ['المحلات والمولات', 'المكاتب', 'المطاعم والكافيهات'],
  },
  {
    icon: Home,
    title: 'تصميم الفلل',
    desc: 'تصاميم فاخرة للفلل والقصور بأسلوب عصري يلبي تطلعات العائلات المميزة.',
    features: ['الواجهات الخارجية', 'الحدائق والمسابح', 'التصميم الداخلي'],
  },
]

export default function ServicesPage() {
  return (
    <>
      <SEOHead
        title="خدماتنا — التصميم المعماري والداخلي | Creative3design"
        description="اكتشف خدماتنا المتكاملة: التصميم المعماري، التصميم الداخلي، التشطيبات، الإشراف الهندسي."
      />

      <section className="pt-40 pb-16 bg-charcoal">
        <div className="container-main">
          <ScrollReveal>
            <span className="font-body text-gold text-sm tracking-[0.2em] uppercase mb-4 block">ما نقدمه</span>
            <h1 className="font-display font-black text-5xl md:text-6xl text-platinum mb-6">خدماتنا المتكاملة</h1>
            <p className="font-body text-platinum/60 text-lg max-w-2xl leading-relaxed">
              حلول هندسية شاملة من الفكرة حتى التسليم، بأعلى معايير الجودة والاحترافية.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding-lg bg-charcoal border-y border-white/5">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.08}>
                <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 hover:bg-white/[0.07] transition-all duration-300 h-full">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                    <service.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-platinum mb-3">{service.title}</h3>
                  <p className="font-body text-sm text-platinum/60 leading-relaxed mb-6">{service.desc}</p>
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-platinum/50">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

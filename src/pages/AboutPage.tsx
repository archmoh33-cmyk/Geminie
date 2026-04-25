import { Award, Users, Target, Clock } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SEOHead from '../components/SEOHead'

const values = [
  { icon: Award, title: 'الجودة أولاً', desc: 'نستخدم أفضل المواد والتقنيات لضمان أعلى معايير الجودة في كل مشروع.' },
  { icon: Users, title: 'العمل الجماعي', desc: 'فريق متخصص يعمل بتناغم تام لتحقيق أفضل النتائج.' },
  { icon: Target, title: 'الدقة', desc: 'نلتزم بالمواعيد والميزانيات المتفق عليها بدقة عالية.' },
  { icon: Clock, title: 'الابتكار', desc: 'نتبع أحدث الاتجاهات العالمية في التصميم والتنفيذ.' },
]

export default function AboutPage() {
  return (
    <>
      <SEOHead title="من نحن — مكتب استشاري هندسي | Creative3design" description="تعرف على Creative3design، مكتب استشاري هندسي معتمد بخبرة 22+ سنة في التصميم المعماري والداخلي." />

      <section className="pt-40 pb-16 bg-charcoal">
        <div className="container-main">
          <ScrollReveal>
            <h1 className="font-display font-black text-5xl md:text-6xl text-platinum mb-6">من نحن</h1>
            <p className="font-body text-platinum/60 text-lg max-w-2xl leading-relaxed">
              Creative3design هو مكتب استشاري هندسي معتمد متخصص في التصميم المعماري والداخلي والتشطيبات. نقدم حلولاً هندسية متكاملة بأعلى معايير الجودة منذ أكثر من 22 عاماً.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding bg-charcoal border-y border-white/5">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-gold/20 to-charcoal border border-white/10 flex items-center justify-center">
                <Award size={80} className="text-gold/40" />
              </div>
            </ScrollReveal>
            <div>
              <ScrollReveal>
                <h2 className="font-display font-black text-3xl md:text-4xl text-platinum mb-6">رؤيتنا ورسالتنا</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="font-body text-platinum/60 leading-relaxed mb-6">
                  نسعى لأن نكون الخيار الأول للعملاء الباحثين عن التميز في التصميم والتنفيذ. نؤمن بأن كل مساحة لها قصة تستحق أن تُروى بأسلوب فريد.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className="font-body text-platinum/60 leading-relaxed">
                  رسالتنا هي تحويل الأحلام إلى واقع ملموس من خلال تصاميم مبتكرة وتنفيذ دقيق يلبي تطلعات عملائنا في مصر والسعودية.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding-lg bg-charcoal">
        <div className="container-main">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display font-black text-4xl text-platinum mb-4">قيمنا الأساسية</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <ScrollReveal key={val.title} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-all duration-300">
                  <val.icon className="w-10 h-10 text-gold mb-4" />
                  <h3 className="font-display font-bold text-xl text-platinum mb-3">{val.title}</h3>
                  <p className="font-body text-sm text-platinum/60 leading-relaxed">{val.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

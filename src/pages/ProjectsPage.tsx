import { useState } from 'react'
import { Building2 } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SEOHead from '../components/SEOHead'

const categories = [
  { id: 'all', label: 'الكل' },
  { id: 'villas', label: 'فلل' },
  { id: 'residential', label: 'سكني' },
  { id: 'commercial', label: 'تجاري' },
  { id: 'hotels', label: 'فنادق' },
]

const projects = [
  { title: 'فيلا الساحل', category: 'villas', location: 'الساحل الشمالي', year: '2024' },
  { title: 'بنتهاوس التجمع', category: 'residential', location: 'القاهرة الجديدة', year: '2024' },
  { title: 'مطعم العبور', category: 'commercial', location: 'مدينة العبور', year: '2024' },
  { title: 'فندق العُلا', category: 'hotels', location: 'العلا', year: '2023' },
  { title: 'برج الرحاب', category: 'residential', location: 'الرحاب', year: '2024' },
  { title: 'كافيه الشيخ زايد', category: 'commercial', location: 'الشيخ زايد', year: '2023' },
  { title: 'فيلا نرجس', category: 'villas', location: 'التجمع الخامس', year: '2024' },
  { title: 'منتجع الغردقة', category: 'hotels', location: 'الغردقة', year: '2024' },
]

export default function ProjectsPage() {
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      <SEOHead title="معرض الأعمال — مشاريعنا | Creative3design" description="تصفح معرض أعمالنا: فيلات، عمارات، فنادق، مباني تجارية. مشاريع حقيقية في مصر والسعودية." />

      <section className="pt-40 pb-16 bg-charcoal">
        <div className="container-main">
          <ScrollReveal>
            <h1 className="font-display font-black text-5xl md:text-6xl text-platinum mb-6">معرض الأعمال</h1>
            <p className="font-body text-platinum/60 text-lg max-w-2xl leading-relaxed">
              مجموعة من أبرز مشاريعنا في التصميم المعماري والداخلي.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding-lg bg-charcoal border-y border-white/5">
        <div className="container-main">
          {/* Filters */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  className={`px-5 py-2.5 rounded-full font-body text-sm font-medium transition-all duration-300 border ${
                    active === cat.id
                      ? 'bg-gold text-charcoal border-gold'
                      : 'text-platinum/70 border-white/10 hover:border-gold/30 hover:text-gold'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((project, i) => (
              <ScrollReveal key={project.title} delay={i * 0.06}>
                <div className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-gold/30 transition-all duration-300">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gold/20 to-charcoal flex items-center justify-center">
                    <Building2 size={48} className="text-gold/40" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-body text-gold">{categories.find((c) => c.id === project.category)?.label}</span>
                    <h3 className="font-display font-bold text-lg text-platinum mt-1 mb-2">{project.title}</h3>
                    <div className="flex items-center gap-3 font-body text-xs text-platinum/50">
                      <span>{project.location}</span>
                      <span className="w-1 h-1 rounded-full bg-platinum/30" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

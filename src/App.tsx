import './index.css'
import { useState } from 'react'
import { CheckCircle2, Star, Phone, Mail, MapPin, ArrowRight, Menu, X, MessageCircle } from 'lucide-react'

const NAV = ['Inicio', 'Servicios', 'Nosotros', 'Testimonios', 'Contacto']

const SERVICES = [
  { icon: '🎨', title: 'Diseño Gráfico', desc: 'Logos, branding, material publicitario digital e impreso para tu negocio.' },
  { icon: '🌐', title: 'Páginas Web', desc: 'Sitios web modernos y responsivos que convierten visitantes en clientes.' },
  { icon: '📱', title: 'Redes Sociales', desc: 'Gestión de redes, creación de contenido y estrategia digital para tu marca.' },
  { icon: '📊', title: 'Marketing Digital', desc: 'Campañas en Google y Meta Ads con resultados medibles y ROI claro.' },
  { icon: '📸', title: 'Fotografía', desc: 'Sesiones fotográficas de producto, equipo y espacios con calidad profesional.' },
  { icon: '⚡', title: 'Automatización', desc: 'Optimiza procesos internos y ahorra tiempo con herramientas digitales.' },
]

const TESTIMONIALS = [
  { name: 'María G.', role: 'Dueña de restaurante', text: 'Triplicamos nuestros pedidos en línea después de la nueva página. El equipo fue muy profesional.', stars: 5 },
  { name: 'Carlos R.', role: 'Consultora de RRHH', text: 'Me ayudaron a crear mi marca desde cero. El logo y la identidad visual quedaron perfectos.', stars: 5 },
  { name: 'Laura M.', role: 'Tienda de ropa', text: 'Las campañas de Instagram aumentaron mis ventas 40% en el primer mes. Recomiendo 100%.', stars: 5 },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 px-4">
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between">
          <a href="#" className="font-black text-xl text-blue-600">Tu<span className="text-slate-900">Negocio</span></a>
          <ul className="hidden md:flex items-center gap-8">
            {NAV.map(n => <li key={n}><a href={`#${n.toLowerCase()}`} className="text-slate-600 hover:text-blue-600 text-sm transition-colors">{n}</a></li>)}
          </ul>
          <a href="https://wa.me/525621607418" target="_blank" rel="noreferrer"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors">
            <MessageCircle size={16} /> WhatsApp
          </a>
          <button className="md:hidden text-slate-600" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3">
            {NAV.map(n => <a key={n} href={`#${n.toLowerCase()}`} className="block text-slate-600 py-2 text-sm" onClick={() => setMenuOpen(false)}>{n}</a>)}
            <a href="https://wa.me/525621607418" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500 text-white text-sm font-semibold w-fit">
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="inicio" className="pt-28 pb-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-6 uppercase tracking-wide">
            Agencia Digital · México
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 mb-6 leading-tight">
            Hacemos crecer tu<br /><span className="text-blue-600">negocio en línea</span>
          </h1>
          <p className="text-slate-600 text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Diseño, marketing digital y automatización para negocios locales que quieren más clientes sin gastar de más.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#contacto" className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors flex items-center gap-2">
              Solicita una consulta <ArrowRight size={18} />
            </a>
            <a href="https://wa.me/525621607418" className="px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold transition-colors flex items-center gap-2">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-slate-500">
            {['Sin contratos largos', 'Resultados en 30 días', 'Soporte personalizado'].map(t => (
              <div key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500" />{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-sm font-bold uppercase tracking-widest mb-2">Servicios</p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-3">Todo lo que necesitas en un lugar</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Paquetes flexibles para negocios de todos los tamaños. Sin letra chica.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map(s => (
              <div key={s.title} className="group p-6 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="nosotros" className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-600 text-sm font-bold uppercase tracking-widest mb-2">Nosotros</p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">Somos tu equipo digital de confianza</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Somos una agencia digital enfocada en negocios locales mexicanos. Creemos que toda empresa, sin importar su tamaño, merece una presencia digital profesional y efectiva.
            </p>
            <ul className="space-y-3">
              {['Más de 50 clientes satisfechos', 'Equipo de diseñadores y marketers', 'Atención personalizada en español', 'Resultados medibles y reportes claros'].map(t => (
                <li key={t} className="flex items-center gap-3 text-slate-700 text-sm">
                  <CheckCircle2 size={18} className="text-blue-500 shrink-0" />{t}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 text-white text-center">
            <div className="grid grid-cols-2 gap-6">
              {[['50+', 'Clientes'], ['3', 'Años', 'de experiencia'], ['98%', 'Satisfacción'], ['30', 'Días', 'para ver resultados']].map(([n, l]) => (
                <div key={l as string} className="bg-white/20 rounded-2xl p-4">
                  <p className="text-3xl font-black">{n}</p>
                  <p className="text-sm opacity-80 mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonios" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-sm font-bold uppercase tracking-widest mb-2">Testimonios</p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">Lo que dicen nuestros clientes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="flex mb-3">{[...Array(t.stars)].map((_, i) => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}</div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-blue-600 text-sm font-bold uppercase tracking-widest mb-2">Contacto</p>
            <h2 className="text-3xl font-black text-slate-900 mb-4">¿Listo para crecer?</h2>
            <p className="text-slate-600 mb-6">Escríbenos o llámanos. Te respondemos en menos de 24 horas.</p>
            <div className="space-y-4">
              {[
                { icon: Phone, text: '+52 (55) XXX-XXXX' },
                { icon: Mail, text: 'hola@tunegocio.mx' },
                { icon: MapPin, text: 'Ciudad de México, México' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-slate-600 text-sm">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center"><Icon size={16} className="text-blue-600" /></div>
                  {text}
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            {sent && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
                <CheckCircle2 size={16} /> ¡Mensaje enviado! Te contactamos pronto.
              </div>
            )}
            {[['Nombre', 'name', 'Tu nombre'], ['Email', 'email', 'tu@email.com']].map(([label, key, ph]) => (
              <div key={key}>
                <label className="text-sm font-medium text-slate-700 block mb-1">{label}</label>
                <input type={key === 'email' ? 'email' : 'text'} required placeholder={ph}
                  value={(form as Record<string, string>)[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400" />
              </div>
            ))}
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Mensaje</label>
              <textarea required rows={4} placeholder="Cuéntanos qué necesitas..."
                value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400 resize-none" />
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors">
              Enviar mensaje
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-4 text-center text-sm">
        <p className="text-white font-bold mb-1">TuNegocio Digital</p>
        <p>© {new Date().getFullYear()} · Hecho con amor en México</p>
        <a href="https://wa.me/525621607418" className="inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors">
          <MessageCircle size={15} /> Escríbenos por WhatsApp
        </a>
      </footer>
    </div>
  )
}

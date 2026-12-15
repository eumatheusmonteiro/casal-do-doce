import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Camera, Check, Heart, MapPin, Menu, MessageCircle, Star, UsersRound } from 'lucide-react'
import './App.css'
import logo from '../imagens/logo.png'
import proprietorsPhoto from '../imagens/Casal do Doce_ Retrato do Casal Padeiro.png'
const christmasMenuPdf = null
import boloImage from '../imagens/bolo.jpeg'
import boloDePoteImage from '../imagens/bolo-de-pote.jpeg'
import coneTrufadoImage from '../imagens/cone-trufado.jpg'
import docinhosTwoImage from '../imagens/docinhos2.jpeg'
import cestaImage from '../imagens/cesta.jpeg'
import cestaTwoImage from '../imagens/cesta-2.jpeg'
import kitFestaImage from '../imagens/kit-festa.jpeg'
import sazonalNatalImage from '../imagens/sazonal-natal.jpg'

const config = { brand: 'Casal do Doce', whatsapp: '5511999999999', instagram: 'https://instagram.com/casal.do.doce', address: 'Endereço da confeitaria em breve', map: 'https://maps.google.com/?q=Casal+do+Doce' }
config.whatsapp = '5524998416609'
config.map = 'https://maps.app.goo.gl/S8hABSUmU1krS9cz6'
config.address = 'R. Santo Antônio, 956 - Vila Julieta, Resende - RJ, 27521-092'
const operatingHours = [
  { day: 'Segunda-feira', hours: '09:00 às 19:00', dayIndex: 1 },
  { day: 'Terça-feira', hours: '09:00 às 19:00', dayIndex: 2 },
  { day: 'Quarta-feira', hours: '09:00 às 19:00', dayIndex: 3 },
  { day: 'Quinta-feira', hours: '09:00 às 19:00', dayIndex: 4 },
  { day: 'Sexta-feira', hours: '09:00 às 19:00', dayIndex: 5 },
  { day: 'Sábado', hours: '09:00 às 13:00', dayIndex: 6 },
  { day: 'Domingo', hours: 'Fechado', dayIndex: 0 },
]
const products = [
  { name: 'Bolos Decorados', category: 'Bolos', price: 'R$ 89,90*', description: 'Massa fofinha, creme leve e morangos frescos.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85' },
  { name: 'Bolo de pote', category: 'Bolos de pote', price: 'R$ 16,90*', description: 'Camadas generosas para adoçar o seu dia.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85' },
  { name: 'Cone trufado', category: 'Cone trufado', price: 'R$ 12,90*', description: 'Casquinha crocante e recheio irresistível.', image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=900&q=85' },
  { name: 'Brigadeiros', category: 'Docinhos', price: 'R$ 35,00*', description: 'Docinhos artesanais para compartilhar.', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85' },
  { name: 'Coxinha artesanal', category: 'Salgados', price: 'R$ 8,90*', description: 'Massa douradinha e recheio bem temperado.', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85' },
  { name: 'Nosso Cardápio de Natal', category: 'Sazonais', description: 'Sabores especiais, preparados com carinho para deixar seu Natal ainda mais doce.', label: 'Edição Especial de Natal', pdf: christmasMenuPdf },
]
const catalogProducts = [
  ...products.filter((product) => product.category !== 'Salgados' && product.name !== 'Brigadeiros' && !('pdf' in product)).map((product, index) => ({ ...product, image: [boloImage, boloDePoteImage, coneTrufadoImage][index] })),
  { name: 'Docinhos artesanais', category: 'Docinhos', description: 'Opções especiais para adoçar seus momentos.', image: docinhosTwoImage },
  { name: 'Cesta', category: 'Cestas', description: 'Consulte opções e disponibilidade pelo WhatsApp.', image: cestaImage },
  { name: 'Cesta especial', category: 'Cestas', description: 'Consulte opções e disponibilidade pelo WhatsApp.', image: cestaTwoImage },
  { name: 'Kit festa', category: 'Sazonais', description: 'Consulte as opções sazonais disponíveis.', image: kitFestaImage },
]
const displayedCatalogProducts = [
  ...catalogProducts.filter((product) => product.name !== 'Cesta' && product.name !== 'Kit festa'),
  { ...catalogProducts.find((product) => product.name === 'Kit festa'), name: 'Sazonal', description: 'Sabores especiais para datas comemorativas.', image: sazonalNatalImage },
]
const _testimonials = [
  { name: 'Cliente demonstrativo', text: '“O carinho em cada detalhe é o que torna tudo ainda mais especial.”', meta: 'Avaliação ilustrativa' },
  { name: 'Cliente demonstrativo', text: '“Doces lindos, caprichados e com aquele gostinho de feito em casa.”', meta: 'Avaliação ilustrativa' },
  { name: 'Cliente demonstrativo', text: '“A experiência foi uma delícia do primeiro contato ao último pedaço.”', meta: 'Avaliação ilustrativa' },
]
const navItems = [
  ['Início', 'inicio'],
  ['Sobre nós', 'sobre'],
  ['Cardápio', 'cardapio'],
  ['Avaliações', 'avaliacoes'],
  ['Localização', 'localizacao'],
]
function whatsappLink(message = 'Olá! Vim pelo site do Casal do Doce e gostaria de fazer um pedido.') { return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}` }
function PillNav({ active, onMenu }) { return <header className="pill-nav"><a className="brand" href="#inicio" aria-label="Casal do Doce, início"><span className="brand-mark"><img src={logo} alt="" /></span><span>Casal <span>Do</span> Doce</span></a><nav className="desktop-nav" aria-label="Navegação principal">{navItems.map(([label, id]) => <a className={active === id ? 'active' : ''} href={`#${id}`} key={id}>{label}</a>)}</nav><a className="nav-order" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> pedir agora</a><button className="menu-toggle" onClick={onMenu} aria-label="Abrir menu"><Menu size={23} /></button></header> }
function scrollToSection(event, id) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  const headerOffset = document.querySelector('.pill-nav')?.getBoundingClientRect().height + 24 || 0
  window.history.pushState({}, '', `#${id}`)
  target.style.scrollMarginTop = `${headerOffset}px`
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.setTimeout(() => {
    if (Math.abs(target.getBoundingClientRect().top - headerOffset) > 4) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
    window.dispatchEvent(new Event('scroll'))
  }, 800)
}
function SectionTitle({ eyebrow, title, copy }) { const isProductSection = copy === 'Escolha seu favorito e deixe o resto com a gente.'; return <div className="section-title"><span className="eyebrow">{isProductSection ? 'nossos produtos' : eyebrow}</span><h2>{isProductSection ? 'Nossos Produtos' : title}</h2>{copy && <p>{isProductSection ? 'Feitos com muito amor para adoçar seus momentos!' : copy}</p>}</div> }
function CatalogProductCard({ product, index }) {
  return <motion.article className="product-card" layout key={product.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .04 }}>
    <div className="product-image"><img src={product.image} alt={product.name} loading="lazy" /><span>{product.category}</span></div>
    <div className="product-info"><h3>{product.name}</h3><p>{product.description}</p><a className="product-order" href={whatsappLink(`Olá! Vim pelo site do Casal do Doce e gostaria de solicitar ${product.name}.`)} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Solicitar pelo WhatsApp</a></div>
  </motion.article>
}

function ProductCard({ product, index }) {
  if (!product.pdf) return <CatalogProductCard product={product} index={index} />
  const isChristmasMenu = Boolean(product.pdf)
  return <motion.article className={`product-card${isChristmasMenu ? ' seasonal-menu-card' : ''}`} layout key={product.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .04 }}>
    {isChristmasMenu ? <>
      <a className="seasonal-menu-image" href={product.pdf} target="_blank" rel="noreferrer" aria-label="Abrir o Cardápio de Natal completo">
        <iframe title="Prévia da capa do Cardápio de Natal" src={`${product.pdf}#page=1&toolbar=0&navpanes=0&scrollbar=0`} tabIndex="-1" />
        <span>{product.label}</span>
      </a>
      <div className="product-info seasonal-menu-info"><h3>{product.name}</h3><p>{product.description}</p><a className="seasonal-menu-button" href={product.pdf} target="_blank" rel="noreferrer">Ver cardápio completo <ArrowUpRight size={17} /></a></div>
    </> : <>
      <div className="product-image"><img src={product.image} alt={product.name} loading="lazy" /><span>{product.category}</span></div>
      <div className="product-info"><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><strong>{product.price}</strong><a href={whatsappLink(`Olá! Vim pelo site do Casal do Doce e gostaria de fazer um pedido de ${product.name}.`)} target="_blank" rel="noreferrer" aria-label={`Pedir ${product.name}`}><MessageCircle size={17} /></a></div></div>
    </>}
  </motion.article>
}
function App() {
  const [active, setActive] = useState('inicio'); const [menuOpen, setMenuOpen] = useState(false); const [category, setCategory] = useState('Todos')
  const [currentDay] = useState(() => new Date().getDay())
  const categories = ['Todos', 'Bolos', 'Bolos de pote', 'Cone trufado', 'Docinhos', 'Cestas', 'Sazonais']; const filtered = useMemo(() => category === 'Todos' ? displayedCatalogProducts : displayedCatalogProducts.filter((product) => product.category === category), [category])
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.35
      const currentSection = sections.reduce((current, section) => (
        section.offsetTop <= marker ? section : current
      ), sections[0])
      if (currentSection) setActive(currentSection.id)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])
  useEffect(() => {
    const handleInternalLink = (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      if (!link || !link.closest('.site-shell')) return
      scrollToSection(event, link.getAttribute('href').slice(1))
    }
    document.addEventListener('click', handleInternalLink)
    return () => document.removeEventListener('click', handleInternalLink)
  }, [])
  return <div className="site-shell"><PillNav active={active} onMenu={() => setMenuOpen(!menuOpen)} />{menuOpen && <div className="mobile-menu">{navItems.map(([label, id]) => <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={16} /></a>)}<a className="mobile-order" href={whatsappLink()} target="_blank" rel="noreferrer">Pedir pelo WhatsApp <MessageCircle size={17} /></a></div>}
    <main>
      <section id="inicio" className="hero section-anchor"><div className="hero-copy"><motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}><span className="eyebrow">confeitaria artesanal <span className="spark">✦</span></span><h1>Doces que unem<br /><em>sabores, histórias</em><br />e pessoas.</h1><p className="hero-text">Cada receita é preparada com carinho para transformar momentos simples em lembranças especiais.</p><div className="hero-actions"><a className="button primary" href={whatsappLink()} target="_blank" rel="noreferrer">Fazer meu pedido <ArrowUpRight size={18} /></a><a className="text-link" href="#cardapio">Conhecer o cardápio <span>↓</span></a></div><div className="proof-row"><span><Check size={14} />feito à mão</span><span><Check size={14} />ingredientes selecionados</span><span><Check size={14} />muito carinho</span></div></motion.div></div><motion.div className="hero-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .15 }}><div className="hero-image"><img src={logo} alt="Logo ilustrada do Casal Do Doce" /></div><div className="floating-note"><Heart size={16} fill="currentColor" /><span>feito com<br /><strong>amor</strong></span></div><div className="hero-stamp">desde<br /><b>2024</b><span>✦</span></div></motion.div></section>
      <section id="sobre" className="about section-anchor"><div className="about-visual"><div className="about-image"><img src={proprietorsPhoto} alt="Casal do Doce, proprietários da confeitaria" loading="lazy" /></div><div className="about-badge"><span>feito<br />com amor</span><Heart size={25} fill="currentColor" /></div></div><div className="about-copy"><SectionTitle eyebrow="nossa história" title={<>Por trás de cada doce,<br /><em>existe uma história.</em></>} copy="Um pedacinho da nossa história" /><p className="placeholder-copy">O Casal do Doce nasceu da união de duas pessoas e de uma paixão em comum: transformar momentos especiais em experiências ainda mais doces.<br /><br />Acreditamos que cada receita carrega um carinho especial. Por isso, colocamos dedicação em cada preparo, atenção em cada detalhe e amor em tudo o que fazemos.<br /><br />Mais do que uma confeitaria, somos um casal que encontrou nos doces uma forma de compartilhar felicidade, criar memórias e fazer parte de momentos importantes na vida das pessoas.</p><div className="value-list"><div><span>01</span><strong>Artesanal</strong><small>Preparado com carinho e dedicação.</small></div><div><span>02</span><strong>Afeto</strong><small>Amor em cada detalhe e em cada receita.</small></div><div><span>03</span><strong>Qualidade</strong><small>Ingredientes selecionados para proporcionar sabor e satisfação.</small></div></div></div></section>
      <section id="cardapio" className="menu-section section-anchor"><SectionTitle eyebrow="nosso cardápio" title={<>Um doce especial<br /><em>para cada momento.</em></>} copy="Escolha seu favorito e deixe o resto com a gente." /><div className="category-row">{categories.map((item) => <button className={category === item ? 'selected' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><div className="product-grid">{filtered.map((product, index) => <ProductCard product={product} index={index} key={product.name} />)}</div><p className="fine-print">* Valores meramente demonstrativos. Consulte disponibilidade e preços reais pelo WhatsApp.</p></section>
      <section id="avaliacoes" className="reviews section-anchor"><div className="review-heading"><SectionTitle eyebrow="quem prova, ama" title={<>Quem prova,<br /><em>recomenda!</em></>} copy="O carinho de quem escolhe o Casal do Doce para adoçar momentos especiais." /></div><div className="social-proof-grid"><article className="social-proof-card"><div className="social-proof-icon google-mark" aria-hidden="true">G</div><div className="social-proof-content"><strong className="social-proof-number">5,0</strong><div className="social-proof-stars" aria-label="5 estrelas"><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></div><strong>Confeitaria avaliada com 5 estrelas no Google</strong></div></article><article className="social-proof-card"><div className="social-proof-icon"><UsersRound size={25} /></div><div className="social-proof-content"><strong className="social-proof-number">+500</strong><strong>clientes atendidos</strong><span>Clientes que já adoçaram seus momentos com o Casal do Doce</span></div></article></div><a className="google-profile-link" href="https://www.google.com/maps/search/?api=1&query=Casal+do+Doce+-+Resende+RJ&query_place_id=ChIJhyNf57J5ngARXbRZfSRMsO0" target="_blank" rel="noreferrer">Ver avaliações no Google <ArrowUpRight size={16} /></a></section>
      <section id="localizacao" className="location section-anchor"><div><SectionTitle eyebrow="onde estamos" title={<>Estamos<br /><em>pertinho de você.</em></>} copy="Venha nos visitar ou fale com a gente para combinar seu pedido." /><div className="location-detail"><MapPin size={20} /><div><strong>{config.address}</strong><span>Vila Julieta, Resende - RJ</span></div></div><a className="button outline" href={config.map} target="_blank" rel="noreferrer">Como chegar <ArrowUpRight size={17} /></a></div><div className="map-placeholder"><iframe title="Mapa da localização do Casal do Doce" src="https://www.openstreetmap.org/export/embed.html?bbox=-44.4745%2C-22.4805%2C-44.4595%2C-22.4685&layer=mapnik&marker=-22.4745342%2C-44.4671339" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section>
      <section className="hours"><div className="hours-heading"><span className="eyebrow">horário de funcionamento</span><h2>Quando você quiser,<br /><em>a gente está por aqui.</em></h2></div><div className="hours-list" aria-label="Horários de funcionamento">{operatingHours.map(({ day, hours, dayIndex }) => <div className={`hours-row${currentDay === dayIndex ? ' current' : ''}${hours === 'Fechado' ? ' closed' : ''}`} key={day}><span>{day}</span><strong>{hours}</strong></div>)}</div></section>
      <section className="final-cta"><div className="cta-scribble">✦</div><span className="eyebrow">um convite delicioso</span><h2>Bateu aquela vontade<br />de um <em>docinho?</em></h2><p>Escolha seus favoritos e faça seu pedido com a gente!</p><a className="button light-button" href={whatsappLink()} target="_blank" rel="noreferrer">Quero fazer meu pedido <ArrowUpRight size={18} /></a><div className="cta-dots">•••</div></section>
    </main><footer><div className="footer-brand"><a className="brand" href="#inicio"><span className="brand-mark"><img src={logo} alt="" /></span><span>Casal <span>Do</span> Doce</span></a><p>Doces artesanais feitos para<br />criar memórias deliciosas.</p></div><div className="footer-links"><div><strong>navegue</strong>{navItems.slice(1, 4).map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}</div><div><strong>fale com a gente</strong><a href={config.instagram} target="_blank" rel="noreferrer"><Camera size={15} /> Instagram</a><a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a></div></div><div className="footer-bottom"><span>© 2024 Casal do Doce</span><span>feito com carinho <Heart size={13} fill="currentColor" /></span></div></footer><a className="floating-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp"><MessageCircle size={23} /></a></div>
}
export default App

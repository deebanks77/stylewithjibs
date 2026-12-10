import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const categories = [
  { no: '01', name: 'Bags', line: 'Carry the day. Quietly.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1400&q=85', link: '/shop/bags' },
  { no: '02', name: 'Shoes', line: 'Built to outlast you.', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1400&q=85', link: '/shop/shoes' },
  { no: '03', name: 'Watches', line: 'Time, worn well.', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1400&q=85', link: '/shop/watches' },
]

const products = [
  { name: 'Specter Belts', type: 'Belts · Cognac', price: '₦45,000', image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=85' },
  { name: "Men's Zip Boots", type: 'Shoes · Penny', price: '₦85,000', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85' },
  { name: 'Vision Voyage Glasses', type: 'Glasses · Acetate', price: '₦35,000', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85' },
  { name: "Men's Chinos", type: 'Pants · Cotton', price: '₦25,000', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85' },
]

function Arrow({ direction = 'right' }) {
  return <span className="arrow" aria-hidden="true">{direction === 'right' ? '→' : '←'}</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <>
      <div className="announcement">LAGOS IN 24HOURS <span>·</span> NATIONWIDE IN 2—5 WORKING DAYS <span>·</span> FREE DELIVERY OVER ₦500,000</div>
      <header>
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><b></b><b></b></button>
        <a className="brand" href="#">STYLEWITHJIBS</a>
        <nav>
          <a href="#shop">SHOP</a>
          <a href="#journal">JOURNAL</a>
          <a href="#contact">CONTACT</a>
          <button className="icon-button" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></svg></button>
          <a className="cart" href="#cart">BAG <sup>{cartCount}</sup></a>
        </nav>
      </header>

      <aside className={`menu ${menuOpen ? 'open' : ''}`}>
        <div className="menu-head"><span className="brand">STYLEWITHJIBS</span><button onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button></div>
        <a onClick={() => setMenuOpen(false)} href="#shop">SHOP <Arrow /></a>
        <a onClick={() => setMenuOpen(false)} href="#categories">CATEGORIES <Arrow /></a>
        <a onClick={() => setMenuOpen(false)} href="#journal">JOURNAL <Arrow /></a>
        <a onClick={() => setMenuOpen(false)} href="#contact">CONTACT <Arrow /></a>
      </aside>

      <main>
        <section className="hero">
          <img src="https://www.stylewithjibs.com/images/hero/hero-bags.webp" alt="Man carrying a structured leather bag" />
          <div className="hero-shade"></div>
          <div className="hero-copy">
            <p>MOST LOVED THIS SEASON</p>
            <h1>Carry the day.<br/><em>Quietly.</em></h1>
            <a className="light-link" href="#categories">SHOP BAGS <Arrow /></a>
          </div>
        </section>

        <section className="categories" id="categories">
          <div className="section-heading"><p>TOP THREE CATEGORIES</p><span>IN ROTATION · 8 PIECES</span></div>
          <div className="category-grid">
            {categories.map((category) => (
              <a className="category-card" href={category.link} key={category.name}>
                <img src={category.image} alt={`${category.name} collection`} />
                <div className="category-shade"></div>
                <div className="category-label"><span>{category.no}</span><span>{category.name}</span></div>
                <div className="category-copy"><h2>{category.line}</h2><p>SHOP {category.name.toUpperCase()} <Arrow /></p></div>
              </a>
            ))}
          </div>
        </section>

        <section className="products" id="shop">
          <div className="section-heading dark"><p>THE CURRENT FAVOURITES</p><a href="#">VIEW ALL <Arrow /></a></div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <button className="product-image" onClick={() => setCartCount((count) => count + 1)} aria-label={`Add ${product.name} to bag`}>
                  <img src={product.image} alt={product.name} />
                  <span>QUICK ADD +</span>
                </button>
                <div className="product-info"><div><h3>{product.name}</h3><p>{product.type}</p></div><strong>{product.price}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section className="manifesto">
          <div className="manifesto-mark">SJ</div>
          <p>OBJECTS WITH PURPOSE.<br/>STYLE WITHOUT NOISE.</p>
        </section>

        <section className="journal" id="journal">
          <div className="section-heading dark"><p>NOTES ON CUT, CLOTH & QUIET RULES</p><a href="#">READ ALL STORIES <Arrow /></a></div>
          <a className="journal-feature" href="#">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85" alt="Editorial menswear styling" />
            <div><span>THE JIBS JOURNAL · 6 MIN READ</span><h2>The Case for Wearing Less,<br/>But Better.</h2><p>READ STORY <Arrow /></p></div>
          </a>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-brand"><a className="brand" href="#">STYLEWITHJIBS</a><p>BUILT IN AFRICA · CUT FOR THE MAN GOING PLACES</p></div>
        <div className="footer-links">
          <div><h4>SHOP</h4><a href="#">Shoes</a><a href="#">Belts</a><a href="#">Watches</a><a href="#">Glasses</a><a href="#">Bags</a></div>
          <div><h4>HELP</h4><a href="#">Contact us</a><a href="#">WhatsApp</a><a href="#">Track an order</a><a href="#">Returns</a></div>
          <div><h4>FOLLOW</h4><a href="https://www.instagram.com/stylewithjibs___/">Instagram</a><a href="#">Facebook</a><a href="#">TikTok</a><a href="#">X</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Stylewithjibs</span><span>Lagos, Nigeria</span></div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)

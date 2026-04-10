import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import {
  benefits,
  categories,
  featuredProducts,
  testimonials,
} from '../data/store.js'

function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Drop 01 / street performance</p>
          <h1>Ropa deportiva para entrenar duro y salir con presencia.</h1>
          <p className="hero-body">
            JR LALALALA mezcla potencia visual, materiales listos para moverse y
            una energia de ciudad que no se siente generica.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/catalogo">
              Comprar ahora
            </Link>
            <a className="secondary-button" href="#destacados">
              Ver destacados
            </a>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-card art-card-main">
            <span>Volt strike</span>
          </div>
          <div className="art-card art-card-side">
            <span>Urban fit</span>
          </div>
        </div>
      </section>

      <section className="metrics-row">
        <div>
          <strong>48 hs</strong>
          <span>Envio express en ciudades clave</span>
        </div>
        <div>
          <strong>30 dias</strong>
          <span>Cambios sin friccion</span>
        </div>
        <div>
          <strong>06 drops</strong>
          <span>Capsulas con stock limitado</span>
        </div>
      </section>

      <section className="section-block">
        <SectionTitle
          eyebrow="Categorias"
          title="Performance, fuerza y calle en un mismo pulso."
          body="Cada linea tiene una energia distinta, pero toda la coleccion habla el mismo idioma visual."
        />

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              className="category-tile"
              to={`/catalogo?categoria=${category.id}`}
            >
              <span>{category.name}</span>
              <strong>Explorar</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block" id="destacados">
        <SectionTitle
          eyebrow="Best sellers"
          title="Piezas hechas para verse fuertes antes de moverse."
        />

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="campaign-banner">
        <div>
          <p className="eyebrow">Campaign / Night Circuit</p>
          <h2>Reflejo, compresion y silueta urbana para la ciudad encendida.</h2>
        </div>
        <Link className="primary-button" to="/catalogo">
          Ir al catalogo
        </Link>
      </section>

      <section className="section-block dual-grid">
        <div className="benefits-panel">
          <SectionTitle
            eyebrow="Beneficios"
            title="Compra simple, ritmo rapido."
          />
          <ul className="benefit-list">
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>

        <div className="quote-panel">
          <SectionTitle
            eyebrow="Social proof"
            title="La comunidad ya la lleva al gym, a la pista y a la calle."
          />
          <div className="testimonial-stack">
            {testimonials.map((item) => (
              <article key={item.name} className="testimonial-card">
                <p>"{item.quote}"</p>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/useCart.js'
import { findProductBySlug, products } from '../data/store.js'

function formatPrice(price) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price)
}

function ProductPage() {
  const { slug } = useParams()
  const product = findProductBySlug(slug)
  const { addItem } = useCart()
  const [selection, setSelection] = useState({ size: null, color: null })
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => setAdded(false), 1800)
    return () => window.clearTimeout(timeoutId)
  }, [added])

  if (!product) {
    return (
      <section className="section-block empty-state">
        <p className="eyebrow">Producto no encontrado</p>
        <h1>Ese drop ya no esta disponible.</h1>
        <Link className="primary-button" to="/catalogo">
          Volver al catalogo
        </Link>
      </section>
    )
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 2)
  const size = product.sizes.includes(selection.size)
    ? selection.size
    : product.sizes[0]
  const color = product.colors.includes(selection.color)
    ? selection.color
    : product.colors[0]

  const handleAdd = () => {
    addItem({ product, size, color })
    setAdded(true)
  }

  return (
    <div className="page-stack">
      <section className="product-detail">
        <div className="product-visual">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.description}</p>

          <div className="detail-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.originalPrice ? (
              <span>{formatPrice(product.originalPrice)}</span>
            ) : null}
          </div>

          <div className="selector-block">
            <h2>Talle</h2>
            <div className="selector-row">
              {product.sizes.map((item) => (
                <button
                  key={item}
                  className={size === item ? 'selector-button is-active' : 'selector-button'}
                  onClick={() => setSelection((current) => ({ ...current, size: item }))}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="selector-block">
            <h2>Color</h2>
            <div className="selector-row">
              {product.colors.map((item) => (
                <button
                  key={item}
                  className={color === item ? 'selector-button is-active' : 'selector-button'}
                  onClick={() => setSelection((current) => ({ ...current, color: item }))}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-actions">
            <button className="primary-button" onClick={handleAdd} type="button">
              Agregar al carrito
            </button>
            <Link className="secondary-button" to="/catalogo">
              Seguir comprando
            </Link>
          </div>

          <p className="status-note">
            {added
              ? 'Producto agregado al carrito.'
              : 'Cambios gratis, envio express y checkout visual listo para una futura integracion real.'}
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="section-title">
          <p className="eyebrow">Completa el look</p>
          <h2>Segui dentro del mismo universo visual.</h2>
        </div>
        <div className="related-row">
          {relatedProducts.map((item) => (
            <Link key={item.id} className="related-card" to={`/producto/${item.slug}`}>
              <img src={item.image} alt={item.name} />
              <strong>{item.name}</strong>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ProductPage

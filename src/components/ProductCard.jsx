import { Link } from 'react-router-dom'

function formatPrice(price) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price)
}

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link className="product-image-frame" to={`/producto/${product.slug}`}>
        <img src={product.image} alt={product.name} />
      </Link>

      <div className="product-copy">
        <div className="product-row">
          <span className="product-category">{product.category}</span>
          {product.badge ? <span className="product-badge">{product.badge}</span> : null}
        </div>

        <Link className="product-name" to={`/producto/${product.slug}`}>
          {product.name}
        </Link>

        <p>{product.description}</p>

        <div className="product-row price-row">
          <div>
            <strong>{formatPrice(product.price)}</strong>
            {product.originalPrice ? (
              <span>{formatPrice(product.originalPrice)}</span>
            ) : null}
          </div>
          <Link className="inline-action" to={`/producto/${product.slug}`}>
            Ver producto
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProductCard

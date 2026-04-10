import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart.js'

function formatPrice(price) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price)
}

function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart()
  const shipping = items.length > 0 ? 0 : 0
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <section className="section-block empty-state">
        <p className="eyebrow">Carrito vacio</p>
        <h1>Tu bolsa esta lista para el primer drop.</h1>
        <p className="section-body">
          Elegi productos del catalogo y arma una compra visual completa.
        </p>
        <Link className="primary-button" to="/catalogo">
          Ir al catalogo
        </Link>
      </section>
    )
  }

  return (
    <div className="page-stack">
      <section className="section-block cart-layout">
        <div className="cart-list">
          <div className="section-title">
            <p className="eyebrow">Carrito</p>
            <h1>Tu seleccion actual.</h1>
          </div>

          {items.map((item) => (
            <article key={item.lineId} className="cart-item">
              <img src={item.image} alt={item.name} />

              <div className="cart-item-copy">
                <div>
                  <strong>{item.name}</strong>
                  <p>
                    {item.color} / {item.size}
                  </p>
                </div>

                <div className="cart-controls">
                  <label>
                    Cantidad
                    <select
                      value={item.quantity}
                      onChange={(event) =>
                        updateQuantity(item.lineId, Number(event.target.value))
                      }
                    >
                      {[1, 2, 3, 4, 5].map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </label>

                  <button
                    className="text-button"
                    onClick={() => removeItem(item.lineId)}
                    type="button"
                  >
                    Quitar
                  </button>
                </div>
              </div>

              <strong className="cart-price">
                {formatPrice(item.price * item.quantity)}
              </strong>
            </article>
          ))}
        </div>

        <aside className="summary-card">
          <p className="eyebrow">Resumen</p>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <div className="summary-row">
            <span>Envio</span>
            <strong>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</strong>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <a
            className="primary-button"
            href="https://wa.me/5490000000000?text=Hola%20quiero%20coordinar%20mi%20pedido%20de%20JR%20LALALALA"
            rel="noreferrer"
            target="_blank"
          >
            Finalizar por WhatsApp
          </a>

          <button className="secondary-button" onClick={clearCart} type="button">
            Vaciar carrito
          </button>
        </aside>
      </section>
    </div>
  )
}

export default CartPage

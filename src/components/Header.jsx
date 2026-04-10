import { NavLink } from 'react-router-dom'
import { useCart } from '../context/useCart.js'

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catalogo' },
  { to: '/carrito', label: 'Carrito' },
]

function Header() {
  const { itemCount } = useCart()

  return (
    <header className="site-header">
      <NavLink className="brand" to="/">
        <span className="brand-mark">JR</span>
        <span className="brand-copy">
          <strong>LALALALA</strong>
          <small>Sportwear / Street Motion</small>
        </span>
      </NavLink>

      <nav className="main-nav" aria-label="Principal">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            className={({ isActive }) =>
              isActive ? 'nav-link is-active' : 'nav-link'
            }
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <NavLink className="cart-badge" to="/carrito">
        Bolsa
        <span>{itemCount}</span>
      </NavLink>
    </header>
  )
}

export default Header

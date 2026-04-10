import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import CartPage from './pages/CartPage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProductPage from './pages/ProductPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="catalogo" element={<CatalogPage />} />
        <Route path="producto/:slug" element={<ProductPage />} />
        <Route path="carrito" element={<CartPage />} />
      </Route>
    </Routes>
  )
}

export default App

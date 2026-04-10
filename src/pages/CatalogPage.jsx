import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { categories, products } from '../data/store.js'

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('categoria') ?? 'all'

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return products
    }

    return products.filter((product) => product.category === activeCategory)
  }, [activeCategory])

  const setCategory = (category) => {
    if (category === 'all') {
      setSearchParams({})
      return
    }

    setSearchParams({ categoria: category })
  }

  return (
    <div className="page-stack">
      <section className="section-block section-banner">
        <SectionTitle
          eyebrow="Catalogo"
          title="Elegi tu ritmo y llevate el look completo."
          body="Filtros rapidos, seleccion visual y una base lista para convertirse en tienda mas grande cuando la necesites."
        />
        <Link className="secondary-button" to="/carrito">
          Ver carrito
        </Link>
      </section>

      <section className="section-block">
        <div className="filter-row">
          <button
            className={activeCategory === 'all' ? 'filter-chip is-active' : 'filter-chip'}
            onClick={() => setCategory('all')}
            type="button"
          >
            Todo
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              className={
                activeCategory === category.id
                  ? 'filter-chip is-active'
                  : 'filter-chip'
              }
              onClick={() => setCategory(category.id)}
              type="button"
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default CatalogPage

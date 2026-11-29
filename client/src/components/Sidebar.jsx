import { useState, useEffect } from 'react'
import './Sidebar.css'

function Sidebar({ onCategorySelect, selectedCategory }) {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    // Fetch categories from API
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Error fetching categories:', err))
  }, [])

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Categories</h2>
      </div>
      <nav className="sidebar-nav">
        <ul>
          {categories.map(category => (
            <li key={category.id}>
              <button
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => onCategorySelect(category.id)}
              >
                <div className="category-name">{category.name}</div>
                <div className="category-desc">{category.description}</div>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar

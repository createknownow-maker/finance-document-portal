import { useState, useEffect } from 'react'
import './TagFilter.css'

function TagFilter({ selectedTags, onTagsChange }) {
  const [availableTags, setAvailableTags] = useState([])

  useEffect(() => {
    // Fetch available tags from API
    fetch('/api/tags')
      .then(res => res.json())
      .then(data => setAvailableTags(data))
      .catch(err => console.error('Error fetching tags:', err))
  }, [])

  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      // Remove tag
      onTagsChange(selectedTags.filter(t => t !== tag))
    } else {
      // Add tag
      onTagsChange([...selectedTags, tag])
    }
  }

  const handleClearAll = () => {
    onTagsChange([])
  }

  return (
    <div className="tag-filter">
      <div className="tag-filter-header">
        <h3>Filter by Tags</h3>
        {selectedTags.length > 0 && (
          <button className="clear-filters-btn" onClick={handleClearAll}>
            Clear all
          </button>
        )}
      </div>
      <div className="tag-filter-list">
        {availableTags.map(tag => (
          <button
            key={tag}
            className={`tag-filter-btn ${selectedTags.includes(tag) ? 'active' : ''}`}
            onClick={() => handleTagToggle(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      {selectedTags.length > 0 && (
        <div className="active-filters">
          <span className="active-filters-label">Active filters:</span>
          {selectedTags.map(tag => (
            <span key={tag} className="active-filter-tag">
              {tag}
              <button
                className="remove-tag-btn"
                onClick={() => handleTagToggle(tag)}
                aria-label={`Remove ${tag} filter`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default TagFilter

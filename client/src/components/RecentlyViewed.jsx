import './RecentlyViewed.css'

function RecentlyViewed({ recentDocs, onDocumentSelect }) {
  if (recentDocs.length === 0) {
    return null
  }

  return (
    <div className="recently-viewed">
      <h3>Recently Viewed</h3>
      <div className="recent-docs-list">
        {recentDocs.map(doc => (
          <div 
            key={doc.id}
            className="recent-doc-item"
            onClick={() => onDocumentSelect(doc.id)}
          >
            <div className="recent-doc-title">{doc.title}</div>
            <div className="recent-doc-category">
              {doc.category.replace('-', ' ')}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentlyViewed

import './DocumentList.css'

function DocumentList({ documents, onDocumentSelect }) {
  if (documents.length === 0) {
    return (
      <div className="no-documents">
        <p>No documents found in this category.</p>
      </div>
    )
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <div className="document-list">
      {documents.map(doc => (
        <div 
          key={doc.id} 
          className="document-card"
          onClick={() => onDocumentSelect(doc.id)}
        >
          <h3 className="document-title">{doc.title}</h3>
          <p className="document-description">{doc.description}</p>
          <div className="document-meta">
            <span className="document-date">Last updated: {formatDate(doc.lastUpdated)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default DocumentList

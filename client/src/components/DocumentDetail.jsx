import { useState, useEffect } from 'react'
import './DocumentDetail.css'

function DocumentDetail({ documentId, onClose }) {
  const [document, setDocument] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (documentId) {
      setLoading(true)
      fetch(`/api/documents/${documentId}`)
        .then(res => res.json())
        .then(data => {
          setDocument(data)
          setLoading(false)
        })
        .catch(err => {
          console.error('Error fetching document:', err)
          setLoading(false)
        })
    }
  }, [documentId])

  if (loading) {
    return (
      <div className="document-detail">
        <div className="loading">Loading document...</div>
      </div>
    )
  }

  if (!document) {
    return (
      <div className="document-detail">
        <div className="error">Document not found</div>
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
    <div className="document-detail">
      <div className="document-detail-header">
        <button className="back-button" onClick={onClose}>
          ← Back to Documents
        </button>
        <div className="document-detail-meta">
          <span className="document-category">{document.category}</span>
          <span className="document-updated">Last updated: {formatDate(document.lastUpdated)}</span>
        </div>
      </div>
      <div className="document-detail-content">
        <h1>{document.title}</h1>
        <p className="document-detail-description">{document.description}</p>
        <div className="document-body">
          <pre>{document.content}</pre>
        </div>
      </div>
    </div>
  )
}

export default DocumentDetail

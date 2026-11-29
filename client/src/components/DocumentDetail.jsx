import { useState, useEffect } from 'react'
import './DocumentDetail.css'

function DocumentDetail({ documentId, onClose, onDownload }) {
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

  const handleDownload = () => {
    if (document && onDownload) {
      onDownload(document)
    }
  }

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
        <button className="download-button" onClick={handleDownload}>
          📥 Download Document
        </button>
        <div className="document-detail-meta">
          <span className="document-category">{document.category}</span>
          <span className="document-updated">Last updated: {formatDate(document.lastUpdated)}</span>
        </div>
      </div>
      <div className="document-detail-content">
        <div className="document-title-section">
          <h1>{document.title}</h1>
          <span className={`access-badge ${document.accessLevel === 'Restricted' ? 'restricted' : 'internal'}`}>
            {document.accessLevel}
          </span>
        </div>
        <p className="document-detail-description">{document.description}</p>
        {document.tags && document.tags.length > 0 && (
          <div className="document-detail-tags">
            {document.tags.map(tag => (
              <span key={tag} className="document-detail-tag">{tag}</span>
            ))}
          </div>
        )}
        
        {document.versionHistory && document.versionHistory.length > 0 && (
          <div className="version-history">
            <h2>Version History</h2>
            <div className="version-list">
              {document.versionHistory.map((version, index) => (
                <div key={index} className="version-item">
                  <div className="version-header">
                    <span className="version-number">{version.version}</span>
                    <span className="version-date">{formatDate(version.date)}</span>
                  </div>
                  <div className="version-note">{version.note}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="document-body">
          <pre>{document.content}</pre>
        </div>
      </div>
    </div>
  )
}

export default DocumentDetail

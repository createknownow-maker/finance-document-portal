import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import SearchBar from './components/SearchBar'
import DocumentList from './components/DocumentList'
import DocumentDetail from './components/DocumentDetail'
import TagFilter from './components/TagFilter'
import RecentlyViewed from './components/RecentlyViewed'
import ExportLog from './components/ExportLog'
import './App.css'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('policies')
  const [documents, setDocuments] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [selectedDocumentId, setSelectedDocumentId] = useState(null)
  const [recentlyViewed, setRecentlyViewed] = useState([])
  const [exportLog, setExportLog] = useState([])

  // Load recently viewed from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('recentlyViewedDocs')
    if (stored) {
      try {
        setRecentlyViewed(JSON.parse(stored))
      } catch (err) {
        console.error('Error loading recently viewed:', err)
      }
    }
  }, [])

  useEffect(() => {
    // Fetch documents when category, search term, or tags change
    const params = new URLSearchParams()
    if (selectedCategory) {
      params.append('category', selectedCategory)
    }
    if (searchTerm) {
      params.append('search', searchTerm)
    }
    if (selectedTags.length > 0) {
      selectedTags.forEach(tag => params.append('tags', tag))
    }

    fetch(`/api/documents?${params.toString()}`)
      .then(res => res.json())
      .then(data => setDocuments(data))
      .catch(err => console.error('Error fetching documents:', err))
  }, [selectedCategory, searchTerm, selectedTags])

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId)
    setSelectedDocumentId(null) // Close document detail when switching categories
  }

  const handleDocumentSelect = (documentId) => {
    setSelectedDocumentId(documentId)
    
    // Add to recently viewed
    addToRecentlyViewed(documentId)
  }

  const addToRecentlyViewed = (documentId) => {
    // Fetch document details to store title
    fetch(`/api/documents/${documentId}`)
      .then(res => res.json())
      .then(doc => {
        setRecentlyViewed(prev => {
          // Remove if already exists
          const filtered = prev.filter(item => item.id !== documentId)
          // Add to beginning
          const updated = [
            { id: doc.id, title: doc.title, category: doc.category },
            ...filtered
          ].slice(0, 5) // Keep only 5 most recent
          
          // Save to localStorage
          localStorage.setItem('recentlyViewedDocs', JSON.stringify(updated))
          return updated
        })
      })
      .catch(err => console.error('Error adding to recently viewed:', err))
  }

  const handleCloseDocument = () => {
    setSelectedDocumentId(null)
  }

  const handleDownload = (document) => {
    // Add to export log (session-only, no backend call)
    const exportEntry = {
      title: document.title,
      timestamp: new Date().toISOString()
    }
    setExportLog(prev => [exportEntry, ...prev])
  }

  return (
    <div className="app">
      {/* Header - Theme B: EPAM blue */}
      <header className="app-header">
        <h1>Finance Document Portal</h1>
        <nav className="breadcrumb">
          <span>Home</span>
          {selectedCategory && (
            <>
              <span className="breadcrumb-separator">›</span>
              <span className="breadcrumb-current">
                {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1).replace('-', ' ')}
              </span>
            </>
          )}
          {selectedDocumentId && (
            <>
              <span className="breadcrumb-separator">›</span>
              <span className="breadcrumb-current">Document</span>
            </>
          )}
        </nav>
      </header>

      {/* Main content area with sidebar */}
      <div className="app-content">
        {/* Sidebar - Theme B: Light gray */}
        <Sidebar 
          onCategorySelect={handleCategorySelect}
          selectedCategory={selectedCategory}
        />

        {/* Main area */}
        <main className="main-content">
          {selectedDocumentId ? (
            // Show document detail view
            <DocumentDetail 
              documentId={selectedDocumentId}
              onClose={handleCloseDocument}
              onDownload={handleDownload}
            />
          ) : (
            // Show document list view
            <div className="document-list-container">
              <SearchBar 
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
              <TagFilter 
                selectedTags={selectedTags}
                onTagsChange={setSelectedTags}
              />
              <ExportLog exportLog={exportLog} />
              <RecentlyViewed 
                recentDocs={recentlyViewed}
                onDocumentSelect={handleDocumentSelect}
              />
              <DocumentList 
                documents={documents}
                onDocumentSelect={handleDocumentSelect}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App

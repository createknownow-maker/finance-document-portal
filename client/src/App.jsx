import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import SearchBar from './components/SearchBar'
import DocumentList from './components/DocumentList'
import DocumentDetail from './components/DocumentDetail'
import './App.css'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('policies')
  const [documents, setDocuments] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDocumentId, setSelectedDocumentId] = useState(null)

  useEffect(() => {
    // Fetch documents when category or search term changes
    const params = new URLSearchParams()
    if (selectedCategory) {
      params.append('category', selectedCategory)
    }
    if (searchTerm) {
      params.append('search', searchTerm)
    }

    fetch(`/api/documents?${params.toString()}`)
      .then(res => res.json())
      .then(data => setDocuments(data))
      .catch(err => console.error('Error fetching documents:', err))
  }, [selectedCategory, searchTerm])

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId)
    setSelectedDocumentId(null) // Close document detail when switching categories
  }

  const handleDocumentSelect = (documentId) => {
    setSelectedDocumentId(documentId)
  }

  const handleCloseDocument = () => {
    setSelectedDocumentId(null)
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
            />
          ) : (
            // Show document list view
            <div className="document-list-container">
              <SearchBar 
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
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

import express from 'express'
import { documents, categories } from './documents.js'

const app = express()
const PORT = 3001

app.use(express.json())

// Get all categories
app.get('/api/categories', (req, res) => {
  res.json(categories)
})

// Get all documents (optionally filtered by category)
app.get('/api/documents', (req, res) => {
  const { category, search } = req.query
  
  let filteredDocs = documents
  
  // Filter by category if provided
  if (category) {
    filteredDocs = filteredDocs.filter(doc => doc.category === category)
  }
  
  // Filter by search term if provided
  if (search) {
    const searchLower = search.toLowerCase()
    filteredDocs = filteredDocs.filter(doc => 
      doc.title.toLowerCase().includes(searchLower) ||
      doc.description.toLowerCase().includes(searchLower)
    )
  }
  
  // Return documents without full content (for list view)
  const docList = filteredDocs.map(doc => ({
    id: doc.id,
    category: doc.category,
    title: doc.title,
    description: doc.description,
    lastUpdated: doc.lastUpdated
  }))
  
  res.json(docList)
})

// Get single document by ID (includes full content)
app.get('/api/documents/:id', (req, res) => {
  const doc = documents.find(d => d.id === req.params.id)
  
  if (!doc) {
    return res.status(404).json({ error: 'Document not found' })
  }
  
  res.json(doc)
})

app.get('/', (req, res) => {
  res.json({ 
    message: 'Finance Document Portal API',
    endpoints: {
      categories: '/api/categories',
      documents: '/api/documents',
      documentById: '/api/documents/:id'
    }
  })
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})

import { useState } from 'react'
import './ExportLog.css'

function ExportLog({ exportLog }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    })
  }

  if (exportLog.length === 0) {
    return null
  }

  return (
    <div className="export-log">
      <div className="export-log-header" onClick={() => setIsExpanded(!isExpanded)}>
        <h3>📥 Export Log ({exportLog.length})</h3>
        <button className="toggle-button">
          {isExpanded ? '▼' : '▶'}
        </button>
      </div>
      {isExpanded && (
        <div className="export-log-list">
          {exportLog.map((entry, index) => (
            <div key={index} className="export-log-item">
              <div className="export-log-title">{entry.title}</div>
              <div className="export-log-time">
                {formatDate(entry.timestamp)} at {formatTime(entry.timestamp)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ExportLog

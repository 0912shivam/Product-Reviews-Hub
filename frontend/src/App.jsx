import './App.css'
import ReviewsTable from './components/ReviewsTable'
import ChatInterface from './components/ChatInterface'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-container">
          <div className="header-content">
            <div className="header-icon">💬</div>
            <h1>Product Reviews Hub</h1>
            <p>Collect & Manage WhatsApp Reviews in Real-Time</p>
          </div>
        </div>
      </header>
      
      <main className="app-main">
        <div className="split-view">
          <div className="split-left">
            <div className="section-header">
              <span className="section-icon">💭</span>
              <h2>Chat Simulator</h2>
            </div>
            <ChatInterface />
          </div>
          <div className="split-right">
            <div className="section-header">
              <span className="section-icon">📊</span>
              <h2>Reviews Dashboard</h2>
            </div>
            <ReviewsTable />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App

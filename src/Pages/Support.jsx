import React, { useState, useRef, useEffect } from 'react'

function Support() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '👋 Hi! I\'m your AI shopping assistant. How can I help you today?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const BACKEND_API = import.meta.env.VITE_BACKEND_API

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch(`${BACKEND_API}/aichat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input })
      })
      const result = await response.json()
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: result || 'Sorry, I couldn\'t process that. Please try again.' 
      }])
    } catch {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: '❌ Connection error. Please check if the server is running.' 
      }])
    } finally {
      setLoading(false)
    }
  }

  const quickQuestions = [
    "What are your return policies?",
    "How do I track my order?",
    "What payment methods do you accept?",
    "How long does shipping take?"
  ]

  return (
    <div className="page-container">
      <section className="hero-banner">
        <h1 className="hero-title">💬 AI Support Chat</h1>
        <p className="hero-subtitle">Get instant answers to your questions</p>
      </section>

      <div className="chat-container">
        <div className="chat-window">
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.role}`}>
                <div className="message-avatar">
                  {msg.role === 'user' ? '👤' : '🤖'}
                </div>
                <div className="message-content">
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="chat-message assistant">
                <div className="message-avatar">🤖</div>
                <div className="message-content typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="quick-questions">
            {quickQuestions.map((q, i) => (
              <button 
                key={i} 
                className="quick-btn"
                onClick={() => setInput(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <form className="chat-input-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="chat-input"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button type="submit" className="chat-send-btn" disabled={loading}>
              {loading ? '...' : '➤'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Support

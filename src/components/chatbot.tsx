// src/components/ChatBot.tsx
import { useState, useRef, useEffect } from "react"
import { FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa"

interface Message {
  role: "user" | "assistant"
  content: string
}

export const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm your health assistant. Describe your symptoms and I'll help you find the right doctor! 🏥"
    }
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = { role: "user", content: input }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          system: `You are a helpful health assistant for a healthcare booking app in Hyderabad, India.
          Your job is to:
          1. Listen to user symptoms
          2. Suggest which doctor specialty they should see
          3. Encourage them to book an appointment
          Available specialties: General Physician, Cardiologist, Neurologist, Orthopedic, Dermatologist, Pathologist.
          Keep responses short, friendly, and in simple English.
          Never diagnose — always recommend seeing a doctor.`,
          messages: updatedMessages
        })
      })

      const data = await response.json()
      const botMessage: Message = {
        role: "assistant",
        content: data.content[0].text
      }
      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Sorry, something went wrong. Please try again!"
      }])
    }

    setLoading(false)
  }

  return (
    <>
      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-22 right-4 w-80 h-96 bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 z-50">

          {/* Header */}
          <div className="bg-green-800 p-3 rounded-t-2xl flex justify-between items-center">
            <div className="flex items-center gap-2">
              <FaRobot className="text-white text-lg" />
              <div>
                <p className="text-white font-semibold text-sm">Health Assistant</p>
                <p className="text-green-200 text-xs">Always here to help</p>
              </div>
            </div>
            <FaTimes
              className="text-white cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm
                  ${msg.role === "user"
                    ? "bg-green-800 text-white rounded-br-none"
                    : "bg-gray-100 text-gray-800 rounded-bl-none"
                  }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Loading dots */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-4 py-2 rounded-2xl rounded-bl-none">
                  <div className="flex gap-1 items-center">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your symptoms..."
              className="flex-1 border border-gray-200 rounded-full px-3 py-2 text-sm outline-none"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-green-800 text-white w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            >
              <FaPaperPlane className="text-sm" />
            </button>
          </div>

        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 right-4 bg-green-800 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-50"
      >
        <FaRobot className="text-2xl" />
      </button>
    </>
  )
}
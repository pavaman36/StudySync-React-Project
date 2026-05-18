import React, { useState, useEffect, useRef, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { getAICoachReply } from '../services/aiService';
import { useToast } from '../hooks/useToast';
import { 
  IoSendOutline, 
  IoSparklesOutline, 
  IoPersonCircleOutline, 
  IoArrowForwardOutline,
  IoHardwareChipOutline
} from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import './AIAssistant.css';

export default function AIAssistant() {
  const { tasks, habits } = useContext(AppContext);
  const toast = useToast();

  // Chat History state
  const [messages, setMessages] = useState([
    {
      id: 'init',
      sender: 'ai',
      text: `### Welcome to StudySync AI Assistant! 🧠⚡
I am your personal study coach. I have full read-access to your study schedules, priority tasks, and habit logs.

Ask me to:
- *"Analyze my study schedule tasks"*
- *"Provide recommendations to optimize my daily habits"*
- *"Explain spaced repetition or active recall models"*

What goal are we conquering today?`,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  // useRef to keep the chat scrolled to the bottom
  const chatBottomRef = useRef(null);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: 'msg-' + Date.now() + '-user',
      sender: 'user',
      text: text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    // Call AI coach
    try {
      const replyText = await getAICoachReply(text, { tasks, habits });
      const aiMsg = {
        id: 'msg-' + Date.now() + '-ai',
        sender: 'ai',
        text: replyText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      toast.error('AI synthesis failed. Please try again!');
    } finally {
      setLoading(false);
    }
  };

  const handlePromptClick = (promptText) => {
    handleSendMessage(promptText);
  };

  const SUGGESTIONS = [
    { text: "Analyze my study tasks schedule", icon: "📅" },
    { text: "How should I structure study breaks?", icon: "☕" },
    { text: "Strategies to prep for Chemistry exams", icon: "🧪" },
    { text: "Provide tips on building daily habits", icon: "🔥" }
  ];

  return (
    <div className="ai-assistant-layout animate-fade-in">
      <div className="ai-chat-grid">
        {/* Left Side: Suggested Quick Prompts */}
        <div className="ai-suggestions-panel glass-panel">
          <h3 className="panel-title">
            <IoSparklesOutline className="panel-icon" /> Suggested Prompts
          </h3>
          <p className="panel-desc">Click any helper prompt to instantly start a consultation cycle with your AI study coach.</p>
          
          <div className="suggestions-list">
            {SUGGESTIONS.map((sug, idx) => (
              <button 
                key={idx} 
                className="suggestion-pill glass-panel glass-panel-hover"
                onClick={() => handlePromptClick(sug.text)}
                disabled={loading}
              >
                <span className="sug-icon">{sug.icon}</span>
                <span className="sug-text">{sug.text}</span>
                <IoArrowForwardOutline className="sug-arrow" size={14} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Primary Chat Box Workspace */}
        <Card hoverable={false} className="ai-chat-card-workspace">
          <div className="chat-header-bar">
            <div className="ai-title-info">
              <IoHardwareChipOutline size={22} className="ai-avatar-logo" />
              <div>
                <h4>StudySync Coach</h4>
                <span className="status-indicator">Connected & Analyzing State</span>
              </div>
            </div>
          </div>

          {/* Messages Container */}
          <div className="chat-messages-container">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-message-bubble ${msg.sender === 'user' ? 'user-bubble' : 'ai-bubble'}`}>
                <div className="bubble-header">
                  {msg.sender === 'user' ? (
                    <>
                      <span className="bubble-name">You</span>
                      <IoPersonCircleOutline size={16} />
                    </>
                  ) : (
                    <>
                      <IoHardwareChipOutline size={16} className="ai-icon-sm" />
                      <span className="bubble-name">AI Study Coach</span>
                    </>
                  )}
                </div>
                
                <div className="bubble-body">
                  {/* Rich markdown simulator helper */}
                  {msg.text.split('\n').map((line, idx) => {
                    if (line.startsWith('### ')) {
                      return <h4 key={idx} className="bubble-h4">{line.substring(4)}</h4>;
                    } else if (line.startsWith('- ') || line.startsWith('* ')) {
                      return <li key={idx} className="bubble-li">{line.substring(2)}</li>;
                    } else if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
                      return <p key={idx} className="bubble-p-numbered">{line}</p>;
                    } else {
                      return <p key={idx} className="bubble-p">{line}</p>;
                    }
                  })}
                </div>
                
                <span className="bubble-time">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}

            {/* Typing Loader spinner */}
            {loading && (
              <div className="chat-message-bubble ai-bubble typing-bubble">
                <div className="bubble-header">
                  <IoHardwareChipOutline size={16} className="ai-icon-sm animate-float" />
                  <span className="bubble-name">AI is thinking...</span>
                </div>
                <div className="typing-indicator">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}
            
            <div ref={chatBottomRef} />
          </div>

          {/* Form Input area */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} 
            className="chat-input-form"
          >
            <input 
              className="chat-input form-control"
              type="text" 
              placeholder="Ask for advice on tasks, routines, or studying techniques..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={loading}
            />
            <Button 
              type="submit" 
              variant="primary" 
              className="chat-send-btn"
              disabled={!inputText.trim() || loading}
            >
              <IoSendOutline size={18} />
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

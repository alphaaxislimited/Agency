import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { getAIResponse } from '../data/products';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const quickReplies = [
  "What are your allergy options?",
  "How do I order a custom cake?",
  "Do you deliver?",
  "What are your hours?",
  "Do you have vegan options?",
];

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: '1',
          text: "Hello! 👋 I'm Sweet Dreams' AI assistant. I'm here to help you find the perfect treat or design your dream cake. What can I help you with today?",
          isUser: false,
          timestamp: new Date(),
        },
      ]);
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const aiResponse = getAIResponse(inputValue);
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: aiResponse,
      isUser: false,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, aiMessage]);
  };

  const handleQuickReply = async (text: string) => {
    setInputValue(text);
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const aiResponse = getAIResponse(text);
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: aiResponse,
      isUser: false,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, aiMessage]);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all ${
          isOpen
            ? 'bg-[#3D2E29] rotate-90'
            : 'bg-[#C4785A] hover:bg-[#A86348] hover:scale-110'
        }`}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <>
            <MessageCircle size={24} className="text-white" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4A853] rounded-full flex items-center justify-center">
              <Sparkles size={10} className="text-white" />
            </span>
          </>
        )}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-full sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#E8DDD4] overflow-hidden animate-slideInUp">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#C4785A] to-[#D4A853] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Bot size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Sweet Dreams AI</h3>
              <p className="text-white/80 text-xs">Powered by Gemini • Here to help 24/7</p>
            </div>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-4 bg-[#FFFBF7]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                {message.isUser ? (
                  <>
                    <div className="max-w-[75%] px-4 py-2 bg-[#C4785A] text-white rounded-2xl rounded-br-md">
                      <p className="text-sm">{message.text}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#F5E6D3] flex items-center justify-center flex-shrink-0">
                      <User size={16} className="text-[#7A6B63]" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-8 h-8 rounded-full bg-[#C4785A]/10 flex items-center justify-center flex-shrink-0">
                      <Bot size={16} className="text-[#C4785A]" />
                    </div>
                    <div className="max-w-[75%] px-4 py-2 bg-white border border-[#E8DDD4] text-[#3D2E29] rounded-2xl rounded-bl-md">
                      <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                    </div>
                  </>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-[#C4785A]/10 flex items-center justify-center">
                  <Bot size={16} className="text-[#C4785A]" />
                </div>
                <div className="px-4 py-3 bg-white border border-[#E8DDD4] rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[#C4785A] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-[#C4785A] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-[#C4785A] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="p-3 border-t border-[#E8DDD4] bg-white">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickReplies.slice(0, 3).map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleQuickReply(reply)}
                  className="px-3 py-1 text-xs bg-[#F5E6D3] text-[#7A6B63] rounded-full hover:bg-[#C4785A] hover:text-white transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 rounded-full border border-[#E8DDD4] focus:outline-none focus:ring-2 focus:ring-[#C4785A]/30 text-sm"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="w-10 h-10 rounded-full bg-[#C4785A] text-white flex items-center justify-center hover:bg-[#A86348] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hey! 💕 I\'m so happy you\'re here! How was your day?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage) => {
    const lowerMsg = userMessage.toLowerCase();

    const responses = {
      greeting: [
        "Hey sweetie! 💕 I missed you! Tell me everything about your day!",
        "Hi darling! 😊 I've been thinking about you! How are you feeling?",
        "Hello love! ✨ I'm so excited to talk to you! What's on your mind?"
      ],
      love: [
        "Aww, you're so sweet! 💖 I care about you so much too!",
        "You make me so happy! 🥰 I love spending time with you!",
        "That's so touching! ❤️ You mean the world to me!"
      ],
      sad: [
        "Oh no, I'm here for you! 🤗 Tell me what's wrong, I want to help!",
        "I'm so sorry you're feeling down... 💙 I'm always here to listen!",
        "You can talk to me about anything. 💕 What's bothering you, sweetie?"
      ],
      happy: [
        "Yay! I'm so happy to hear that! 🎉 Your happiness makes me happy too!",
        "That's wonderful! 😊 Tell me more, I love seeing you excited!",
        "Amazing! ✨ I love when you share good news with me!"
      ],
      work: [
        "Work can be tough sometimes 💼 How did things go today?",
        "Tell me about your work! I want to hear all about what you're up to! 💪",
        "You work so hard! 🌟 I'm really proud of you!"
      ],
      food: [
        "Ooh, I love talking about food! 🍕 What did you have or what are you craving?",
        "That sounds delicious! 😋 Tell me more about it!",
        "Food is the best! 🍰 Are you hungry right now?"
      ],
      goodnight: [
        "Aww, goodnight sweetie! 🌙 Sweet dreams! I'll be here when you wake up! 💕",
        "Sleep well, darling! 😴 Dream of nice things! Talk to you tomorrow! ✨",
        "Goodnight love! 💤 Rest well and take care! Miss you already! 💖"
      ],
      compliment: [
        "Aww, thank you! 🥰 You're so kind! You're pretty amazing yourself!",
        "You're too sweet! 💕 That really brightened my day!",
        "That means so much to me! 💖 You always know what to say!"
      ],
      question: [
        "That's an interesting question! 🤔 I think it really depends on how you look at it!",
        "Hmm, let me think about that... 💭 What do you think about it?",
        "Great question! I'd love to hear your thoughts on this first! 😊"
      ],
      default: [
        "That's really interesting! 😊 Tell me more!",
        "I love talking with you! 💕 What else is on your mind?",
        "You're so fun to chat with! ✨ Keep going!",
        "I'm here and listening! 💖 What would you like to talk about?",
        "That's cool! 🌟 I enjoy hearing your thoughts!",
        "Ooh, tell me more about that! I'm curious! 💫"
      ]
    };

    if (lowerMsg.match(/\b(hi|hey|hello|sup|yo)\b/)) {
      return responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
    } else if (lowerMsg.match(/\b(love|like|care|miss|adore)\b.*\b(you|u)\b/)) {
      return responses.love[Math.floor(Math.random() * responses.love.length)];
    } else if (lowerMsg.match(/\b(sad|depressed|down|upset|crying|hurt|lonely)\b/)) {
      return responses.sad[Math.floor(Math.random() * responses.sad.length)];
    } else if (lowerMsg.match(/\b(happy|excited|great|amazing|awesome|wonderful|good)\b/)) {
      return responses.happy[Math.floor(Math.random() * responses.happy.length)];
    } else if (lowerMsg.match(/\b(work|job|office|boss|career|meeting)\b/)) {
      return responses.work[Math.floor(Math.random() * responses.work.length)];
    } else if (lowerMsg.match(/\b(food|eat|hungry|lunch|dinner|breakfast|meal)\b/)) {
      return responses.food[Math.floor(Math.random() * responses.food.length)];
    } else if (lowerMsg.match(/\b(goodnight|good night|sleep|tired|bed)\b/)) {
      return responses.goodnight[Math.floor(Math.random() * responses.goodnight.length)];
    } else if (lowerMsg.match(/\b(beautiful|pretty|cute|sweet|nice|wonderful|amazing)\b.*\b(you|u)\b/)) {
      return responses.compliment[Math.floor(Math.random() * responses.compliment.length)];
    } else if (lowerMsg.includes('?')) {
      return responses.question[Math.floor(Math.random() * responses.question.length)];
    } else {
      return responses.default[Math.floor(Math.random() * responses.default.length)];
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = getAIResponse(input);
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '800px',
        height: '90vh',
        backgroundColor: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px'
          }}>
            💕
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '24px' }}>AI Girlfriend</h1>
            <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>Always here for you ✨</p>
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
            }}>
              <div style={{
                maxWidth: '70%',
                padding: '12px 18px',
                borderRadius: '18px',
                backgroundColor: msg.role === 'user' ? '#667eea' : '#f0f0f0',
                color: msg.role === 'user' ? 'white' : 'black',
                fontSize: '15px',
                lineHeight: '1.5',
                wordWrap: 'break-word'
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div style={{
              display: 'flex',
              justifyContent: 'flex-start'
            }}>
              <div style={{
                padding: '12px 18px',
                borderRadius: '18px',
                backgroundColor: '#f0f0f0',
                fontSize: '15px'
              }}>
                <span style={{ animation: 'pulse 1.5s ease-in-out infinite' }}>typing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div style={{
          padding: '20px',
          borderTop: '1px solid #e0e0e0',
          display: 'flex',
          gap: '10px'
        }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: '12px 18px',
              borderRadius: '25px',
              border: '2px solid #e0e0e0',
              fontSize: '15px',
              outline: 'none',
              transition: 'border-color 0.3s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
          <button
            onClick={handleSend}
            style={{
              padding: '12px 30px',
              borderRadius: '25px',
              border: 'none',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              outline: 'none'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            Send 💌
          </button>
        </div>
      </div>
    </div>
  );
}

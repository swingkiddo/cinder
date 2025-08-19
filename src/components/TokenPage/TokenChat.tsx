import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Settings, Smile } from 'lucide-react';
import { ChatMessage, ChatUser, ChatState } from '../../types/token';

interface TokenChatProps {
  tokenAddress: string;
}

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
];

const PREMIUM_ICONS = ['👑', '💎', '🔥', '⭐', '🚀', '💫', '🎯', '⚡'];

const TokenChat: React.FC<TokenChatProps> = ({ tokenAddress }) => {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [],
    users: [],
    isConnected: false
  });
  
  const [message, setMessage] = useState('');
  const [username, setUsername] = useState('');
  const [userColor, setUserColor] = useState(COLORS[0]);
  const [selectedIcon, setSelectedIcon] = useState('');
  const [isPremium] = useState(false); // In real app, get from user context
  const [showSettings, setShowSettings] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  
  const wsRef = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const userId = useRef(generateUserId());

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chatState.messages, scrollToBottom]);

  useEffect(() => {
    // Load username from localStorage
    const savedUsername = localStorage.getItem('chat_username');
    const savedColor = localStorage.getItem('chat_color');
    const savedIcon = localStorage.getItem('chat_icon');
    
    if (savedUsername) setUsername(savedUsername);
    if (savedColor) setUserColor(savedColor);
    if (savedIcon) setSelectedIcon(savedIcon);
  }, []);

  const connectWebSocket = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      wsRef.current = new WebSocket(`ws://localhost:8080/chat`);
      
      wsRef.current.onopen = () => {
        setChatState(prev => ({ ...prev, isConnected: true }));
        console.log('Connected to chat server');
      };

      wsRef.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          handleServerMessage(data);
        } catch (error) {
          console.error('Error parsing server message:', error);
        }
      };

      wsRef.current.onclose = () => {
        setChatState(prev => ({ ...prev, isConnected: false }));
        setIsJoined(false);
        console.log('Disconnected from chat server');
        
        // Reconnect after 3 seconds
        setTimeout(connectWebSocket, 3000);
      };

      wsRef.current.onerror = (error) => {
        console.error('WebSocket error:', error);
      };
    } catch (error) {
      console.error('Failed to connect to WebSocket:', error);
    }
  }, []);

  const handleServerMessage = (data: any) => {
    const { type, payload } = data;

    switch (type) {
      case 'history':
        setChatState(prev => ({
          ...prev,
          messages: payload.messages,
          users: payload.users
        }));
        setIsJoined(true);
        break;

      case 'newMessage':
        setChatState(prev => ({
          ...prev,
          messages: [...prev.messages, payload.message]
        }));
        break;

      case 'userJoined':
        setChatState(prev => ({
          ...prev,
          users: [...prev.users.filter(u => u.id !== payload.user.id), payload.user]
        }));
        break;

      case 'userLeft':
        setChatState(prev => ({
          ...prev,
          users: prev.users.filter(u => u.id !== payload.userId)
        }));
        break;

      case 'error':
        console.error('Chat error:', payload.message);
        break;
    }
  };

  const joinChat = () => {
    if (!username.trim() || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      return;
    }

    const user = {
      id: userId.current,
      username: username.trim(),
      color: userColor,
      isPremium,
      icon: isPremium ? selectedIcon : undefined
    };

    wsRef.current.send(JSON.stringify({
      type: 'join',
      payload: {
        tokenAddress,
        user
      }
    }));

    // Save to localStorage
    localStorage.setItem('chat_username', username.trim());
    localStorage.setItem('chat_color', userColor);
    if (isPremium && selectedIcon) {
      localStorage.setItem('chat_icon', selectedIcon);
    }
  };

  const sendMessage = () => {
    if (!message.trim() || !isJoined || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      return;
    }

    wsRef.current.send(JSON.stringify({
      type: 'message',
      payload: {
        tokenAddress,
        message: message.trim()
      }
    }));

    setMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (isJoined) {
        sendMessage();
      } else {
        joinChat();
      }
    }
  };

  useEffect(() => {
    connectWebSocket();
    
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connectWebSocket]);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  function generateUserId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  if (!chatState.isConnected) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        <div className="text-center">
          <div className="animate-pulse">🔌</div>
          <p className="mt-2">Подключение к чату...</p>
        </div>
      </div>
    );
  }

  if (!isJoined) {
    return (
      <div className="p-4 space-y-4">
        <div className="text-center mb-4">
          <h3 className="text-lg font-semibold text-white">Присоединиться к чату</h3>
          <p className="text-gray-400 text-sm">Обсудите {tokenAddress.slice(0, 8)}... с сообществом</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Никнейм
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Введите ваш никнейм"
            className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
            maxLength={20}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Цвет никнейма
          </label>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((color) => (
              <button
                key={color}
                onClick={() => setUserColor(color)}
                className={`w-8 h-8 rounded-full border-2 ${
                  userColor === color ? 'border-white' : 'border-gray-600'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {isPremium && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Иконка (премиум) 👑
            </label>
            <div className="flex flex-wrap gap-2">
              {PREMIUM_ICONS.map((icon) => (
                <button
                  key={icon}
                  onClick={() => setSelectedIcon(selectedIcon === icon ? '' : icon)}
                  className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center text-lg ${
                    selectedIcon === icon ? 'border-yellow-500 bg-yellow-500/20' : 'border-gray-600 hover:border-gray-500'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={joinChat}
          disabled={!username.trim()}
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
        >
          Войти в чат
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-96">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-300">
            {chatState.users.length} в сети
          </span>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-1 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <Settings className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {chatState.messages.map((msg) => (
          <div key={msg.id} className="flex items-start space-x-2 text-sm">
            <span className="text-gray-500 text-xs mt-1 flex-shrink-0">
              {formatTimestamp(msg.timestamp)}
            </span>
            <div className="flex items-center space-x-1 flex-shrink-0">
              {msg.icon && <span className="text-sm">{msg.icon}</span>}
              <span
                className="font-medium"
                style={{ color: msg.userColor }}
              >
                {msg.username}:
              </span>
            </div>
            <span className="text-gray-300 break-words">
              {msg.message}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-gray-700">
        <div className="flex space-x-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Написать сообщение..."
            className="flex-1 p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none text-sm"
            maxLength={500}
          />
          <button
            onClick={sendMessage}
            disabled={!message.trim()}
            className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {message.length}/500
        </div>
      </div>
    </div>
  );
};

export default TokenChat;
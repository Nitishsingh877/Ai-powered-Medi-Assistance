import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Send, ArrowLeft, User } from 'lucide-react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const ChatRoom = ({ user }) => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [connected, setConnected] = useState(false);
  const stompClient = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    connect();
    return () => disconnect();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const connect = () => {
    const socket = new SockJS('http://localhost:8080/api/ws');
    stompClient.current = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: onConnected,
      onStompError: onError,
      onWebSocketError: onError,
    });
    
    stompClient.current.activate();
  };

  const onConnected = () => {
    setConnected(true);
    
    // Subscribe to appointment-specific topic
    stompClient.current.subscribe(`/topic/appointment/${appointmentId}`, onMessageReceived);
    
    // Send join message
    const joinMessage = {
      appointmentId,
      senderId: user.userId,
      senderName: user.name,
      type: 'JOIN'
    };
    
    stompClient.current.publish({
      destination: '/app/chat.addUser',
      body: JSON.stringify(joinMessage)
    });
  };

  const onMessageReceived = (message) => {
    const chatMessage = JSON.parse(message.body);
    setMessages(prev => [...prev, chatMessage]);
  };

  const onError = (error) => {
    console.error('WebSocket connection error:', error);
    setConnected(false);
  };

  const disconnect = () => {
    if (stompClient.current) {
      stompClient.current.deactivate();
    }
    setConnected(false);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    
    if (messageInput.trim() && stompClient.current && connected) {
      const chatMessage = {
        appointmentId,
        senderId: user.userId,
        senderName: user.name,
        message: messageInput.trim(),
        type: 'CHAT'
      };
      
      stompClient.current.publish({
        destination: '/app/chat.sendMessage',
        body: JSON.stringify(chatMessage)
      });
      
      setMessageInput('');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/appointments')}
            className="p-2 hover:bg-gray-100 rounded-lg transition duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">Appointment Chat</h1>
              <p className="text-sm text-gray-500">
                {connected ? 'Connected' : 'Connecting...'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.senderId === user.userId ? 'justify-end' : 'justify-start'}`}>
            {message.type === 'JOIN' ? (
              <div className="text-center text-gray-500 text-sm">
                {message.senderName} joined the chat
              </div>
            ) : (
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.senderId === user.userId
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-200'
              }`}>
                <div className="text-xs text-gray-500 mb-1">
                  {message.senderName}
                </div>
                <div>{message.message}</div>
                <div className={`text-xs mt-1 ${
                  message.senderId === user.userId ? 'text-blue-100' : 'text-gray-400'
                }`}>
                  {message.timestamp ? new Date(message.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'now'}
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={sendMessage} className="flex gap-2">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={!connected}
          />
          <button
            type="submit"
            disabled={!connected || !messageInput.trim()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatRoom;
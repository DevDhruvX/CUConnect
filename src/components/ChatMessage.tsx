import React, { useState } from 'react';
import { 
  Check, CheckCheck, Clock, MoreVertical, Reply, 
  ThumbsUp, ThumbsDown, Copy, Forward, Trash2, 
  Edit3, Download, Eye, Heart, Bookmark, Star,
  Image, FileText, Link, Mic, Video, Calendar
} from 'lucide-react';

export default function ChatMessage({ message, isOwn = false, showAvatar = true }) {
  const [showActions, setShowActions] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showReactions, setShowReactions] = useState(false);

  // Default message data
  const defaultMessage = {
    id: 1,
    content: "Hi! I'd love to help you with your system design questions. I have 5+ years of experience at Google and have helped many students land their dream jobs. What specific areas would you like to focus on?",
    timestamp: new Date().toISOString(),
    status: 'delivered', // sent, delivered, read
    type: 'text', // text, image, file, voice, video
    sender: {
      id: 2,
      name: 'Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      isOnline: true
    },
    reactions: [
      { emoji: '👍', count: 2, users: ['user1', 'user2'] },
      { emoji: '❤️', count: 1, users: ['user3'] }
    ],
    isEdited: false,
    replyTo: null
  };

  const msg = message || defaultMessage;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent':
        return <Clock className="w-3 h-3 text-slate-400" />;
      case 'delivered':
        return <Check className="w-3 h-3 text-slate-400" />;
      case 'read':
        return <CheckCheck className="w-3 h-3 text-blue-500" />;
      default:
        return null;
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const reactions = ['👍', '❤️', '😊', '🎉', '🚀', '🔥'];

  const renderMessageContent = () => {
    switch (msg.type) {
      case 'image':
        return (
          <div className="relative">
            <img 
              src={msg.content} 
              alt="Shared image" 
              className="max-w-xs rounded-lg shadow-sm"
            />
            <button className="absolute top-2 right-2 p-1.5 bg-black/20 hover:bg-black/30 rounded-full transition-all">
              <Download className="w-4 h-4 text-white" />
            </button>
          </div>
        );
      
      case 'file':
        return (
          <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg border">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-slate-800">{msg.fileName || 'Document.pdf'}</p>
              <p className="text-sm text-slate-500">{msg.fileSize || '2.4 MB'}</p>
            </div>
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
              <Download className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        );
      
      case 'voice':
        return (
          <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
            <button className="p-2 bg-blue-100 hover:bg-blue-200 rounded-full transition-all">
              <Mic className="w-4 h-4 text-blue-600" />
            </button>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-slate-200 rounded-full h-1">
                  <div className="w-1/3 bg-blue-500 h-1 rounded-full"></div>
                </div>
                <span className="text-sm text-slate-600">0:45</span>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div>
            {msg.replyTo && (
              <div className="mb-2 p-2 bg-slate-100 border-l-2 border-blue-500 rounded">
                <p className="text-xs text-slate-500 mb-1">Replying to {msg.replyTo.sender}</p>
                <p className="text-sm text-slate-600 truncate">{msg.replyTo.content}</p>
              </div>
            )}
            <p className="text-slate-800 leading-relaxed">{msg.content}</p>
            {msg.isEdited && (
              <span className="text-xs text-slate-400 italic ml-2">(edited)</span>
            )}
          </div>
        );
    }
  };

  return (
    <div className={`flex items-end space-x-3 mb-4 group ${isOwn ? 'flex-row-reverse space-x-reverse' : ''}`}>
      {/* Avatar */}
      {showAvatar && !isOwn && (
        <div className="relative">
          <img
            src={msg.sender.avatar}
            alt={msg.sender.name}
            className="w-8 h-8 rounded-full object-cover shadow-sm"
          />
          {msg.sender.isOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          )}
        </div>
      )}

      {/* Message Container */}
      <div className={`flex flex-col max-w-xs lg:max-w-md ${isOwn ? 'items-end' : 'items-start'}`}>
        {/* Sender Name */}
        {!isOwn && showAvatar && (
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-sm font-medium text-slate-700">{msg.sender.name}</span>
            <span className="text-xs text-slate-400">{formatTime(msg.timestamp)}</span>
          </div>
        )}

        {/* Message Bubble */}
        <div
          className={`relative px-4 py-3 rounded-2xl shadow-sm transition-all duration-200 ${
            isOwn
              ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-md'
              : 'bg-white border border-slate-200 text-slate-800 rounded-bl-md hover:shadow-md'
          }`}
          onMouseEnter={() => setShowActions(true)}
          onMouseLeave={() => setShowActions(false)}
        >
          {renderMessageContent()}

          {/* Message Actions */}
          {showActions && (
            <div className={`absolute top-0 flex items-center space-x-1 transition-all duration-200 ${
              isOwn ? '-left-20' : '-right-20'
            }`}>
              <button
                onClick={() => setShowReactions(!showReactions)}
                className="p-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-full shadow-sm transition-all"
              >
                <Heart className="w-3 h-3 text-slate-600" />
              </button>
              <button className="p-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-full shadow-sm transition-all">
                <Reply className="w-3 h-3 text-slate-600" />
              </button>
              <button className="p-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-full shadow-sm transition-all">
                <MoreVertical className="w-3 h-3 text-slate-600" />
              </button>
            </div>
          )}

          {/* Reaction Picker */}
          {showReactions && (
            <div className={`absolute top-full mt-2 flex items-center space-x-1 bg-white border border-slate-200 rounded-full px-2 py-1 shadow-lg z-10 ${
              isOwn ? 'right-0' : 'left-0'
            }`}>
              {reactions.map((emoji) => (
                <button
                  key={emoji}
                  className="hover:bg-slate-100 rounded-full p-1 transition-all text-lg"
                  onClick={() => {
                    // Handle reaction
                    setShowReactions(false);
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Message Footer */}
        <div className={`flex items-center space-x-2 mt-1 ${isOwn ? 'flex-row-reverse' : ''}`}>
          {/* Reactions */}
          {msg.reactions && msg.reactions.length > 0 && (
            <div className="flex items-center space-x-1">
              {msg.reactions.map((reaction, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-1 bg-slate-100 hover:bg-slate-200 rounded-full px-2 py-0.5 cursor-pointer transition-all"
                >
                  <span className="text-sm">{reaction.emoji}</span>
                  <span className="text-xs text-slate-600">{reaction.count}</span>
                </div>
              ))}
            </div>
          )}

          {/* Timestamp and Status */}
          {isOwn && (
            <div className="flex items-center space-x-1">
              <span className="text-xs text-slate-400">{formatTime(msg.timestamp)}</span>
              {getStatusIcon(msg.status)}
            </div>
          )}
        </div>
      </div>

      {/* Own Message Avatar Placeholder */}
      {isOwn && showAvatar && <div className="w-8"></div>}
    </div>
  );
}

// Example usage component
export function ChatMessageExample() {
  const messages = [
    {
      id: 1,
      content: "Hi! I'd love to help you with system design questions. What specific areas would you like to focus on?",
      timestamp: new Date(Date.now() - 300000).toISOString(),
      status: 'read',
      type: 'text',
      sender: {
        id: 2,
        name: 'Priya Sharma',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        isOnline: true
      },
      reactions: [{ emoji: '👍', count: 1, users: ['user1'] }]
    },
    {
      id: 2,
      content: "Thanks for reaching out! I'm particularly interested in learning about microservices architecture and how to design scalable systems.",
      timestamp: new Date(Date.now() - 240000).toISOString(),
      status: 'delivered',
      type: 'text',
      sender: {
        id: 1,
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        isOnline: true
      }
    },
    {
      id: 3,
      content: 'Perfect! Let me share a comprehensive guide on microservices design patterns.',
      timestamp: new Date(Date.now() - 180000).toISOString(),
      status: 'read',
      type: 'file',
      fileName: 'Microservices_Design_Guide.pdf',
      fileSize: '3.2 MB',
      sender: {
        id: 2,
        name: 'Priya Sharma',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        isOnline: true
      }
    }
  ];

  return (
    <div className="max-w-2xl mx-auto p-6 bg-slate-50 min-h-96">
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Chat Messages</h3>
        <div className="space-y-2">
          {messages.map((msg, index) => (
            <ChatMessage 
              key={msg.id} 
              message={msg} 
              isOwn={msg.sender.id === 1}
              showAvatar={index === 0 || messages[index-1].sender.id !== msg.sender.id}
            />
          ))}
        </div>
        
        {/* Typing Indicator */}
        <div className="flex items-center space-x-3 mt-4">
          <img
            src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face"
            alt="Typing"
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex items-center space-x-1 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
            <span className="text-sm text-slate-500 ml-2">Priya is typing...</span>
          </div>
        </div>
      </div>
    </div>
  );

  export default ChatMessageExample
}


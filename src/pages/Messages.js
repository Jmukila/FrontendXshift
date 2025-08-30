import React, { useState, useEffect } from 'react';
import { FaSearch, FaPaperPlane, FaEllipsisH } from 'react-icons/fa';
import './Messages.css';

const Messages = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock conversations - replace with actual API call
    const mockConversations = [
      {
        id: 1,
        user: {
          name: 'John Doe',
          username: 'johndoe',
          profileImage: 'https://via.placeholder.com/48/1da1f2/ffffff?text=JD',
          online: true
        },
        lastMessage: 'Hey! How is the Twitter clone coming along?',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        unreadCount: 2
      },
      {
        id: 2,
        user: {
          name: 'Jane Smith',
          username: 'janesmith',
          profileImage: 'https://via.placeholder.com/48/e91e63/ffffff?text=JS',
          online: false
        },
        lastMessage: 'The UI looks amazing! Great work on the design.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        unreadCount: 0
      },
      {
        id: 3,
        user: {
          name: 'Mike Johnson',
          username: 'mikejohnson',
          profileImage: 'https://via.placeholder.com/48/4caf50/ffffff?text=MJ',
          online: true
        },
        lastMessage: 'Can you add dark mode support?',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        unreadCount: 1
      }
    ];

    setTimeout(() => {
      setConversations(mockConversations);
      setLoading(false);
    }, 1000);
  }, []);

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) {
      return 'now';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes}m`;
    } else if (diffInMinutes < 1440) {
      const diffInHours = Math.floor(diffInMinutes / 60);
      return `${diffInHours}h`;
    } else {
      const diffInDays = Math.floor(diffInMinutes / 1440);
      return `${diffInDays}d`;
    }
  };

  if (loading) {
    return (
      <div className="messages-page">
        <div className="page-header">
          <h1>Messages</h1>
        </div>
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="messages-page">
      <div className="page-header">
        <h1>Messages</h1>
      </div>

      <div className="messages-container">
        <div className="conversations-list">
          <div className="search-section">
            <div className="search-input-wrapper">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search Direct Messages"
                className="search-input"
              />
            </div>
          </div>

          <div className="conversations">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`conversation-item ${selectedConversation?.id === conversation.id ? 'active' : ''}`}
                onClick={() => setSelectedConversation(conversation)}
              >
                <div className="conversation-avatar">
                  <img
                    src={conversation.user.profileImage}
                    alt={conversation.user.name}
                    className="avatar-image"
                  />
                  {conversation.user.online && (
                    <div className="online-indicator"></div>
                  )}
                </div>
                
                <div className="conversation-content">
                  <div className="conversation-header">
                    <div className="user-info">
                      <span className="user-name">{conversation.user.name}</span>
                      <span className="user-username">@{conversation.user.username}</span>
                    </div>
                    <div className="conversation-meta">
                      <span className="timestamp">{formatTimestamp(conversation.timestamp)}</span>
                      {conversation.unreadCount > 0 && (
                        <span className="unread-badge">{conversation.unreadCount}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="last-message">
                    {conversation.lastMessage}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="messages-content">
          {selectedConversation ? (
            <div className="conversation-view">
              <div className="conversation-header">
                <div className="conversation-user">
                  <img
                    src={selectedConversation.user.profileImage}
                    alt={selectedConversation.user.name}
                    className="user-avatar"
                  />
                  <div className="user-details">
                    <div className="user-name">{selectedConversation.user.name}</div>
                    <div className="user-status">
                      {selectedConversation.user.online ? 'Active now' : 'Offline'}
                    </div>
                  </div>
                </div>
                <button className="more-options">
                  <FaEllipsisH />
                </button>
              </div>

              <div className="messages-list">
                <div className="empty-messages">
                  <p>No messages yet</p>
                  <span>Send a message to start the conversation!</span>
                </div>
              </div>

              <div className="message-input">
                <input
                  type="text"
                  placeholder="Start a new message"
                  className="input-field"
                />
                <button className="send-btn">
                  <FaPaperPlane />
                </button>
              </div>
            </div>
          ) : (
            <div className="no-conversation">
              <div className="no-conversation-content">
                <h2>Your Messages</h2>
                <p>Send private messages to a friend</p>
                <button className="new-message-btn">New Message</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;

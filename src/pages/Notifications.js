import React, { useState, useEffect } from 'react';
import { FaBell, FaHeart, FaRetweet, FaComment, FaUserPlus } from 'react-icons/fa';
import './Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    // Mock notifications - replace with actual API call
    const mockNotifications = [
      {
        id: 1,
        type: 'like',
        user: {
          name: 'John Doe',
          username: 'johndoe',
          profileImage: 'https://via.placeholder.com/48/1da1f2/ffffff?text=JD'
        },
        tweet: {
          content: 'Just launched our new Twitter clone! 🚀 What do you think? #React #JavaScript #WebDev'
        },
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        read: false
      },
      {
        id: 2,
        type: 'retweet',
        user: {
          name: 'Jane Smith',
          username: 'janesmith',
          profileImage: 'https://via.placeholder.com/48/e91e63/ffffff?text=JS'
        },
        tweet: {
          content: 'Building with React is such a joy! The component-based architecture makes everything so modular and maintainable.'
        },
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        read: false
      },
      {
        id: 3,
        type: 'reply',
        user: {
          name: 'Mike Johnson',
          username: 'mikejohnson',
          profileImage: 'https://via.placeholder.com/48/4caf50/ffffff?text=MJ'
        },
        tweet: {
          content: 'This is amazing! Great work on the UI design.'
        },
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        read: true
      },
      {
        id: 4,
        type: 'follow',
        user: {
          name: 'Sarah Wilson',
          username: 'sarahwilson',
          profileImage: 'https://via.placeholder.com/48/ff9800/ffffff?text=SW'
        },
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        read: true
      },
      {
        id: 5,
        type: 'like',
        user: {
          name: 'Alex Brown',
          username: 'alexbrown',
          profileImage: 'https://via.placeholder.com/48/9c27b0/ffffff?text=AB'
        },
        tweet: {
          content: 'Check out this amazing sunset! 🌅'
        },
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        read: true
      }
    ];

    setTimeout(() => {
      setNotifications(mockNotifications);
      setLoading(false);
    }, 1000);
  }, []);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return <FaHeart className="notification-icon like" />;
      case 'retweet':
        return <FaRetweet className="notification-icon retweet" />;
      case 'reply':
        return <FaComment className="notification-icon reply" />;
      case 'follow':
        return <FaUserPlus className="notification-icon follow" />;
      default:
        return <FaBell className="notification-icon" />;
    }
  };

  const getNotificationText = (notification) => {
    switch (notification.type) {
      case 'like':
        return `liked your Tweet`;
      case 'retweet':
        return `Retweeted your Tweet`;
      case 'reply':
        return `replied to your Tweet`;
      case 'follow':
        return `followed you`;
      default:
        return 'interacted with your Tweet';
    }
  };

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

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === 'all') return true;
    if (activeTab === 'mentions') return notification.type === 'reply';
    if (activeTab === 'verified') return notification.user.verified;
    return true;
  });

  if (loading) {
    return (
      <div className="notifications-page">
        <div className="page-header">
          <h1>Notifications</h1>
        </div>
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="notifications-page">
      <div className="page-header">
        <h1>Notifications</h1>
      </div>

      <div className="notifications-tabs">
        <button
          className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All
        </button>
        <button
          className={`tab-btn ${activeTab === 'mentions' ? 'active' : ''}`}
          onClick={() => setActiveTab('mentions')}
        >
          Mentions
        </button>
        <button
          className={`tab-btn ${activeTab === 'verified' ? 'active' : ''}`}
          onClick={() => setActiveTab('verified')}
        >
          Verified
        </button>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification-item ${!notification.read ? 'unread' : ''}`}
            >
              <div className="notification-icon-wrapper">
                {getNotificationIcon(notification.type)}
              </div>
              
              <div className="notification-content">
                <div className="notification-header">
                  <img
                    src={notification.user.profileImage}
                    alt={notification.user.name}
                    className="user-avatar"
                  />
                  <div className="notification-text">
                    <span className="user-name">{notification.user.name}</span>
                    <span className="user-username">@{notification.user.username}</span>
                    <span className="action-text"> {getNotificationText(notification)}</span>
                    <span className="timestamp"> · {formatTimestamp(notification.timestamp)}</span>
                  </div>
                </div>
                
                {notification.tweet && (
                  <div className="tweet-preview">
                    {notification.tweet.content}
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <FaBell className="empty-icon" />
            <p>No notifications yet</p>
            <span>When you get notifications, they'll show up here.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;

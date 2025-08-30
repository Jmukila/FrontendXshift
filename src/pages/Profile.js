import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Tweet from '../components/Tweet';
import { FaCalendar, FaMapMarkerAlt, FaLink } from 'react-icons/fa';
import './Profile.css';

const Profile = ({ currentUser }) => {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('tweets');
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock user data - replace with actual API call
    const mockUser = {
      id: 1,
      name: 'Demo User',
      username: 'demouser',
      profileImage: 'https://via.placeholder.com/150/1da1f2/ffffff?text=DU',
      coverImage: 'https://via.placeholder.com/600x200/1da1f2/ffffff?text=Cover+Image',
      bio: 'Full-stack developer passionate about React, Node.js, and building amazing user experiences. Always learning and growing!',
      location: 'San Francisco, CA',
      website: 'https://demouser.dev',
      joinDate: 'March 2020',
      followersCount: 1234,
      followingCount: 567,
      tweetsCount: 89
    };

    // Mock tweets data - replace with actual API call
    const mockTweets = [
      {
        id: 1,
        content: "Just finished building this amazing React app! The component architecture is so clean and maintainable. #React #WebDev #JavaScript",
        author: {
          name: mockUser.name,
          username: mockUser.username,
          profileImage: mockUser.profileImage
        },
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likeCount: 24,
        retweetCount: 8,
        replyCount: 3,
        isLiked: true,
        isRetweeted: false,
        image: null
      },
      {
        id: 2,
        content: "The new ES2022 features are incredible! Optional chaining and nullish coalescing have made my code so much cleaner.",
        author: {
          name: mockUser.name,
          username: mockUser.username,
          profileImage: mockUser.profileImage
        },
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        likeCount: 18,
        retweetCount: 12,
        replyCount: 7,
        isLiked: false,
        isRetweeted: true,
        image: null
      },
      {
        id: 3,
        content: "Working on a new project using TypeScript and it's been a game-changer. The type safety alone has saved me hours of debugging!",
        author: {
          name: mockUser.name,
          username: mockUser.username,
          profileImage: mockUser.profileImage
        },
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        likeCount: 31,
        retweetCount: 15,
        replyCount: 4,
        isLiked: true,
        isRetweeted: false,
        image: "https://via.placeholder.com/600x400/1da1f2/ffffff?text=TypeScript+Project"
      }
    ];

    setTimeout(() => {
      setUser(mockUser);
      setTweets(mockTweets);
      setLoading(false);
    }, 1000);
  }, [username]);

  const handleLike = (tweetId) => {
    setTweets(tweets.map(tweet => {
      if (tweet.id === tweetId) {
        return {
          ...tweet,
          isLiked: !tweet.isLiked,
          likeCount: tweet.isLiked ? tweet.likeCount - 1 : tweet.likeCount + 1
        };
      }
      return tweet;
    }));
  };

  const handleRetweet = (tweetId) => {
    setTweets(tweets.map(tweet => {
      if (tweet.id === tweetId) {
        return {
          ...tweet,
          isRetweeted: !tweet.isRetweeted,
          retweetCount: tweet.isRetweeted ? tweet.retweetCount - 1 : tweet.retweetCount + 1
        };
      }
      return tweet;
    }));
  };

  const handleReply = (tweetId) => {
    console.log('Reply to tweet:', tweetId);
    // Implement reply functionality
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-page">
        <div className="error-message">
          <p>User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="cover-image">
          <img src={user.coverImage} alt="Cover" />
        </div>
        
        <div className="profile-info">
          <div className="profile-avatar">
            <img src={user.profileImage} alt={user.name} />
          </div>
          
          <div className="profile-details">
            <h1 className="profile-name">{user.name}</h1>
            <p className="profile-username">@{user.username}</p>
            
            {user.bio && (
              <p className="profile-bio">{user.bio}</p>
            )}
            
            <div className="profile-meta">
              {user.location && (
                <span className="meta-item">
                  <FaMapMarkerAlt />
                  {user.location}
                </span>
              )}
              
              {user.website && (
                <a href={user.website} className="meta-item" target="_blank" rel="noopener noreferrer">
                  <FaLink />
                  {user.website.replace(/^https?:\/\//, '')}
                </a>
              )}
              
              <span className="meta-item">
                <FaCalendar />
                Joined {user.joinDate}
              </span>
            </div>
            
            <div className="profile-stats">
              <span className="stat-item">
                <strong>{user.followingCount}</strong> Following
              </span>
              <span className="stat-item">
                <strong>{user.followersCount}</strong> Followers
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-tabs">
          <button 
            className={`tab-button ${activeTab === 'tweets' ? 'active' : ''}`}
            onClick={() => setActiveTab('tweets')}
          >
            Tweets
          </button>
          <button 
            className={`tab-button ${activeTab === 'liked' ? 'active' : ''}`}
            onClick={() => setActiveTab('liked')}
          >
            Liked
          </button>
          <button 
            className={`tab-button ${activeTab === 'reposted' ? 'active' : ''}`}
            onClick={() => setActiveTab('reposted')}
          >
            Reposted
          </button>
        </div>

        <div className="profile-tweets">
          {activeTab === 'tweets' && (
            <div className="tweets-list">
              {tweets.map(tweet => (
                <Tweet
                  key={tweet.id}
                  tweet={tweet}
                  currentUser={currentUser}
                  onLike={handleLike}
                  onRetweet={handleRetweet}
                  onReply={handleReply}
                />
              ))}
            </div>
          )}
          
          {activeTab === 'liked' && (
            <div className="tweets-list">
              {tweets.filter(tweet => tweet.isLiked).map(tweet => (
                <Tweet
                  key={tweet.id}
                  tweet={tweet}
                  currentUser={currentUser}
                  onLike={handleLike}
                  onRetweet={handleRetweet}
                  onReply={handleReply}
                />
              ))}
            </div>
          )}
          
          {activeTab === 'reposted' && (
            <div className="tweets-list">
              {tweets.filter(tweet => tweet.isRetweeted).map(tweet => (
                <Tweet
                  key={tweet.id}
                  tweet={tweet}
                  currentUser={currentUser}
                  onLike={handleLike}
                  onRetweet={handleRetweet}
                  onReply={handleReply}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

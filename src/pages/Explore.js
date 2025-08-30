import React, { useState, useEffect } from 'react';
import { FaSearch, FaChartLine, FaHashtag } from 'react-icons/fa';
import './Explore.css';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [trendingTopics, setTrendingTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock trending topics - replace with actual API call
    const mockTrendingTopics = [
      {
        id: 1,
        topic: 'React Development',
        tweetCount: '125K',
        category: 'Technology',
        trending: true
      },
      {
        id: 2,
        topic: 'JavaScript',
        tweetCount: '89K',
        category: 'Programming',
        trending: true
      },
      {
        id: 3,
        topic: 'Web Development',
        tweetCount: '67K',
        category: 'Technology',
        trending: false
      },
      {
        id: 4,
        topic: 'AI & Machine Learning',
        tweetCount: '234K',
        category: 'Technology',
        trending: true
      },
      {
        id: 5,
        topic: 'Startup Life',
        tweetCount: '45K',
        category: 'Business',
        trending: false
      },
      {
        id: 6,
        topic: 'Design Systems',
        tweetCount: '32K',
        category: 'Design',
        trending: false
      }
    ];

    setTimeout(() => {
      setTrendingTopics(mockTrendingTopics);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // Implement search functionality here
    }
  };

  if (loading) {
    return (
      <div className="explore-page">
        <div className="page-header">
          <h1>Explore</h1>
        </div>
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading trends...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="explore-page">
      <div className="page-header">
        <h1>Explore</h1>
      </div>

      <div className="search-section">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search Twitter"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </form>
      </div>

      <div className="trends-section">
        <h2 className="section-title">
                      <FaChartLine className="trending-icon" />
          Trends for you
        </h2>

        <div className="trends-list">
          {trendingTopics.map((topic) => (
            <div key={topic.id} className="trend-item">
              <div className="trend-category">
                {topic.category} · Trending
              </div>
              <div className="trend-topic">
                <FaHashtag className="hashtag-icon" />
                {topic.topic}
              </div>
              <div className="trend-count">
                {topic.tweetCount} Tweets
              </div>
              {topic.trending && (
                <div className="trending-badge">
                  <FaChartLine />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="suggestions-section">
        <h2 className="section-title">Who to follow</h2>
        <div className="suggestions-list">
          <div className="suggestion-item">
            <img
              src="https://via.placeholder.com/48/1da1f2/ffffff?text=JD"
              alt="Profile"
              className="suggestion-avatar"
            />
            <div className="suggestion-info">
              <div className="suggestion-name">John Doe</div>
              <div className="suggestion-username">@johndoe</div>
            </div>
            <button className="follow-btn">Follow</button>
          </div>

          <div className="suggestion-item">
            <img
              src="https://via.placeholder.com/48/e91e63/ffffff?text=JS"
              alt="Profile"
              className="suggestion-avatar"
            />
            <div className="suggestion-info">
              <div className="suggestion-name">Jane Smith</div>
              <div className="suggestion-username">@janesmith</div>
            </div>
            <button className="follow-btn">Follow</button>
          </div>

          <div className="suggestion-item">
            <img
              src="https://via.placeholder.com/48/4caf50/ffffff?text=MJ"
              alt="Profile"
              className="suggestion-avatar"
            />
            <div className="suggestion-info">
              <div className="suggestion-name">Mike Johnson</div>
              <div className="suggestion-username">@mikejohnson</div>
            </div>
            <button className="follow-btn">Follow</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;

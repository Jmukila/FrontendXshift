import React, { useState, useEffect } from 'react';
import Tweet from '../components/Tweet';
import TweetComposer from '../components/TweetComposer';
import { FaChartLine, FaHashtag } from 'react-icons/fa';
import './Home.css';

const Home = ({ currentUser }) => {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trendingTopics, setTrendingTopics] = useState([]);

  useEffect(() => {
    // Mock tweets data - replace with actual API call
    const mockTweets = [
      {
        id: 1,
        content: "Just finished building this amazing React app! The component architecture is so clean and maintainable. #React #WebDev #JavaScript",
        author: {
          name: "Sarah Johnson",
          username: "sarahdev",
          profileImage: "https://via.placeholder.com/48/e91e63/ffffff?text=SJ"
        },
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likeCount: 24,
        retweetCount: 8,
        replyCount: 3,
        isLiked: false,
        isRetweeted: false,
        image: null
      },
      {
        id: 2,
        content: "The new ES2022 features are incredible! Optional chaining and nullish coalescing have made my code so much cleaner. What's your favorite new feature?",
        author: {
          name: "Mike Chen",
          username: "mikechen",
          profileImage: "https://via.placeholder.com/48/4caf50/ffffff?text=MC"
        },
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        likeCount: 18,
        retweetCount: 12,
        replyCount: 7,
        isLiked: true,
        isRetweeted: false,
        image: null
      },
      {
        id: 3,
        content: "Working on a new project using TypeScript and it's been a game-changer. The type safety alone has saved me hours of debugging!",
        author: {
          name: "Alex Rodriguez",
          username: "alexrod",
          profileImage: "https://via.placeholder.com/48/ff9800/ffffff?text=AR"
        },
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        likeCount: 31,
        retweetCount: 15,
        replyCount: 4,
        isLiked: false,
        isRetweeted: true,
        image: "https://via.placeholder.com/600x400/1da1f2/ffffff?text=TypeScript+Project"
      },
      {
        id: 4,
        content: "CSS Grid and Flexbox have completely changed how I approach layouts. No more float hacks! What layout challenges are you facing?",
        author: {
          name: "Emma Wilson",
          username: "emmawilson",
          profileImage: "https://via.placeholder.com/48/9c27b0/ffffff?text=EW"
        },
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        likeCount: 42,
        retweetCount: 23,
        replyCount: 11,
        isLiked: false,
        isRetweeted: false,
        image: null
      },
      {
        id: 5,
        content: "Just deployed my first serverless function! AWS Lambda + API Gateway is such a powerful combination for building scalable APIs.",
        author: {
          name: "David Kim",
          username: "davidkim",
          profileImage: "https://via.placeholder.com/48/607d8b/ffffff?text=DK"
        },
        createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
        likeCount: 28,
        retweetCount: 19,
        replyCount: 6,
        isLiked: true,
        isRetweeted: false,
        image: null
      }
    ];

    // Mock trending topics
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
      }
    ];

    setTimeout(() => {
      setTweets(mockTweets);
      setTrendingTopics(mockTrendingTopics);
      setLoading(false);
    }, 1000);
  }, []);

  const handleNewTweet = (tweetData) => {
    const newTweet = {
      id: Date.now(),
      content: tweetData.content,
      author: {
        name: currentUser.name,
        username: currentUser.username,
        profileImage: currentUser.profileImage
      },
      createdAt: new Date().toISOString(),
      likeCount: 0,
      retweetCount: 0,
      replyCount: 0,
      isLiked: false,
      isRetweeted: false,
      image: tweetData.image
    };
    setTweets([newTweet, ...tweets]);
  };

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
      <div className="home-page">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading tweets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="home-main">
        <div className="home-header">
          <h1>Home</h1>
        </div>
        
        <TweetComposer onSubmit={handleNewTweet} currentUser={currentUser} />
        
        <div className="tweets-container">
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
      </div>

      <div className="home-right-sidebar">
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
    </div>
  );
};

export default Home;

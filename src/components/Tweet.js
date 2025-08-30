import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHeart, 
  FaRetweet, 
  FaComment, 
  FaShare,
  FaRegHeart
} from 'react-icons/fa';
import './Tweet.css';

const Tweet = ({ tweet, currentUser, onLike, onRetweet, onReply }) => {
  const [isLiked, setIsLiked] = useState(tweet.isLiked || false);
  const [isRetweeted, setIsRetweeted] = useState(tweet.isRetweeted || false);
  const [likeCount, setLikeCount] = useState(tweet.likeCount || 0);
  const [retweetCount, setRetweetCount] = useState(tweet.retweetCount || 0);
  const [replyCount] = useState(tweet.replyCount || 0);

  const handleLike = () => {
    if (onLike) {
      onLike(tweet.id);
    }
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleRetweet = () => {
    if (onRetweet) {
      onRetweet(tweet.id);
    }
    setIsRetweeted(!isRetweeted);
    setRetweetCount(isRetweeted ? retweetCount - 1 : retweetCount + 1);
  };

  const handleReply = () => {
    if (onReply) {
      onReply(tweet.id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d`;
    }
  };

  return (
    <div className="tweet">
      <div className="tweet-avatar">
        <img
          src={tweet.author.profileImage || 'https://via.placeholder.com/48'}
          alt={tweet.author.name}
          className="avatar-image"
        />
      </div>
      
      <div className="tweet-content">
        <div className="tweet-header">
          <Link to={`/profile/${tweet.author.username}`} className="author-name">
            {tweet.author.name}
          </Link>
          <span className="author-username">@{tweet.author.username}</span>
          <span className="tweet-date">· {formatDate(tweet.createdAt)}</span>
        </div>
        
        <div className="tweet-text">
          {tweet.content}
        </div>
        
        {tweet.image && (
          <div className="tweet-image">
            <img src={tweet.image} alt="Tweet content" />
          </div>
        )}
        
        <div className="tweet-actions">
          <button 
            className={`action-btn reply-btn ${replyCount > 0 ? 'has-count' : ''}`}
            onClick={handleReply}
          >
            <FaComment />
            {replyCount > 0 && <span className="action-count">{replyCount}</span>}
          </button>
          
          <button 
            className={`action-btn retweet-btn ${isRetweeted ? 'active' : ''} ${retweetCount > 0 ? 'has-count' : ''}`}
            onClick={handleRetweet}
          >
            <FaRetweet />
            {retweetCount > 0 && <span className="action-count">{retweetCount}</span>}
          </button>
          
          <button 
            className={`action-btn like-btn ${isLiked ? 'active' : ''} ${likeCount > 0 ? 'has-count' : ''}`}
            onClick={handleLike}
          >
            {isLiked ? <FaHeart /> : <FaRegHeart />}
            {likeCount > 0 && <span className="action-count">{likeCount}</span>}
          </button>
          
          <button className="action-btn share-btn">
            <FaShare />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tweet;

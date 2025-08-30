import React, { useState } from 'react';
import { FaImage, FaSmile } from 'react-icons/fa';
import './TweetComposer.css';

const TweetComposer = ({ currentUser, onSubmit, placeholder = "What's happening?" }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const maxCharacters = 280;
  const remainingCharacters = maxCharacters - content.length;
  const isOverLimit = remainingCharacters < 0;

  const handleContentChange = (e) => {
    const value = e.target.value;
    if (value.length <= maxCharacters) {
      setContent(value);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim() && !image) return;
    if (isOverLimit) return;
    
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append('content', content);
      if (image) {
        formData.append('image', image);
      }
      
      if (onSubmit) {
        await onSubmit(formData);
        setContent('');
        setImage(null);
        setImagePreview(null);
      }
    } catch (error) {
      console.error('Error submitting tweet:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = (content.trim() || image) && !isOverLimit && !isSubmitting;

  return (
    <div className="tweet-composer">
      <div className="composer-avatar">
        <img
          src={currentUser?.profileImage || 'https://via.placeholder.com/48'}
          alt="Profile"
          className="avatar-image"
        />
      </div>
      
      <div className="composer-content">
        <form onSubmit={handleSubmit}>
          <textarea
            className="composer-textarea"
            placeholder={placeholder}
            value={content}
            onChange={handleContentChange}
            rows="3"
            maxLength={maxCharacters}
          />
          
          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Preview" />
              <button
                type="button"
                className="remove-image-btn"
                onClick={removeImage}
              >
                ×
              </button>
            </div>
          )}
          
          <div className="composer-footer">
            <div className="composer-actions">
              <label className="image-upload-btn">
                <FaImage />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
              </label>
              
              <button type="button" className="emoji-btn">
                <FaSmile />
              </button>
            </div>
            
            <div className="composer-submit">
              <div className="character-count">
                <span className={isOverLimit ? 'over-limit' : ''}>
                  {remainingCharacters}
                </span>
              </div>
              
              <button
                type="submit"
                className={`submit-btn ${canSubmit ? 'enabled' : 'disabled'}`}
                disabled={!canSubmit}
              >
                {isSubmitting ? 'Posting...' : 'Tweet'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TweetComposer;

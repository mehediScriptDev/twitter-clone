import { Avatar } from '@material-ui/core';
import React, { forwardRef, useState } from 'react';
import './Post.css';
import VerifiedUserIcon from '@material-ui/icons/VerifiedUser';
import ChatBubbleOutlineIcon from '@material-ui/icons/ChatBubbleOutline';
import ReportIcon from '@material-ui/icons/Report';
import FavoriteBorderIcon from '@material-ui/icons/FavoriteBorder';
import PublishIcon from '@material-ui/icons/Publish';

const Post = forwardRef(
  ({ displayName, username, verified, text, image, avatar, timestamp }, ref) => {
    const [reply, setReply] = useState("");

    const handleReplySubmit = (e) => {
      e.preventDefault();
      alert(`Reply submitted: ${reply}`);
      setReply("");
    };

    return (
      <div className="post" ref={ref}>
        <div className="post__avatar">
          <Avatar src={avatar} alt={`${displayName}'s avatar`} />
        </div>
        <div className="post__body">
          <div className="post__header">
            <div className="post__headerText">
              <h3>
                {displayName}{' '}
                <span className="post__headerSeecial">
                  {verified && <VerifiedUserIcon className="post__badge" />}
                  @{username}
                </span>
              </h3>
              <p className="post__timestamp">
                {timestamp ? new Date(timestamp).toLocaleString() : "Just now"}
              </p>
            </div>
            <div className="post__headerDescription">
              <p>{text || 'No content provided.'}</p>
            </div>
          </div>

          {image && <img className="post__image" src={image} alt="Post content" />}

          <div className="post__Footer">
            <ChatBubbleOutlineIcon fontSize="small" />
            <ReportIcon fontSize="small" />
            <FavoriteBorderIcon fontSize="small" />
            <PublishIcon fontSize="small" />
          </div>

          <form className="post__replyForm" onSubmit={handleReplySubmit}>
            <input
              className="post__replyInput"
              type="text"
              placeholder="Reply to this post..."
              value={reply}
              onChange={(e) => setReply(e.target.value)}
            />
            <button type="submit" className="post__replyButton">Reply</button>
          </form>
        </div>
      </div>
    );
  }
);

export default Post;

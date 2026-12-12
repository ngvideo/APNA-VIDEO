import { useState } from "react";
import "./Shorts.css";

// 10-second demo videos (clips are short, ideal for shorts format)
const SHORTS = [
  {
    id: 1,
    title: "Beautiful Flowers 🌸 | Nature Shorts",
    channel: "Nature World",
    views: "12.5K",
    likes: "1.2K",
    description: "Enjoy these beautiful flowers and peaceful nature views! 🌿",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: 2,
    title: "Big Buck Bunny 🐰",
    channel: "Animation Studio",
    views: "25K",
    likes: "2.5K",
    description: "Enjoy this fun animated demo video!",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  },
  {
    id: 3,
    title: "For Bigger Escapes 🌍",
    channel: "Travel World",
    views: "18K",
    likes: "1.8K",
    description: "Explore something different with this short video.",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
  {
    id: 4,
    title: "For Bigger Joy 😎",
    channel: "Entertainment Hub",
    views: "15K",
    likes: "1.5K",
    description: "Enjoy this entertaining short video!",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  },
  {
    id: 5,
    title: "For Bigger Blazes 🔥",
    channel: "Action Clips",
    views: "21K",
    likes: "2.1K",
    description: "Enjoy another exciting short sample video.",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    id: 6,
    title: "For Bigger Meltdowns 🎥",
    channel: "Movie Clips",
    views: "7.8K",
    likes: "780",
    description: "Watch this short demo video from the sample collection.",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  },
  {
    id: 7,
    title: "Sintel Short 🎬",
    channel: "Creative Videos",
    views: "6.2K",
    likes: "620",
    description: "A creative animated short video for your entertainment.",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  },
  {
    id: 8,
    title: "Subaru Outback 🚗",
    channel: "Auto World",
    views: "9.5K",
    likes: "870",
    description: "A short clip for car enthusiasts!",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  },
  {
    id: 9,
    title: "Tears of Steel 🤖",
    channel: "Sci-Fi Hub",
    views: "11K",
    likes: "1.1K",
    description: "A sci-fi short clip demo.",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  },
  {
    id: 10,
    title: "Volkswagen GTI 🏁",
    channel: "Auto World",
    views: "8.4K",
    likes: "950",
    description: "A short automotive demo video.",
    src: "https://storage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
  },
];

function ShortCard({ video }) {
  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([
    { id: 1, user: "Nature Lover", text: "Amazing video! ❤️" },
    { id: 2, user: "Video Fan", text: "Love this one! 🔥" },
  ]);
  const [videoError, setVideoError] = useState(false);

  const shareVideo = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: video.title,
          text: video.description,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Unable to share video:", error);
      }
    }
  };

  const addComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setComments((prev) => [
      ...prev,
      { id: Date.now(), user: "You", text: comment.trim() },
    ]);
    setComment("");
  };

  const deleteComment = (id) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <article className="apv-short-card">
      <div className="apv-short-video-wrapper">
        {!videoError ? (
          <video
            className="apv-short-video"
            src={video.src}
            poster={`https://picsum.photos/seed/${video.id}/540/960`}
            controls
            playsInline
            loop
            muted
            preload="metadata"
            onError={() => setVideoError(true)}
          />
        ) : (
          <div className="apv-short-video-error">
            <p>Unable to load this video.</p>
            <button onClick={() => setVideoError(false)}>Try Again</button>
          </div>
        )}

        {/* GRADIENT OVERLAY (glass feel) */}
        <div className="apv-short-overlay" />

        {/* DETAILS */}
        <div className="apv-short-details">
          <h3>{video.title}</h3>

          <div className="apv-short-channel">
            <div className="apv-short-avatar">
              {video.channel.charAt(0)}
            </div>
            <span>{video.channel}</span>
            <button
              type="button"
              className={`apv-follow-btn ${following ? "following" : ""}`}
              onClick={() => setFollowing(!following)}
            >
              {following ? "Following" : "Follow"}
            </button>
          </div>

          <p>{video.description}</p>
          <span className="apv-short-views">{video.views} views</span>
        </div>

        {/* ACTIONS */}
        <div className="apv-short-actions">
          <button
            type="button"
            onClick={() => setLiked(!liked)}
            className={`apv-action-btn ${liked ? "liked" : ""}`}
            aria-label="Like"
          >
            <span className="apv-action-icon">
              {liked ? "❤️" : "🤍"}
            </span>
            <small>{liked ? "Liked" : video.likes}</small>
          </button>

          <button
            type="button"
            className="apv-action-btn"
            onClick={() => setCommentsOpen(!commentsOpen)}
            aria-label="Comments"
          >
            <span className="apv-action-icon">💬</span>
            <small>{comments.length}</small>
          </button>

          <button
            type="button"
            className="apv-action-btn"
            onClick={shareVideo}
            aria-label="Share"
          >
            <span className="apv-action-icon">↗️</span>
            <small>Share</small>
          </button>
        </div>

        {/* COMMENTS SHEET (glassy) */}
        {commentsOpen && (
          <div className="apv-short-comments">
            <div className="apv-comments-drag" />
            <div className="apv-comments-header">
              <h3>Comments ({comments.length})</h3>
              <button
                type="button"
                className="apv-short-comments-close"
                onClick={() => setCommentsOpen(false)}
                aria-label="Close comments"
              >
                ✕
              </button>
            </div>

            <form onSubmit={addComment} className="apv-comment-form">
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
              />
              <button type="submit" disabled={!comment.trim()}>
                Post
              </button>
            </form>

            <div className="apv-comments-list">
              {comments.length === 0 && (
                <p className="apv-no-comments">No comments yet.</p>
              )}
              {comments.map((item) => (
                <div className="apv-comment" key={item.id}>
                  <div className="apv-comment-avatar">
                    {item.user.charAt(0).toUpperCase()}
                  </div>
                  <div className="apv-comment-body">
                    <strong>{item.user}</strong>
                    <p>{item.text}</p>
                  </div>
                  <button
                    className="apv-comment-delete"
                    onClick={() => deleteComment(item.id)}
                    aria-label="Delete comment"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Shorts() {
  return (
    <section className="apv-shorts-page">
      <header className="apv-shorts-header">
        <h1>Shorts</h1>
        <p>Watch, like and share short videos</p>
      </header>

      <div className="apv-shorts-feed">
        {SHORTS.map((video) => (
          <ShortCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}
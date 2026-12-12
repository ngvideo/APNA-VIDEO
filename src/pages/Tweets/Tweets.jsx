
import { useState } from "react";
import "./Tweets.css";

const POSTS = [
  {
    id: 1,
    username: "Apna Video",
    handle: "@apnavideo",
    date: "12 Dec 2026",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200",
    title: "Enjoy the beauty of nature 🌿",
    description: `Nature has a beautiful way of making our lives peaceful and refreshing. Sometimes, we become so busy with our daily work that we forget to enjoy the little things around us. A beautiful sunrise, fresh green trees, colourful flowers and the sound of birds can make an ordinary day feel special.

Take a moment to enjoy the beauty of the world around you. Every new morning brings a new opportunity to learn something, improve yourself and move closer to your dreams. Stay positive, keep working hard and never stop believing in your abilities.

Life is not always about big achievements. Sometimes, happiness is found in small moments, simple experiences and the people who make us smile. Be thankful for what you have and keep creating beautiful memories.

Share this post with someone who loves nature and peaceful moments. Follow Apna Video for more interesting posts, videos, creative content and daily inspiration. 🌿✨`,
  },
  {
    id: 2,
    username: "Travel World",
    handle: "@travelworld",
    date: "12 Dec 2026",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    title: "Explore the world 🌍",
    description: `Travel is one of the best ways to discover new places, meet different people and experience different cultures. Every journey gives us a new story and a new memory to keep forever.

Sometimes, all we need is a break from our busy routine. A beautiful mountain view, a peaceful beach or a long road journey can refresh our minds and make us feel alive again.

Do not wait for the perfect time to explore the world. Start with small trips, enjoy every moment and collect memories instead of things. The world is full of beautiful places waiting to be discovered.

Keep exploring, keep travelling and never stop enjoying your journey. Which place would you love to visit next? ✈️🌄`,
  },
  {
    id: 3,
    username: "Motivation Daily",
    handle: "@motivationdaily",
    date: "12 Dec 2026",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1200",
    title: "Believe in yourself 💪",
    description: `Success does not happen in one day. It comes from small efforts, regular practice and the courage to continue even when things become difficult.

Never compare your journey with someone else's journey. Everyone has a different starting point, different challenges and different opportunities. Focus on your own improvement and celebrate every small achievement.

There will be days when you feel tired or disappointed. Do not let those moments decide your future. Learn from your mistakes, improve your skills and take another step forward.

Remember that consistency is more important than perfection. Keep working on your dreams and trust the process. Your hard work today can create a better tomorrow. 🔥`,
  },
  {
    id: 4,
    username: "Food Lovers",
    handle: "@foodlovers",
    date: "11 Dec 2026",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200",
    title: "Good food, good mood 🍽️",
    description: `Food is more than something we eat every day. It brings people together, creates memories and gives us an opportunity to explore different flavours and cultures.

From homemade meals to delicious street food, every dish has its own taste and story. Trying new recipes can also be a fun way to learn something different and share happiness with family and friends.

Enjoy your favourite meals, appreciate the effort behind every dish and remember to maintain a balanced lifestyle. Good food and good company can make an ordinary day special.

Tell us about your favourite food in the comments. What would you choose today? 😋`,
  },
  {
    id: 5,
    username: "Photography Hub",
    handle: "@photographyhub",
    date: "11 Dec 2026",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    title: "Capture beautiful moments 📸",
    description: `Photography helps us save special moments and see the world from a different perspective. A simple photograph can tell a beautiful story without using any words.

You do not always need an expensive camera to capture something amazing. Sometimes, a mobile phone and a creative mind are enough to create memorable pictures.

Try different angles, explore natural lighting and pay attention to small details around you. Practice regularly and experiment with new ideas to improve your photography skills.

Every picture has a story. Keep capturing moments, keep learning and let your creativity grow. Which type of photography do you enjoy the most?`,
  },
  {
    id: 6,
    username: "Technology Today",
    handle: "@technologytoday",
    date: "11 Dec 2026",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
    title: "Technology is changing our world 💻",
    description: `Technology has become an important part of our everyday lives. From smartphones and computers to artificial intelligence and cloud computing, new innovations are changing the way we learn, communicate and work.

Learning technology can create many opportunities for students and professionals. Even small steps like understanding programming, exploring new tools and building personal projects can help improve practical knowledge.

The future will bring new challenges and exciting possibilities. Keep learning, stay curious and use technology to solve real-world problems.

Which technology are you most excited to learn about? Share your thoughts with us. 🚀`,
  },
  {
    id: 7,
    username: "Fitness Club",
    handle: "@fitnessclub",
    date: "10 Dec 2026",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200",
    title: "Small steps, strong results 🏋️",
    description: `A healthy lifestyle begins with simple daily habits. Regular exercise, balanced meals, proper sleep and enough water can make a positive difference in your everyday routine.

You do not need to start with difficult workouts. Begin with activities that match your fitness level and slowly increase your effort as you become stronger and more confident.

Consistency matters more than doing everything perfectly. Give your body enough time to recover and celebrate your progress along the way.

Your health is an important investment. Start today, stay consistent and keep moving towards a healthier lifestyle. 💪`,
  },
  {
    id: 8,
    username: "Art & Creativity",
    handle: "@artcreativity",
    date: "10 Dec 2026",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200",
    title: "Let your creativity shine 🎨",
    description: `Creativity gives us the freedom to express our thoughts, emotions and imagination. Art can take many forms, including painting, drawing, photography, writing, design and digital creation.

You do not need to be perfect when you start something new. Experiment with colours, try different techniques and allow yourself to make mistakes. Every attempt teaches you something useful.

Sometimes, the best ideas come when we simply give ourselves time to explore. Keep creating, stay inspired and never be afraid to try something different.

Your imagination has no limits. What creative skill would you like to learn? ✨`,
  },
  {
    id: 9,
    username: "Music Vibes",
    handle: "@musicvibes",
    date: "10 Dec 2026",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200",
    title: "Feel the rhythm 🎵",
    description: `Music has a special way of connecting people and expressing emotions. A favourite song can improve our mood, bring back memories and make ordinary moments more enjoyable.

Different people enjoy different styles of music. Some love energetic songs, while others prefer peaceful melodies or instrumental music. Every style has something unique to offer.

Take some time to enjoy your favourite music, discover new artists and share your favourite songs with friends. Music can make a simple day feel more special.

What song are you listening to today? Let us know in the comments. 🎧`,
  },
  {
    id: 10,
    username: "Success Stories",
    handle: "@successstories",
    date: "09 Dec 2026",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200",
    title: "Your future starts today 🚀",
    description: `Every successful journey begins with a decision to take the first step. You may not have all the answers today, but you can always start learning, improving and building better habits.

Set clear goals, divide them into smaller tasks and focus on completing one task at a time. Do not allow fear of failure to stop you from trying something new.

There will be challenges along the way, but every experience can teach you something valuable. Stay patient, stay focused and keep improving yourself.

Your future is shaped by the choices you make today. Start now and keep moving forward. 🌟`,
  },
];

function Icon({ name, filled = false }) {
  const paths = {
    like: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />,
    comment: <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />,
    share: <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.7 10.7l6.6-4.4M8.7 13.3l6.6 4.4" />
    </>,
    save: <path d="M6 3h12v18l-6-4-6 4V3z" />,
    menu: <>
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
    </>,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function TweetCard({
  post,
  liked,
  saved,
  expanded,
  showComments,
  showMenu,
  comments,
  onLike,
  onSave,
  onExpand,
  onComments,
  onMenu,
  onAddComment,
  onShare,
}) {
  const [comment, setComment] = useState("");

  const submitComment = (event) => {
    event.preventDefault();
    if (!comment.trim()) return;

    onAddComment(post.id, comment.trim());
    setComment("");
  };

  return (
    <article className="apv-tweet-card">

      {/* USER HEADER */}
      <div className="apv-tweet-user">
        <div className="apv-tweet-user-info">
          <div className="apv-tweet-avatar">
            {post.username.charAt(0)}
          </div>

          <div className="apv-tweet-user-details">
            <h3>{post.username}</h3>
            <span>{post.handle} · {post.date}</span>
          </div>
        </div>

        <div className="apv-tweet-menu-wrapper">
          <button
            className="apv-tweet-menu-button"
            onClick={() => onMenu(post.id)}
            aria-label="Post menu"
          >
            <Icon name="menu" />
          </button>

          {showMenu && (
            <div className="apv-tweet-menu">
              <button onClick={() => onMenu(post.id)}>
                Report post
              </button>
              <button onClick={() => onMenu(post.id)}>
                Hide post
              </button>
              <button onClick={() => onMenu(post.id)}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* TITLE AND DESCRIPTION */}
      <div className="apv-tweet-description">
        <h4 className="apv-tweet-post-title">{post.title}</h4>

        <p className={!expanded ? "apv-tweet-text collapsed" : "apv-tweet-text"}>
          {post.description}
        </p>

        <button
          className="apv-tweet-more"
          onClick={() => onExpand(post.id)}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      </div>

      {/* POST IMAGE */}
      <div className="apv-tweet-image-wrapper">
        <img
          className="apv-tweet-image"
          src={post.image}
          alt={post.title}
          loading="lazy"
        />
      </div>

      {/* POST STATS */}
      <div className="apv-tweet-stats">
        <span>{liked ? "1,251" : "1,250"} likes</span>
        <button onClick={() => onComments(post.id)}>
          {comments.length} comments
        </button>
      </div>

      {/* ACTION BUTTONS */}
      <div className="apv-tweet-actions">
        <button
          className={`apv-tweet-action ${liked ? "liked" : ""}`}
          onClick={() => onLike(post.id)}
        >
          <Icon name="like" filled={liked} />
          <span>{liked ? "Liked" : "Like"}</span>
        </button>

        <button
          className={`apv-tweet-action ${showComments ? "selected" : ""}`}
          onClick={() => onComments(post.id)}
        >
          <Icon name="comment" />
          <span>Comment</span>
        </button>

        <button
          className="apv-tweet-action"
          onClick={() => onShare(post)}
        >
          <Icon name="share" />
          <span>Share</span>
        </button>

        <button
          className={`apv-tweet-action ${saved ? "saved" : ""}`}
          onClick={() => onSave(post.id)}
        >
          <Icon name="save" filled={saved} />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>

      {/* COMMENTS */}
      {showComments && (
        <div className="apv-tweet-comments">
          <form
            className="apv-tweet-comment-form"
            onSubmit={submitComment}
          >
            <input
              type="text"
              placeholder="Write a comment..."
              value={comment}
              onChange={(event) => setComment(event.target.value)}
            />
            <button type="submit" disabled={!comment.trim()}>
              Post
            </button>
          </form>

          {comments.map((item) => (
            <div className="apv-tweet-comment" key={item.id}>
              <div className="apv-tweet-comment-avatar">Y</div>
              <div>
                <strong>You</strong>
                <p>{item.text}</p>
              </div>
            </div>
          ))}

          {comments.length === 0 && (
            <p className="apv-tweet-no-comments">
              No comments yet. Be the first to comment!
            </p>
          )}
        </div>
      )}
    </article>
  );
}

export default function Tweets() {
  const [likes, setLikes] = useState({});
  const [saves, setSaves] = useState({});
  const [expanded, setExpanded] = useState({});
  const [commentOpen, setCommentOpen] = useState({});
  const [menus, setMenus] = useState({});
  const [comments, setComments] = useState({});

  const toggle = (setter, id) => {
    setter((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  const addComment = (id, text) => {
    setComments((previous) => ({
      ...previous,
      [id]: [
        ...(previous[id] || []),
        { id: Date.now(), text },
      ],
    }));
  };

  const sharePost = async (post) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: post.title,
          text: post.description,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Post link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share this post.");
      }
    }
  };

  return (
    <main className="apv-tweets-page">

      {/* PAGE HEADER */}
      <header className="apv-tweets-heading">
        <h1>Tweets</h1>
        <p>Share your thoughts and explore posts.</p>
      </header>

      {/* TEN POSTS */}
      <div className="apv-tweets-feed">
        {POSTS.map((post) => (
          <TweetCard
            key={post.id}
            post={post}
            liked={!!likes[post.id]}
            saved={!!saves[post.id]}
            expanded={!!expanded[post.id]}
            showComments={!!commentOpen[post.id]}
            showMenu={!!menus[post.id]}
            comments={comments[post.id] || []}
            onLike={(id) => toggle(setLikes, id)}
            onSave={(id) => toggle(setSaves, id)}
            onExpand={(id) => toggle(setExpanded, id)}
            onComments={(id) => toggle(setCommentOpen, id)}
            onMenu={(id) => toggle(setMenus, id)}
            onAddComment={addComment}
            onShare={sharePost}
          />
        ))}
      </div>

    </main>
  );
}

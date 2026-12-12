import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./PlayVideo.css";

// Demo video collection
// Replace the demo thumbnail and video paths with your own files later.
const VIDEO_LIBRARY = [
  {
    id: 1,
    title: "Beautiful Flowers | Nature Demo Video",
    channel: "Apna Video",
    views: "12.5K",
    date: "10 Dec 2026",
    time: "10:30 PM",
    duration: "00:30",
    thumbnail: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
    src: "/videos/demo-video.mp4",
    description: 
      "Welcome to APNA-VIDEO! Watch and enjoy amazing videos from our community. ",
  },
  {
    id: 2,
    title: "Amazing Nature and Beautiful Views",
    channel: "Nature World",
    views: "8.2K",
    date: "09 Dec 2026",
    time: "06:30 PM",
    duration: "00:30",
    thumbnail: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
    src: "/videos/demo-video.mp4",
    description: "Enjoy beautiful nature scenes and relaxing views .",
  },
  {
    id: 3,
    title: "Relaxing Video | Peaceful Moments",
    channel: "Relax Zone",
    views: "5.4K",
    date: "08 Dec 2026",
    time: "04:15 PM",
    duration: "00:30",
    thumbnail: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
    src: "/videos/demo-video.mp4",
    description: "Take a break and enjoy these peaceful moments.",
  },
  {
    id: 4,
    title: "Beautiful Garden and Flowers",
    channel: "Garden Life",
    views: "3.1K",
    date: "07 Dec 2026",
    time: "11:00 AM",
    duration: "00:30",
    thumbnail: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
    src: "/videos/demo-video.mp4",
    description: "Explore a beautiful garden full of flowers.",
  },
];

export default function PlayVideo() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const selectedVideo = location.state?.video;

  // Use the selected video or find it in the demo collection.
  const video =
    selectedVideo?.id === Number(id)
      ? selectedVideo
      : VIDEO_LIBRARY.find((item) => item.id === Number(id));

  // Hide the currently playing video from recommendations.
  const recommendedVideos = VIDEO_LIBRARY.filter(
    (item) => item.id !== video?.id,
  );

  const openRecommendedVideo = (recommendedVideo) => {
    navigate(`/watch/${recommendedVideo.id}`, {
      state: { video: recommendedVideo },
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!video) {
    return (
      <div className="apv-watch-not-found">
        <h2>Video Not Found</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <main className="apv-watch-page">
      {/* TOP NAVIGATION */}
      <div className="apv-watch-header">
        <button className="apv-watch-back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <span className="apv-watch-logo">
          APNA<span>-VIDEO</span>
        </span>
      </div>

      {/* MAIN CONTENT */}
      <div className="apv-watch-layout">
        {/* LEFT SIDE: VIDEO PLAYER */}
        <section className="apv-watch-main">
          <div className="apv-watch-player">
            <video
              key={video.id}
              src={video.src}
              poster={video.thumbnail}
              controls
              autoPlay
              playsInline
              preload="metadata"
            >
              Your browser does not support video playback.
            </video>
          </div>

          {/* VIDEO INFORMATION */}
          <div className="apv-watch-info">
            <h1 className="apv-watch-title">{video.title}</h1>

            <div className="apv-watch-meta">
              <span>{video.views} views</span>
              <span>•</span>
              <span>{video.date}</span>
              <span>•</span>
              <span>{video.time}</span>
            </div>

            {/* CHANNEL DETAILS */}
            <div className="apv-watch-channel">
              <div className="apv-watch-avatar">
                {video.channel.charAt(0).toUpperCase()}
              </div>

              <div className="apv-watch-channel-info">
                <h3>{video.channel}</h3>
                <p>Video Creator</p>
              </div>

              <button className="apv-watch-subscribe">Subscribe</button>
            </div>

            {/* DESCRIPTION */}
            <div className="apv-watch-description">
              <h3>Description</h3>
              <p>{video.description}</p>
            </div>
          </div>
        </section>

        {/* RIGHT SIDE: RECOMMENDED VIDEOS */}
        <aside className="apv-watch-recommendations">
          <h2 className="apv-recommend-title">Recommended Videos</h2>

          <div className="apv-recommend-list">
            {recommendedVideos.map((item) => (
              <article
                className="apv-recommend-card"
                key={item.id}
                onClick={() => openRecommendedVideo(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openRecommendedVideo(item);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="apv-recommend-thumbnail">
                  <img src={item.thumbnail} alt={item.title} />

                  <span className="apv-recommend-duration">
                    {item.duration}
                  </span>
                </div>

                <div className="apv-recommend-info">
                  <h3>{item.title}</h3>

                  <p>{item.channel}</p>

                  <span>
                    {item.views} views • {item.date}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}

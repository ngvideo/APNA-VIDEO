
import { useNavigate } from "react-router-dom";
import "./Feed.css";

const VIDEOS = [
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
  },
  {
    id: 2,
    title: "Amazing Mountain Views | Travel Video",
    channel: "Travel World",
    views: "25.2K",
    date: "09 Dec 2026",
    time: "08:15 PM",
    duration: "00:45",
    thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 3,
    title: "Beautiful Sunset | Relaxing Nature",
    channel: "Nature Lovers",
    views: "18.6K",
    date: "08 Dec 2026",
    time: "06:30 PM",
    duration: "01:20",
    thumbnail: "https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 4,
    title: "Amazing Ocean and Blue Water",
    channel: "Ocean Life",
    views: "9.8K",
    date: "07 Dec 2026",
    time: "05:20 PM",
    duration: "02:10",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 5,
    title: "Exploring Beautiful Green Forest",
    channel: "Adventure Hub",
    views: "32.1K",
    date: "06 Dec 2026",
    time: "04:00 PM",
    duration: "03:15",
    thumbnail: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 6,
    title: "City Lights | Night Photography",
    channel: "City Explorer",
    views: "15.4K",
    date: "05 Dec 2026",
    time: "09:45 PM",
    duration: "01:45",
    thumbnail: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 7,
    title: "Beautiful Waterfall Experience",
    channel: "Travel World",
    views: "41.3K",
    date: "04 Dec 2026",
    time: "02:30 PM",
    duration: "02:30",
    thumbnail: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 8,
    title: "Amazing Clouds and Sky Views",
    channel: "Sky Studio",
    views: "7.5K",
    date: "03 Dec 2026",
    time: "11:10 AM",
    duration: "01:10",
    thumbnail: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 9,
    title: "Beautiful Road Trip Adventure",
    channel: "Road Trip India",
    views: "28.7K",
    date: "02 Dec 2026",
    time: "07:20 PM",
    duration: "04:10",
    thumbnail: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 10,
    title: "Relaxing Beach Morning",
    channel: "Relax Zone",
    views: "11.2K",
    date: "01 Dec 2026",
    time: "06:00 AM",
    duration: "02:00",
    thumbnail: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 11,
    title: "Beautiful Flowers in the Garden",
    channel: "Garden Life",
    views: "19.5K",
    date: "30 Nov 2026",
    time: "10:00 AM",
    duration: "01:30",
    thumbnail: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
    src: "/videos/demo-video.mp4",
  },
  {
    id: 12,
    title: "Amazing Nature Photography",
    channel: "Nature Lovers",
    views: "35.8K",
    date: "29 Nov 2026",
    time: "03:30 PM",
    duration: "02:45",
    thumbnail: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800",
    src: "/videos/demo-video.mp4",
  },
];

export default function Feed() {
  const navigate = useNavigate();

  const openVideo = (video) => {
    navigate(`/watch/${video.id}`, {
      state: { video },
    });
  };

  return (
    <section className="apv-feed">

      {/* HEADER */}
      <div className="apv-feed__header">
        <div>
          <h2 className="apv-feed__title">
            Explore Videos
          </h2>

          <p className="apv-feed__subtitle">
            {/* Discover videos from your communit */}
          </p>
        </div>

        <span className="apv-feed__count">
          {VIDEOS.length} Videos
        </span>
      </div>

      {/* VIDEO GRID */}
      <div className="apv-feed__grid">

        {VIDEOS.map((video) => (
          <article
            key={video.id}
            className="apv-video-card"
            onClick={() => openVideo(video)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openVideo(video);
              }
            }}
            role="button"
            tabIndex={0}
          >

            {/* THUMBNAIL */}
            <div className="apv-video-card__thumbnail">
              <img
                src={video.thumbnail}
                alt={video.title}
                loading="lazy"
              />

              <div className="apv-video-card__play">
                <span>▶</span>
              </div>

              <span className="apv-video-card__duration">
                {video.duration}
              </span>
            </div>

            {/* VIDEO DETAILS */}
            <div className="apv-video-card__content">

              <div className="apv-channel-avatar">
                {video.channel.charAt(0)}
              </div>

              <div className="apv-video-card__info">

                <h3 className="apv-video-card__title">
                  {video.title}
                </h3>

                <p className="apv-video-card__channel">
                  {video.channel}
                </p>

                <div className="apv-video-card__details">
                  <span>{video.views} views</span>
                  <span>•</span>
                  <span>{video.date}</span>
                </div>

                <div className="apv-video-card__time">
                  Uploaded at {video.time}
                </div>

              </div>
            </div>

          </article>
        ))}

      </div>
    </section>
  );
}

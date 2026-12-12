
import { useState } from "react";
import "./Notifications.css";

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    type: "video",
    user: "Rahul Sharma",
    username: "@rahulgaming",
    avatar: "https://i.pravatar.cc/100?img=12",
    message: "uploaded a new video",
    title: "BGMI Best Clutch Gameplay 🔥",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500",
    time: "2 minutes ago",
    unread: true,
  },
  {
    id: 2,
    type: "like",
    user: "Priya Patel",
    username: "@priya",
    avatar: "https://i.pravatar.cc/100?img=47",
    message: "liked your video",
    title: "My First Gaming Video ❤️",
    time: "15 minutes ago",
    unread: true,
  },
  {
    id: 3,
    type: "comment",
    user: "Amit Kumar",
    username: "@amittech",
    avatar: "https://i.pravatar.cc/100?img=13",
    message: "commented on your video",
    title: "Amazing video bro! 🔥",
    time: "30 minutes ago",
    unread: true,
  },
  {
    id: 4,
    type: "video",
    user: "Nature World",
    username: "@natureworld",
    avatar: "https://i.pravatar.cc/100?img=44",
    message: "uploaded a new video",
    title: "Beautiful Nature Views 🌿",
    thumbnail: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 5,
    type: "follow",
    user: "Sneha Joshi",
    username: "@sneha",
    avatar: "https://i.pravatar.cc/100?img=49",
    message: "started following you",
    time: "2 hours ago",
    unread: false,
  },
  {
    id: 6,
    type: "subscribe",
    user: "Gaming Zone",
    username: "@gamingzone",
    avatar: "https://i.pravatar.cc/100?img=15",
    message: "subscribed to your channel 🎉",
    time: "3 hours ago",
    unread: false,
  },
  {
    id: 7,
    type: "video",
    user: "Travel Explorer",
    username: "@travel",
    avatar: "https://i.pravatar.cc/100?img=52",
    message: "uploaded a new Short",
    title: "Amazing Mountain Adventure 🏔️",
    thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500",
    time: "5 hours ago",
    unread: false,
  },
  {
    id: 8,
    type: "comment",
    user: "Vikas More",
    username: "@vikas",
    avatar: "https://i.pravatar.cc/100?img=68",
    message: "replied to your comment",
    title: "Thank you for sharing!",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 9,
    type: "like",
    user: "Anjali Verma",
    username: "@anjali",
    avatar: "https://i.pravatar.cc/100?img=45",
    message: "and 24 others liked your Short",
    title: "Beautiful Sunset 🌅",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 10,
    type: "video",
    user: "Tech World",
    username: "@techworld",
    avatar: "https://i.pravatar.cc/100?img=14",
    message: "uploaded a new video",
    title: "Top 5 Amazing Technology Gadgets",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500",
    time: "2 days ago",
    unread: false,
  },
];

function NotificationIcon({ type }) {
  const icons = {
    video: "▶",
    like: "♥",
    comment: "💬",
    follow: "＋",
    subscribe: "🔔",
  };

  return (
    <span className={`apv-notification-type-icon ${type}`}>
      {icons[type] || "●"}
    </span>
  );
}

export default function Notifications() {
  const [notifications, setNotifications] = useState(
    INITIAL_NOTIFICATIONS
  );
  const [activeTab, setActiveTab] = useState("All");

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const filteredNotifications =
    activeTab === "Unread"
      ? notifications.filter((item) => item.unread)
      : notifications;

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, unread: false }))
    );
  };

  return (
    <main className="apv-notifications-page">
      <div className="apv-notifications-container">

        <header className="apv-notifications-header">
          <div>
            <h1>Notifications</h1>
            <p>
              Stay updated with your latest activity.
            </p>
          </div>

          <button
            className="apv-mark-all-btn"
            onClick={markAllAsRead}
            type="button"
          >
            Mark all as read
          </button>
        </header>

        <div className="apv-notification-tabs">
          <button
            className={activeTab === "All" ? "active" : ""}
            onClick={() => setActiveTab("All")}
          >
            All
            <span>{notifications.length}</span>
          </button>

          <button
            className={activeTab === "Unread" ? "active" : ""}
            onClick={() => setActiveTab("Unread")}
          >
            Unread
            <span>{unreadCount}</span>
          </button>
        </div>

        <section className="apv-notification-list">
          {filteredNotifications.length === 0 ? (
            <div className="apv-notification-empty">
              <span>🔔</span>
              <h3>You're all caught up!</h3>
              <p>No unread notifications right now.</p>
            </div>
          ) : (
            filteredNotifications.map((item) => (
              <article
                key={item.id}
                className={`apv-notification-item ${
                  item.unread ? "unread" : ""
                }`}
                onClick={() => markAsRead(item.id)}
              >
                <div className="apv-notification-avatar-wrap">
                  <img
                    src={item.avatar}
                    alt={item.user}
                    className="apv-notification-avatar"
                  />
                  <NotificationIcon type={item.type} />
                </div>

                <div className="apv-notification-content">
                  <p className="apv-notification-message">
                    <strong>{item.user}</strong>{" "}
                    <span>{item.message}</span>
                  </p>

                  {item.title && (
                    <p className="apv-notification-title">
                      {item.title}
                    </p>
                  )}

                  <span className="apv-notification-time">
                    {item.time}
                  </span>
                </div>

                {item.thumbnail && (
                  <img
                    src={item.thumbnail}
                    alt="Video thumbnail"
                    className="apv-notification-thumbnail"
                  />
                )}

                {item.unread && (
                  <span
                    className="apv-notification-unread-dot"
                    aria-label="Unread"
                  />
                )}
              </article>
            ))
          )}
        </section>

        <footer className="apv-notification-footer">
          You're seeing your latest 10 demo notifications.
        </footer>

      </div>
    </main>
  );
}

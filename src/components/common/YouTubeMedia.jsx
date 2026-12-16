
import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import "../../styles/components/YouTubeMedia.css";

export default function YouTubeMedia({
  categories = [],
  title = "",
  description = "",
  type = "all",
  limit,
  columns = 3,
  showTitle = true,
}) {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videos = categories.flatMap((category) =>
    (category.videos || []).map((video) => ({
      ...video,
      categoryTitle: category.title,
      categoryId: category.id,
    }))
  );

  const filteredVideos = videos
    .filter((video) => {
      if (type === "shorts") {
        return video.categoryId === "ownShortsIntroduction";
      }

      if (type === "videos") {
        return video.categoryId !== "ownShortsIntroduction";
      }

      return true;
    })
    .slice(0, limit || undefined);

  if (!filteredVideos.length) return null;

  return (
    <section className="youtube-media-section">
      {showTitle && (title || description) && (
        <div className="youtube-media-heading">
          {title && <h2>{title}</h2>}
          {description && <p>{description}</p>}
        </div>
      )}

      <div
        className="youtube-media-grid"
        style={{ "--video-columns": columns }}
      >
        {filteredVideos.map((video, index) => (
          <article
            className={`youtube-media-card ${
              video.categoryId === "ownShortsIntroduction"
                ? "youtube-short-card"
                : "youtube-regular-card"
            }`}
            key={`${video.id}-${index}`}
          >
            <button
              type="button"
              className="youtube-media-thumbnail"
              onClick={() => setSelectedVideo(video)}
              aria-label="Play YouTube video"
            >
              <img
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.categoryTitle}
                loading="lazy"
              />

              <span className="youtube-play-button">
                <Play size={24} fill="currentColor" />
              </span>
            </button>

            <div className="youtube-media-card-content">
              <span className="youtube-media-category">
                {video.categoryTitle}
              </span>

              {video.note && (
                <p className="youtube-media-note">{video.note}</p>
              )}

              {video.url && (
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="youtube-media-link"
                >
                  Watch on YouTube
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {selectedVideo && (
        <div
          className="youtube-video-modal"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="youtube-video-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="youtube-video-close"
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video"
            >
              &times;
            </button>

            <div className="youtube-video-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                title="GOD'S FAMILY INDIA Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

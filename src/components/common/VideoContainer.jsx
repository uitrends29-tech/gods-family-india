
import YouTubeMedia from "./YouTubeMedia";
import "../../styles/components/VideoContainer.css";

export default function VideoContainer({
  title,
  description = "",
  categories = [],
  columns = 3,
  type = "all",
    className = "",
}) {
  return (
    <section className={`video-container ${className}`}>
      <div className="video-container-heading">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      <YouTubeMedia
        categories={categories}
        columns={columns}
        type={type}
        showTitle={false}
      />
    </section>
  );
}

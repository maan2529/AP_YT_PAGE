import { useParams, Link, useLocation } from 'react-router-dom';
import './VideoDetailPage.css';

function VideoDetailPage() {
    let params = useParams();
    let location = useLocation();
    let video = location.state?.video;

    function formatDuration(seconds) {
        let hours = Math.floor(seconds / 3600);
        let minutes = Math.floor((seconds % 3600) / 60);
        let secs = seconds % 60;

        if (hours > 0) {
            return hours + ":" + padZero(minutes) + ":" + padZero(secs);
        } else {
            return minutes + ":" + padZero(secs);
        }
    }

    function padZero(num) {
        if (num < 10) {
            return "0" + num;
        }
        return num;
    }

    function formatViews(count) {
        if (count >= 1000000) {
            return (count / 1000000).toFixed(1) + "M";
        } else if (count >= 1000) {
            return (count / 1000).toFixed(1) + "K";
        }
        return count;
    }

    function getTimeAgo(dateString) {
        let publishDate = new Date(dateString);
        let now = new Date();
        let diffInSeconds = Math.floor((now - publishDate) / 1000);

        if (diffInSeconds < 0) {
            return "Upcoming";
        }

        let minutes = Math.floor(diffInSeconds / 60);
        let hours = Math.floor(minutes / 60);
        let days = Math.floor(hours / 24);
        let months = Math.floor(days / 30);
        let years = Math.floor(days / 365);

        if (years > 0) {
            return years + (years === 1 ? " year ago" : " years ago");
        } else if (months > 0) {
            return months + (months === 1 ? " month ago" : " months ago");
        } else if (days > 0) {
            return days + (days === 1 ? " day ago" : " days ago");
        } else if (hours > 0) {
            return hours + (hours === 1 ? " hour ago" : " hours ago");
        } else if (minutes > 0) {
            return minutes + (minutes === 1 ? " minute ago" : " minutes ago");
        } else {
            return "Just now";
        }
    }

    if (!video) {
        return (
            <div className="video-detail-page">
                <div className="breadcrumb">
                    <Link to="/" className="breadcrumb-link">On YouTube</Link>
                </div>
                <div className="error-message">
                    Video not found. Please go back and try again.
                </div>
            </div>
        );
    }

    let videoId = video.video.id;
    let embedUrl = "https://www.youtube.com/embed/" + videoId + "?autoplay=1";

    return (
        <div className="video-detail-page">
            <div className="breadcrumb">
                <Link to="/" className="breadcrumb-link">On YouTube</Link>
                <span className="breadcrumb-separator">&gt;</span>
                <span className="breadcrumb-current">{video.title}</span>
            </div>

            <div className="video-player-container">
                <iframe
                    
                    className="video-player"
                    src={embedUrl}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            <div className="video-info">
                <h1 className="video-detail-title">{video.title}</h1>

                <p className="video-detail-meta">
                    {formatViews(video.viewCount)} views · {getTimeAgo(video.publishedAt)}
                </p>

                {video.tags && video.tags.length > 0 && (
                    <div className="video-tags">
                        {video.tags.map(function (tag, index) {
                            return (
                                <span key={index} className="tag">{tag}</span>
                            );
                        })}
                    </div>
                )}

                <div className="video-tags">
                    <span className="tag">Bhagavad Gita</span>
                    <span className="tag">Ego</span>
                    <span className="tag">Action (Karma)</span>
                    <span className="tag">Desire</span>
                    <span className="tag">Self-Observation</span>
                    <span className="tag">Desireless Action (Nishkam Karma)</span>
                    <span className="tag">Spirituality</span>
                    <span className="tag">Authority (Adhikaar)</span>
                </div>

                <div className="video-description">
                    <h3 className="description-title">DESCRIPTION</h3>
                    <p className="description-text">{video.title}</p>
                </div>
            </div>
        </div>
    );
}

export default VideoDetailPage;

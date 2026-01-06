import { useNavigate } from 'react-router-dom';
import './VideoCard.css';
import { Skeleton } from '@mui/material';

function VideoCard({ video }) {

    let navigate = useNavigate();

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

    function formatViews(count) {
        if (count >= 1000000) {
            return (count / 1000000).toFixed(1) + "M";
        } else if (count >= 1000) {
            return (count / 1000).toFixed(1) + "K";
        }
        return count;
    }

    function handleClick() {
        navigate('/video/' + video.video.id, { state: { video: video } });
    }

    return (

        <div className='video-card-container'>
            <div className="video-card" onClick={handleClick}>
                <div className="thumbnail-container">
                    {
                        video.video.thumbnailURL ? (
                            <img
                                className="thumbnail"
                                src={video.video.thumbnailURL}
                                alt={video.title}
                            />
                        ) : (
                            <Skeleton
                                sx={{
                                    width: '100%',
                                    height: '100%',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    bgcolor: 'grey.200'
                                }}
                                animation="wave"
                                variant="rectangular"
                            />
                        )
                    }
                    <span className="duration">
                        {formatDuration(video.video.durationInSeconds)}
                    </span>
                </div>
                <div className="video-details">
                    <h3 className="video-title">{video.title}</h3>
                    <p className="video-meta">
                        {formatViews(video.viewCount)} views · {getTimeAgo(video.publishedAt)}
                    </p>

                </div>
            </div>

            {video.tags && video.tags.length > 0 && (
                <div className="tags-container">
                    {video.tags.slice(0, 2).map((tag, index) => (
                        <span key={index} className="tag">
                            {tag}
                        </span>
                    ))}
                    <span className="tag">
                        +{video.tags.length - 2}
                    </span>
                </div>
            )}

        </div>
    );
}

export default VideoCard;

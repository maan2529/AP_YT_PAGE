import VideoCard from '../VideoCard/VideoCard';
import './VideoGrid.css';

function VideoGrid(props) {
    if (!props.videos || props.videos.length === 0) {
        return <div className="no-videos">No videos found</div>;
    }

    return (
        <div className="video-grid">
            {props.videos.map(function (video, index) {
                return (
                    <VideoCard
                        key={video.id + "-" + index}
                        video={video}
                    />
                );
            })}
        </div>
    );
}

export default VideoGrid;

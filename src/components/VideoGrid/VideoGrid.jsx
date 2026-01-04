import VideoCard from '../VideoCard/VideoCard';
import './VideoGrid.css';

function VideoGrid(props) {
    return (
        <div className="video-grid">
            {props.videos.map(function(video, index) {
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

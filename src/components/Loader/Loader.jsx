import './Loader.css';
import { BarLoader, ClipLoader, SyncLoader } from "react-spinners";


const initial_loader_override = {
    display: "block",
    margin: "0 auto",
    width: "60px",
    height: "60px",

};
const override = {
    display: "block",
    margin: "0 auto",
    width: "30px",
    height: "30px"
};
const override_loader_two = {
    display: "block",
    margin: "0 auto",


};
export function Loader(props) {
    const color = "#cf8484ff";
    const loading = props.loading !== undefined ? props.loading : true;

    return (
        <div ref={props.loaderRef} className="loading-container">

            <ClipLoader
                color={color}
                loading={loading}
                cssOverride={override}
                size={60}
                aria-label="Loading Spinner"
                data-testid="loader"
            />
            {!props.hasMore && props.videosCount > 0 && (
                <div className="no-more">No more videos</div>
            )}
        </div>
    );
}
export function LoaderTwo(props) {
    const color = "#111";
    const loading = props.loading !== undefined ? props.loading : true;

    return (
        <div ref={props.loaderRef} className="loading-two-container">
            <SyncLoader
                color={color}
                loading={loading}
                cssOverride={override_loader_two}
                size={10}
                aria-label="Loading Spinner"
                data-testid="loader"
            />
            {!props.hasMore && props.videosCount > 0 && (
                <div className="no-more">No more videos</div>
            )}
        </div>
    );
}


export function InitialLoader(props) {
    const color = "#cf8484ff";
    const loading = props.loading !== undefined ? props.loading : true;

    return (
        <div ref={props.loaderRef} className="initial-loading-container">

            <div className='initial-loading'>

                <ClipLoader
                    color={color}
                    loading={loading}
                    cssOverride={initial_loader_override}
                    size={60}
                    aria-label="Loading Spinner"
                    data-testid="loader"
                />
                <div>प्रतीक्षा करें</div>
            </div>
            {!props.hasMore && props.videosCount > 0 && (
                <div className="no-more">No more videos</div>
            )}
        </div>
    );
}

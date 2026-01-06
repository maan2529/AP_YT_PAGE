import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import Header from '../Header/Header';
import CategoryTabs from '../CategoryTabs/CategoryTabs';
import FilterSection from '../FilterSection/FilterSection';
import VideoGrid from '../VideoGrid/VideoGrid';
import { Loader, LoaderTwo, InitialLoader } from '../Loader/Loader';
import './YouTubePage.css';

function YouTubePage() {
    let params = useParams();

    let [videos, setVideos] = useState([]);
    let [loading, setLoading] = useState(true);
    let [activeSort, setActiveSort] = useState('Latest');
    let [selectedYear, setSelectedYear] = useState('');
    let [offset, setOffset] = useState(1);
    let [hasMore, setHasMore] = useState(true);
    let [isInitialLoad, setIsInitialLoad] = useState(true);

    let loaderRef = useRef(null);
    let requestIdRef = useRef(0);

    function getOrderBy() {
        let sortMapping = {
            'Latest': 1,
            'Most Viewed': 3,
            'Oldest': 2
        };
        return sortMapping[activeSort] || 1;
    }

    function getLanguageCode() {
        let language = params.language;

        if (language === 'hindi') {
            return 1;
        } else if (language === 'english') {
            return 2;
        }
        return null;
    }

    function buildApiParams(currentOffset, orderBy, languageCode, categoryId, year) {
        const params = {
            limit: 30,
            offset: currentOffset,
            orderBy: orderBy
        };

        if (languageCode !== null) {
            params.language = languageCode;
        }

        if (categoryId) {
            params.categoryId = categoryId;
        }

        if (year) {
            params.publishedAtYear = year;
        }

        return params;
    }

    useEffect(function () {
        requestIdRef.current = requestIdRef.current + 1;
        let currentRequestId = requestIdRef.current;


        setVideos([]);
        setOffset(1);
        setHasMore(true);
        setLoading(true);


        let orderBy = getOrderBy();
        let languageCode = getLanguageCode();
        let categoryId = params.categoryId;
        let apiParams = buildApiParams(1, orderBy, languageCode, categoryId, selectedYear);

        console.log("Fetching with params:", apiParams);

        axiosInstance.get('/uni/yt', { params: apiParams })
            .then(function (response) {
                let data = response.data;
                if (currentRequestId === requestIdRef.current) {
                    setVideos(data.data || []);
                    setOffset(parseInt(data.offset) || 51);
                    setHasMore(data.hasMore || false);
                    setLoading(false);
                    setIsInitialLoad(false);
                }
            })
            .catch(function (error) {
                console.log("Error loading videos:", error);
                if (currentRequestId === requestIdRef.current) {
                    setLoading(false);
                    setIsInitialLoad(false);
                }
            });
    }, [params.language, params.categoryId, activeSort, selectedYear]);

    useEffect(function () {
        if (isInitialLoad) return;

        let observer = new IntersectionObserver(
            function (entries) {
                if (entries[0].isIntersecting && hasMore && !loading && !isInitialLoad) {
                    loadMoreVideos();
                }
            },
            { threshold: 0.1 }
        );

        if (loaderRef.current) {
            observer.observe(loaderRef.current);
        }

        return function () {
            if (loaderRef.current) {
                observer.unobserve(loaderRef.current);
            }
        };
    }, [offset, hasMore, loading, isInitialLoad]);

    function loadMoreVideos() {
        if (loading || isInitialLoad) return;

        setLoading(true);

        let orderBy = getOrderBy();
        let languageCode = getLanguageCode();
        let categoryId = params.categoryId;
        let apiParams = buildApiParams(offset, orderBy, languageCode, categoryId, selectedYear);

        console.log("loading more videos with params:", apiParams);

        axiosInstance.get('/uni/yt', { params: apiParams })
            .then(function (response) {
                let data = response.data;
                setVideos(function (prevVideos) {
                    return prevVideos.concat(data.data || []);
                });
                setOffset(parseInt(data.offset) || offset + 50);
                setHasMore(data.hasMore || false);
                setLoading(false);
            })
            .catch(function (error) {
                console.log("Error loading more videos:", error);
                setLoading(false);
            });
    }

    function handleSortClick(sortName) {
        if (activeSort !== sortName) {
            setActiveSort(sortName);
        }
    }

    function handleYearChange(year) {
        setSelectedYear(year);
    }

    return (
        <div className="youtube-page">
            <Header />

            <CategoryTabs />

            <FilterSection
                activeSort={activeSort}
                onSortClick={handleSortClick}
                selectedYear={selectedYear}
                onYearChange={handleYearChange}
            />

            {isInitialLoad ? (
                <InitialLoader />
            ) : loading && videos.length === 0 ? (
                <div className="loading-container">
                    <Loader />
                </div>
            ) : (
                <VideoGrid videos={videos} />
            )}

            {!isInitialLoad && videos.length > 0 && (
                <LoaderTwo
                    loaderRef={loaderRef}
                    loading={loading}
                    hasMore={hasMore}
                    videosCount={videos.length}
                />
            )}
        </div>
    );
}

export default YouTubePage;

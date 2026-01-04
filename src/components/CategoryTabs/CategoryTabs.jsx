import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import './CategoryTabs.css';
import { LoaderTwo } from '../Loader/Loader';

function CategoryTabs() {
    let navigate = useNavigate();
    let params = useParams();
    let scrollContainerRef = useRef(null);

    let [categories, setCategories] = useState([]);
    let [isLoading, setIsLoading] = useState(true);
    let [isHovering, setIsHovering] = useState(false);
    let [showLeftArrow, setShowLeftArrow] = useState(false);
    let [showRightArrow, setShowRightArrow] = useState(true);

    useEffect(function () {
        fetchCategories();
    }, []);

    async function fetchCategories() {
        try {
            let response = await axiosInstance.get('/uni/category');
            let data = response.data;

            let allCategories = [
                { id: null, title: { english: 'All Videos', hindi: 'All Videos' } }
            ];

            if (data.categories && data.categories.length > 0) {
                allCategories = allCategories.concat(data.categories);
            }

            setCategories(allCategories);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching categories:', error);
            setIsLoading(false);
        }
    }

    function handleTabClick(category) {
        let language = params.language || '';

        if (category.id === null) {
            if (language) {
                navigate('/' + language);
            } else {
                navigate('/');
            }
        } else {
            if (language) {
                navigate('/' + language + '/' + category.id);
            } else {
                navigate('/all/' + category.id);
            }
        }
    }

    function isActive(category) {
        let currentCategoryId = params.categoryId || null;
        return currentCategoryId === category.id;
    }

    function updateArrowVisibility() {
        if (scrollContainerRef.current) {
            let container = scrollContainerRef.current;
            let scrollLeft = container.scrollLeft;
            let scrollWidth = container.scrollWidth;
            let clientWidth = container.clientWidth;

            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
        }
    }

    function scrollLeft() {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
            setTimeout(updateArrowVisibility, 300);
        }
    }

    function scrollRight() {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
            setTimeout(updateArrowVisibility, 300);
        }
    }

    function handleScroll() {
        updateArrowVisibility();
    }

    function handleMouseEnter() {
        setIsHovering(true);
        updateArrowVisibility();
    }

    function handleMouseLeave() {
        setIsHovering(false);
    }

    if (isLoading) {
        return (
            <div className="category-tabs-wrapper">
                <div className="category-tabs-container">
                    <div className="category-tabs">
                        <LoaderTwo />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className="category-tabs-wrapper"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {isHovering && showLeftArrow && (
                <button
                    className="scroll-arrow scroll-arrow-left"
                    onClick={scrollLeft}
                    aria-label="Scroll left"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            )}

            <div
                className="category-tabs-container"
                ref={scrollContainerRef}
                onScroll={handleScroll}
            >
                <div className="category-tabs">
                    {categories.map(function (category) {
                        return (
                            <a
                                key={category.id || 'all-videos'}
                                href="#"
                                className={"tab" + (isActive(category) ? " active" : "")}
                                onClick={function (e) {
                                    e.preventDefault();
                                    handleTabClick(category);
                                }}
                            >
                                {category.title.english}
                            </a>
                        );
                    })}
                </div>
            </div>

            {isHovering && showRightArrow && (
                <button
                    className="scroll-arrow scroll-arrow-right"
                    onClick={scrollRight}
                    aria-label="Scroll right"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            )}
        </div>
    );
}

export default CategoryTabs;

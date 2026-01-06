import { useState, useRef, useEffect, useMemo } from 'react';
import './YearDropdown.css';

function YearDropdown(props) {


    const currentYear = new Date().getFullYear();

    const years = useMemo(() => {
        return Array.from({ length: 12 }, (_, i) => String(currentYear - i));
    }, [])


    let [isOpen, setIsOpen] = useState(false);
    let dropdownRef = useRef(null);

    useEffect(function () {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return function () {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    function toggleDropdown() {
        setIsOpen(!isOpen);
    }

    function handleYearSelect(year) {
        props.onYearChange(year);
        setIsOpen(false);
    }

    return (
        <div className="year-dropdown" ref={dropdownRef}>
            <div className={"year-dropdown-trigger" + (isOpen ? " open" : "")} onClick={toggleDropdown}>
                <span>{props.selectedYear || 'Year'}</span>
                <svg
                    className={"dropdown-arrow" + (isOpen ? " open" : "")}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            </div>

            {isOpen && (
                <div className="year-dropdown-menu">
                    <div
                        className={"year-dropdown-option" + (props.selectedYear === '' ? " selected" : "")}
                        onClick={function () { handleYearSelect(''); }}
                    >
                        Year
                        {props.selectedYear === '' && (
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto' }}>
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        )}
                    </div>
                    {years && years.map(function (year) {
                        return (
                            <div
                                key={year}
                                className={"year-dropdown-option" + (props.selectedYear === year ? " selected" : "")}
                                onClick={function () { handleYearSelect(year); }}
                            >
                                {year}
                                {props.selectedYear === year && (
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto' }}>
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default YearDropdown;

import { useState, useRef, useEffect } from 'react';
import './YearDropdown.css';

function YearDropdown(props) {
    let years = ['2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013'];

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
            <div className="year-dropdown-trigger" onClick={toggleDropdown}>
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
                    </div>
                    {years.map(function (year) {
                        return (
                            <div
                                key={year}
                                className={"year-dropdown-option" + (props.selectedYear === year ? " selected" : "")}
                                onClick={function () { handleYearSelect(year); }}
                            >
                                {year}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default YearDropdown;

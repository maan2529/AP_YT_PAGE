import SortButtons from '../SortButtons/SortButtons';
import YearDropdown from '../YearDropdown/YearDropdown';
import './FilterSection.css';

function FilterSection(props) {
    return (
        <div className="filter-section">
            <SortButtons 
                activeSort={props.activeSort}
                onSortClick={props.onSortClick}
            />
            <YearDropdown 
                selectedYear={props.selectedYear}
                onYearChange={props.onYearChange}
            />
        </div>
    );
}

export default FilterSection;

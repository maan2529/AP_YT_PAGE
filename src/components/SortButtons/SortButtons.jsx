import './SortButtons.css';

function SortButtons(props) {
    let  sortOptions = [
        { name: 'Latest', orderBy: 1 },
        { name: 'Most Viewed', orderBy: 3 },
        { name: 'Oldest', orderBy: 2 }
    ];

    return (
        <div className="sort-buttons">
            {sortOptions.map(function(sort) {
                return (
                    <button 
                        key={sort.name}
                        className={"sort-btn" + (props.activeSort === sort.name ? " active" : "")}
                        onClick={function() { props.onSortClick(sort.name); }}
                    >
                        {sort.name}
                    </button>
                );
            })}
        </div>
    );
}

export default SortButtons;

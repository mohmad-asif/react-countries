import { useDispatch, useSelector } from "react-redux";
import {
    setSearch,
    setFilter,
    setSort,
    clearFilters,
} from "../../redux/countrySlice";

export const SearchFilter = () => {
    const dispatch = useDispatch();
    const { search, filter, sort } = useSelector(
        (state) => state.countryUI
    );

    return (
        <section className="section-searchFilter container">
            <input
                type="text"
                placeholder="Search country..."
                value={search}
                onChange={(e) =>
                    dispatch(setSearch(e.target.value))
                }
            />

            <div className="sort-buttons">
                <button onClick={() => dispatch(setSort("asc"))}>
                    Asc
                </button>
                <button onClick={() => dispatch(setSort("desc"))}>
                    Desc
                </button>
            </div>

            <div>
                <select
                    className="select-section"
                    value={filter}
                    onChange={(e) =>
                        dispatch(setFilter(e.target.value))
                    }
                >
                    <option value="all">All</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">Americas</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                </select>
            </div>
            <div>
                <button
                    className="btn-clear"
                    onClick={() => dispatch(clearFilters())}
                >
                    Clear Filters
                </button>
            </div>
        </section>
    );
};

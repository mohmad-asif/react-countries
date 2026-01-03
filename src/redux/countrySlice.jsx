import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    search: "",
    filter: "all",
    sort: null,
};

const countrySlice = createSlice({
    name: "countryUI",
    initialState,
    reducers: {
        setSearch: (state, action) => {
            state.search = action.payload;
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        setSort: (state, action) => {
            state.sort = action.payload;
        },
        clearFilters: (state) => {
            state.search = "";
            state.filter = "all";
            state.sort = null;
        },
    },
});

export const { setSearch, setFilter, setSort, clearFilters } =
    countrySlice.actions;

export default countrySlice.reducer;

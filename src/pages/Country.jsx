import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getCountryData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/Layout/CountryCard";
import { SearchFilter } from "../components/UI/SearchFilter";
import { useState, useRef, useCallback, useEffect } from "react";

export const Country = () => {
    const { search, filter, sort } = useSelector((state) => state.countryUI);
    const [page, setPage] = useState(1);
    const [limit] = useState(20);
    const observerRef = useRef();

    const { data: countries = [], isLoading, isError, error } = useQuery({
        queryKey: ["countries"],
        queryFn: getCountryData,
    });

    const filteredCountries = [...countries]
        .filter((country) => {
            const matchesSearch = search
                ? country.name.common.toLowerCase().includes(search.toLowerCase())
                : true;
            const matchesRegion =
                filter === "all" ? true : country.region === filter;
            return matchesSearch && matchesRegion;
        })
        .sort((a, b) => {
            if (!sort) return 0;
            return sort === "asc"
                ? a.name.common.localeCompare(b.name.common)
                : b.name.common.localeCompare(a.name.common);
        });

    const paginatedCountries = filteredCountries.slice(0, page * limit);

    // Infinite scroll observer
    const lastCountryRef = useCallback(
        (node) => {
            if (observerRef.current) observerRef.current.disconnect();
            observerRef.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && paginatedCountries.length < filteredCountries.length) {
                    setPage((prev) => prev + 1);
                }
            });
            if (node) observerRef.current.observe(node);
        },
        [paginatedCountries, filteredCountries]
    );

    if (isLoading) return <Loader />;
    if (isError) return <p>{error.message}</p>;

    return (
        <section className="country-section">
            <SearchFilter />

            <ul className="grid grid-four-cols">
                {paginatedCountries.map((country, index) => {
                    const isLast = index === paginatedCountries.length - 1;
                    return (
                        <CountryCard
                            key={country.cca3 || index}
                            country={country}
                            ref={isLast ? lastCountryRef : null}
                        />
                    );
                })}
            </ul>

            {paginatedCountries.length < filteredCountries.length && <Loader />}
        </section>
    );
};

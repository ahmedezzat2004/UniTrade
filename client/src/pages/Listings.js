import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getListings } from "../services/listingApi";
import { CATEGORIES, CONDITIONS } from "../utils/constants";
import ListingCard from "../components/ListingCard";
import Pagination from "../components/Pagination";

export default function Listings() {
  const [params, setParams] = useSearchParams();
  const [result, setResult] = useState({ data: [], page: 1, totalPages: 1 });
  const [state, setState] = useState({ loading: true, error: "" });
  const values = useMemo(() => Object.fromEntries(params.entries()), [params]);

  useEffect(() => {
    setState({ loading: true, error: "" });
    getListings(Object.fromEntries(params.entries())).then((response) => {
      setResult(response.data);
      setState({ loading: false, error: "" });
    }).catch((error) => setState({ loading: false, error: error.response?.data?.message || "Could not load listings" }));
  }, [params]);

  function update(name, value) {
    const next = new URLSearchParams(params);
    value ? next.set(name, value) : next.delete(name);
    next.delete("page");
    setParams(next);
  }
  function clear() { setParams({}); }

  return (
    <main className="container">
      <h1>Listings</h1>
      <form className="search-bar" onSubmit={(event) => event.preventDefault()}>
        <input placeholder="Search listings" value={values.q || ""} onChange={(event) => update("q", event.target.value)} />
        <select value={values.category || ""} onChange={(event) => update("category", event.target.value)}><option value="">All categories</option>{CATEGORIES.map((value) => <option key={value}>{value}</option>)}</select>
        <select value={values.condition || ""} onChange={(event) => update("condition", event.target.value)}><option value="">All conditions</option>{CONDITIONS.map((value) => <option key={value}>{value}</option>)}</select>
        <input type="number" min="0" placeholder="Min EGP" value={values.minPrice || ""} onChange={(event) => update("minPrice", event.target.value)} />
        <input type="number" min="0" placeholder="Max EGP" value={values.maxPrice || ""} onChange={(event) => update("maxPrice", event.target.value)} />
        <select value={values.sort || "newest"} onChange={(event) => update("sort", event.target.value)}><option value="newest">Newest</option><option value="price_low">Price low to high</option><option value="price_high">Price high to low</option><option value="top_rated">Top rated</option></select>
        <button type="button" onClick={clear}>Clear filters</button>
      </form>
      {state.loading && <p>Loading listings...</p>}
      {state.error && <p className="error">{state.error}</p>}
      {!state.loading && !state.error && result.data.length === 0 && <div className="empty-state"><h2>No listings found</h2><p>Try clearing or changing your filters.</p></div>}
      <div className="listing-grid">{result.data.map((listing) => <ListingCard key={listing._id} listing={listing} />)}</div>
      <Pagination page={result.page} totalPages={result.totalPages} onChange={(page) => update("page", String(page))} />
    </main>
  );
}

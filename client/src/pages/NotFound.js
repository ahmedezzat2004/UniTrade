import React from "react";
import { Link } from "react-router-dom";
export default function NotFound() {
  return <main className="container empty-state"><h1>Page not found</h1><Link to="/">Go home</Link></main>;
}

# Project Analysis

## Problem Statement
Students need a safe, simple way to buy, sell, or exchange used campus items without relying on
scattered chat groups. UniTrade gives them one marketplace focused on their university community.

## Target Users
- **Students:** register, publish listings, search, add items to a cart, review products/sellers,
  and contact or coordinate with sellers.
- **Moderators:** manage the marketplace by removing listings or reviews that violate expectations.

## Goals
- Allow a student to register and log in within one minute.
- Support at least 15 realistic seed listings for demos.
- Return searched and filtered listings from the server in a paginated form.
- Keep each user's cart separate and persistent in MongoDB.
- Enforce ownership/moderator permissions and one review per listing per user.

## How to Solve the Problem
UniTrade uses a React frontend and an Express/Mongoose backend. JWT authentication identifies users,
Mongoose stores users, listings, reviews, and carts, and server-side queries handle search, filtering,
sorting, and pagination. Uploads are validated and saved by the server. Shared constants keep category
and education choices consistent.

## Usage Patterns
- **Browse as guest:** open Home or Listings, search/filter, open a listing, and view an available
  seller page. Cart and account actions require login.
- **Sell:** register/login, create a listing with up to three validated images, manage listings from
  My Listings, edit or mark them sold, and delete with confirmation.
- **Buy:** search listings, open details, add a listing to the cart, and view seller contact details
  on the cart page after login.
- **Review:** open a listing from another seller and submit one 1–5 rating with a comment. The owner
  may edit/delete it; a moderator may delete it.

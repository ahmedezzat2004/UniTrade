# UniTrade

UniTrade is a campus marketplace for buying and selling used items between university students.
It uses React, Express, MongoDB/Mongoose, JWT authentication, Zod validation, and plain CSS.

## Requirements
- Node.js 18 or newer
- npm
- A MongoDB Atlas account and cluster

## Setup

1. Clone the repository and open the project folder.
2. Install dependencies:
   ```powershell
   npm install
   npm install --prefix client
   npm install --prefix server
   ```
3. Create an Atlas cluster using the free M0 tier.
4. In Atlas, create a database user and save its username and password.
5. Under **Network Access**, add your current IP address (or `0.0.0.0/0` only for a temporary team demo).
6. In Atlas, use **Connect → Drivers** and copy the connection string. Replace `<username>`,
   `<password>`, and `<cluster>` as needed, and ensure the database name is `unitrade`.
7. Copy `server/.env.example` to `server/.env`.
8. Fill in `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN`.
   `JWT_SECRET` should be a long random value. Keep `CLIENT_ORIGIN=http://localhost:3000`.
9. Copy `client/.env.example` to `client/.env` if you use an API address other than the default.
10. Start both apps:
    ```powershell
    npm run dev
    ```
11. Open `http://localhost:3000`. The API health endpoint is `http://localhost:5000/api/health`.

## Environment variables

Server:
- `PORT`: API port, default `5000`
- `MONGODB_URI`: Atlas connection string using database name `unitrade`
- `JWT_SECRET`: signs login tokens
- `CLIENT_ORIGIN`: allowed React origin

Client:
- `REACT_APP_API_URL`: API URL, default `http://localhost:5000/api`

## Seed demo data
```powershell
npm run seed
```

The seed is safe to rerun. It clears demo users, listings, reviews, and carts, then creates:
- 2 student accounts
- 1 moderator account
- 15 realistic listings

Demo password for all accounts: `Password1`

- `student1@unitrade.edu`
- `student2@unitrade.edu`
- `moderator@unitrade.edu`

## Scripts
- `npm run dev`: run client and server
- `npm run seed`: reset/refill demo data
- `npm run build --prefix client`: create a production React build

## Folder map
- `client/`: React application
- `server/`: Express API and MongoDB models
- `docs/`: audit, architecture, API, project analysis, and test cases
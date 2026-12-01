# UniTrade Architecture

## Assumptions
- The cart has no quantities because listings are unique second-hand items.
- The database is MongoDB Atlas and uses database name `unitrade`.
- Listing images are currently stored locally on the server; Cloudinary can replace the upload function later.
- Exchange requests and deployment are intentionally deferred to Week 3.

## Request flow
Every backend request follows: **Request → Route → Middleware → Controller**.
The route selects the endpoint, middleware authenticates/validates/uploads, and the controller uses
Mongoose models directly. There is no service or repository layer.

## Folder map
- `client/src/components`: reusable UI.
- `client/src/features`: account, profile, listing, review, and cart feature code.
- `client/src/pages`: thin route compositions.
- `client/src/context`: authentication and cart state.
- `client/src/services`: Axios API calls.
- `client/src/utils`: constants and validation.
- `server/config`: database and constants.
- `server/models`: Mongoose schemas.
- `server/routes`: URL-to-controller mapping.
- `server/middleware`: auth, validation, upload, and error handling.
- `server/controllers`: direct Mongoose operations and JSON responses.

## How to add a feature
Add a Mongoose model if needed, add one route file and controller, add Zod validation, then add a small
service and React feature/page. Errors remain centralized in `errorHandler.js`.

## Possible Week 3 extras
- Cloudinary image storage.
- Deployment.
- Purchase or exchange request workflow.
- Listing messaging/contact workflow.

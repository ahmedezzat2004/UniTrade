# UniTrade API

All endpoints use `/api`. Successful responses are JSON. Errors return `{ "message": "..." }`.

## Auth

`POST /auth/register` — public
```json
{"name":"Student Name","email":"student@unitrade.edu","phone":"01012345678","university":"Cairo University","faculty":"Engineering","password":"Password1"}
```
Response: `{ "token": "...", "user": { "name": "Student Name" } }`

`POST /auth/login` — public
```json
{"email":"student@unitrade.edu","password":"Password1"}
```

`GET /auth/me` — Bearer token

## Users

`PUT /users/me` — logged in
```json
{"name":"New Name","phone":"01012345678","university":"Cairo University","faculty":"Engineering","studentId":"123","bio":"Student","avatarUrl":"/uploads/avatar.jpg"}
```

`PUT /users/me/password` — logged in
```json
{"currentPassword":"Password1","newPassword":"Password2"}
```

`GET /users/:id` — public. The phone is omitted unless the caller is authenticated.

## Listings

`GET /listings?q=book&category=Books&condition=Good&minPrice=100&maxPrice=500&sort=price_low&page=1&limit=12`
Response: `{ "data": [], "page": 1, "totalPages": 1 }`.

`GET /listings/:id` — public.

`POST /listings` — logged in
```json
{"title":"Calculus Textbook","description":"Used textbook in good condition.","category":"Books","condition":"Good","price":350,"images":["/uploads/example.jpg"]}
```

`PUT /listings/:id` — owner or moderator.
`DELETE /listings/:id` — owner or moderator.

## Reviews

`GET /listings/:id/reviews` — public.
`POST /listings/:id/reviews` — logged in
```json
{"rating":5,"comment":"Great condition."}
```
`PUT /reviews/:id` — owner or moderator.
`DELETE /reviews/:id` — owner or moderator.

## Cart

`GET /cart` — logged in.
`POST /cart/:listingId` — logged in.
`DELETE /cart/:listingId` — logged in.
`DELETE /cart` — logged in.

## Upload

`POST /uploads/image` — logged in multipart field `image`.
Response: `{ "url": "/uploads/random-name.jpg" }`

# Manual Test Cases

| Area | Steps | Expected result |
|---|---|---|
| Register success | Submit complete valid fields | Account created, user logged in |
| Register phone | Enter `12345` | Phone field error |
| Register password | Enter under 8 or no letter/number | Field-level password error |
| Duplicate email | Register twice with the same email | Email conflict message |
| Login success | Login with valid demo account | Redirect and profile remains after refresh |
| Wrong password | Login with bad password | Generic invalid credentials error |
| Profile | Edit name, phone, faculty, ID, bio | Saved values persist after refresh |
| Password | Enter wrong current password | Error; password unchanged |
| Create listing | Submit valid listing with image | Listing created and shown |
| Listing validation | Submit with empty title or negative price | Field or API error |
| Edit listing | Open My Listings and edit | Updated values persist |
| Non-owner delete | Attempt delete URL with another account | 403 response |
| Delete listing | Delete with confirmation | Listing, reviews, and cart references removed |
| Search | Enter keyword and combine category/condition/price/sort | Server returns matching filtered page |
| Clear filters | Click Clear filters | All filter query parameters removed |
| 5 MB upload | Choose a 5 MB image | Rejected client/server |
| Executable upload | Choose `.exe` renamed or real image upload | Rejected |
| Review success | Submit 1–5 rating and comment | Review appears and average updates |
| Second review | Submit another review for same listing | Conflict error |
| Seller review | Seller reviews own listing | 403 error |
| Edit/delete review | Owner edits or deletes | Review and average update |
| Cart add | Add another user's available listing | Badge and cart persist after logout/login |
| Cart own listing | Add own listing | 403 error |
| Cart remove/clear | Remove one or clear all | Cart and badge update |

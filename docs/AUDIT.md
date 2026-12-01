# UniTrade Existing-Code Audit

## Architecture

The Week 1 teammate used a small component-state pattern: `App.js` selected the visible page,
and `Register`, `Login`, and `Profile` owned local React state and updated shared profile state
through props. It was not a routing application and had no backend or persisted state.

## What to keep

- Keep the existing component names `App`, `Register`, `Login`, and `Profile` where practical.
- Keep CRA and the basic English account-page presentation.
- Preserve the profile-state concept, but replace it with `AuthContext` backed by the real API.

## Inconsistent or broken areas

- `App.js` uses buttons instead of browser routes.
- Registration does not collect university, faculty, or phone and only checks name/password match.
- Login and registration have no HTTP/API integration or JWT handling.
- Profile edits only the name and does not persist or support avatar/password changes.
- Validation is HTML-only and inconsistent.
- There is no Express server, MongoDB model, or authentication backend.
- No shared constants, toast, loading/error states, protected routes, or reusable components exist.
- The old password minimum is 6 characters; the required minimum is 8.
- `style.css` is a single prototype stylesheet rather than design tokens plus global styles.

## Planned refactors

The app is being moved to `client/` and `server/` and the requested architecture will be used:

- Keep simple component names but add React Router, `AuthContext`, feature folders, and services.
- Use `react-hook-form` and Zod for client validation.
- Use Express routes, Zod middleware, Mongoose controllers, and one error handler on the server.
- Replace in-memory page/profile state with real MongoDB persistence and JWT local storage.
- Move reusable UI into components and define categories, conditions, universities, and faculties once.

The root-level teammate files were moved unchanged into `client/` rather than copied. This is a
structure correction required by the target architecture.

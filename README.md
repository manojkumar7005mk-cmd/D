# ReUse Market – Demo Website

A static, front-end-only sample of a circular marketplace (barter, affordable, handmade, donations, repair).

## What it is
- UI and navigation sample with mock data in `data.js`
- Search, category filter, item details, demo chat, match suggestions, dark mode

## What it is NOT
- No real accounts, payments, couriers, or database
- Buttons like "Propose swap" and "Buy" only show a demo message
- Chat messages are not saved or sent to anyone

## Run it
Open `index.html` in a browser, or run:

    npx serve .

## Next steps (when you're ready for a real version)
- Add Supabase for auth, listings, and chat (keys go in environment variables, never in frontend code)
- Add Row Level Security before storing any real user data

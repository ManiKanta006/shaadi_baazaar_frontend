# 🌸 Shaadi Baazaar — Frontend

React + TanStack Router + Tailwind CSS wedding services platform.

## Quick Start

```bash
npm install
cp .env.example .env      # optional — only needed for production
npm run dev               # → http://localhost:5173
```

## Build for Production

```bash
npm run build             # outputs to dist/
npm run preview           # preview the production build locally
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000/api` | Backend API base URL (include `/api`) |

## Netlify Deployment

Set this in Netlify environment variables:

- `VITE_API_URL=https://your-backend-domain.com/api`

`netlify.toml` is included with:

- build command: `npm run build`
- publish directory: `dist`
- SPA redirect: `/* -> /index.html`

## Pages & Routes

| Route | Page | Auth |
|---|---|---|
| `/` | Home | Public |
| `/vendors` | Vendor Listing | Public |
| `/vendors/:id` | Vendor Detail | Public |
| `/login` | Login | Guest only |
| `/signup` | Sign Up | Guest only |
| `/dashboard` | User Dashboard | **Protected** |
| `/about` | About Us | Public |
| `/contact` | Contact | Public |

## How Vendor Links Work

Every `VendorCard` links to `/vendors/$vendorId` using the vendor's database `id`.  
The `VendorDetailPage` fetches `GET /api/vendors/:id` on mount and renders the full profile.

If the backend is offline, the Vendors page shows mock data with working card links. The detail page shows a friendly "Vendor Not Found" error with a link back to the listing.

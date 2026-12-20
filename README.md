# GearUp

**Rent sports and outdoor gear by the day.**

GearUp is a rental marketplace. Customers find gear, pick their dates and pay online. Providers list their gear and run their orders. Admins look after users, listings, rentals and payments.

This is the frontend. It is built with Next.js and talks to the [GearUp REST API](https://github.com/Hasnat-Sayed/gearup-backend).

![GearUp: gear up for the weekend, not the warehouse](app/opengraph-image.jpg)

## Links

| Item               | Link                                                       |
| ------------------ | ---------------------------------------------------------- |
| Live site          | Added after deployment                                     |
| Live API           | https://gearup-backend-livid.vercel.app                    |
| API docs (Postman) | https://documenter.getpostman.com/view/55209454/2sBYHRVMfk |
| Backend code       | https://github.com/Hasnat-Sayed/gearup-backend             |
| API integration    | [API_INTEGRATION.md](API_INTEGRATION.md)                   |

## Features

**Everyone**

- Search, filter and sort gear. The filters live in the address, so a search can be shared.
- Gear pages with a photo gallery, live availability, reviews and similar gear.
- Light and dark theme, on every screen size from 320px up.

**Customer**

- Pick rental dates and add gear to a bag that survives a page reload.
- The bag splits into one order per provider and set of dates.
- Follow each order from placed to returned, and cancel it before it is confirmed.
- Pay with Stripe, with success and cancel pages and a payment history.
- Review gear after returning it.

**Provider**

- Overview with earnings, active rentals and orders that need attention.
- Add, edit and delete gear, with photo upload and a live preview.
- Confirm orders and mark them as picked up and returned.

**Admin**

- Platform overview with totals, a monthly graph and orders by status.
- Search and filter users, and suspend or activate them.
- Moderate listings and rentals, manage categories and see every payment.

## Tech stack

| Part          | Tools                                             |
| ------------- | ------------------------------------------------- |
| Framework     | Next.js 16 (App Router), React 19, TypeScript     |
| Styling       | Tailwind CSS 4, Radix UI, Lucide icons            |
| Motion        | Motion, CSS animations                            |
| Forms         | React Hook Form, Zod                              |
| Data          | Server Components, Server Actions, native `fetch` |
| Login         | JWT in httpOnly cookies, checked in `proxy.ts`    |
| Bag           | Zustand, saved in the browser                     |
| Payment       | Stripe Checkout, through the backend              |
| Photo hosting | ImgBB                                             |

## Run it on your computer

You need Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/Hasnat-Sayed/gearup-frontend.git
cd gearup-frontend
pnpm install
```

Copy `.env.example` to `.env.local` and fill it in:

| Name                  | What it is                                                                  |
| --------------------- | --------------------------------------------------------------------------- |
| `BACKEND_API_URL`     | Address of the GearUp API, without a slash at the end                       |
| `JWT_ACCESS_SECRET`   | The same value as in the backend                                            |
| `JWT_REFRESH_SECRET`  | The same value as in the backend                                            |
| `IMGBB_API_KEY`       | Free key from [api.imgbb.com](https://api.imgbb.com), for gear photos       |
| `NEXT_PUBLIC_APP_URL` | Address of this site, for link previews and the sitemap. Optional on Vercel |

Then start it:

```bash
pnpm dev
```

Open http://localhost:5173. The backend sends people back to this address after a Stripe payment, so keep the port.

To try a payment, use Stripe's test card `4242 4242 4242 4242` with any future date and any CVC.

### Scripts

| Command          | What it does              |
| ---------------- | ------------------------- |
| `pnpm dev`       | Starts the dev server     |
| `pnpm build`     | Builds for production     |
| `pnpm start`     | Runs the production build |
| `pnpm lint`      | Checks the code style     |
| `pnpm typecheck` | Checks the types          |

## Folders

```
app/
├── (public)/        # home, gear, bag, about, contact, payment result
├── (auth)/          # log in and sign up
└── dashboard/       # customer, provider, admin and profile
actions/             # Server Actions, called by forms and buttons
services/            # one file per backend module, every API call lives here
components/          # UI, grouped by feature
lib/                 # API client, login helpers, validation, formatting
stores/              # the rental bag
types/               # shapes of the backend's data
proxy.ts             # login and role checks before a page opens
```

## How it works

- **Data** is loaded on the server, so the backend address and the login tokens never reach the browser's JavaScript.
- **Changes** go through Server Actions, which check the input again with Zod before calling the API.
- **Roles** are checked twice: `proxy.ts` sends people to their own dashboard, and the backend checks the role on every request.
- **Errors** always end in something useful: a message next to the field, a toast, or a page with a "Try again" button.

[API_INTEGRATION.md](API_INTEGRATION.md) explains this in detail and lists every endpoint.

## Deploy on Vercel

1. Import the repository in Vercel and add the variables from the table above. Leave out `NEXT_PUBLIC_APP_URL` unless you use your own domain.
2. In the backend's project, set `APP_URL` to the address of the new site, without a slash at the end, and redeploy it. Stripe uses it to send people back after paying.

# API integration

How the GearUp frontend uses the [GearUp REST API](https://documenter.getpostman.com/view/55209454/2sBYHRVMfk).

- **Base URL:** `BACKEND_API_URL` + `/api`
- **Endpoints used:** 31 of 32. The last one is the webhook that Stripe calls itself.

## How a request travels

```
Reading:   page (Server Component) -> services/*.ts -> serverFetch -> backend
Changing:  form or button -> actions/*.ts (Server Action) -> services/*.ts -> serverFetch -> backend
```

The browser never calls the backend directly. Every call goes through `serverFetch` in [lib/api/server-fetch.ts](lib/api/server-fetch.ts), which:

1. adds `Authorization: Bearer <access token>` from the cookie when the call needs a login,
2. gives up after 15 seconds,
3. reads the backend's answer and returns its `data` and `meta`,
4. throws one kind of error, `ApiError`, for everything that goes wrong.

Every answer from the backend has the same shape:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Gear items fetched successfully",
  "data": [],
  "meta": { "page": 1, "limit": 10, "total": 42, "totalPages": 5 }
}
```

## Endpoints

### Auth: [services/auth.ts](services/auth.ts)

| Method | Endpoint              | Role   | Used for                                                        |
| ------ | --------------------- | ------ | --------------------------------------------------------------- |
| POST   | `/auth/login`         | Public | Log in, and straight after signing up                           |
| POST   | `/auth/refresh-token` | Public | A new access token when it runs out, and after a profile change |
| POST   | `/auth/logout`        | Public | Log out                                                         |

### Users: [services/users.ts](services/users.ts)

| Method | Endpoint          | Role     | Used for                      |
| ------ | ----------------- | -------- | ----------------------------- |
| POST   | `/users/register` | Public   | Sign up as renter or provider |
| GET    | `/users/me`       | Any user | Profile page                  |
| PATCH  | `/users/me`       | Any user | Save name and phone           |

### Categories: [services/categories.ts](services/categories.ts)

| Method | Endpoint          | Role   | Used for                                       |
| ------ | ----------------- | ------ | ---------------------------------------------- |
| GET    | `/categories`     | Public | Home page, gear filters, gear form, admin page |
| POST   | `/categories`     | Admin  | Add a category                                 |
| DELETE | `/categories/:id` | Admin  | Delete a category without gear                 |

### Gear: [services/gear.ts](services/gear.ts)

| Method | Endpoint               | Role            | Used for                                          |
| ------ | ---------------------- | --------------- | ------------------------------------------------- |
| GET    | `/gear-items`          | Public          | Browse page, home page, similar gear, sitemap     |
| GET    | `/gear-items/:id`      | Public          | Gear page, edit form, stock check before ordering |
| GET    | `/gear-items/my-items` | Provider        | Inventory and provider overview                   |
| POST   | `/gear-items`          | Provider        | Add gear                                          |
| PATCH  | `/gear-items/:id`      | Provider, Admin | Edit gear (the app offers this to the provider)   |
| DELETE | `/gear-items/:id`      | Provider, Admin | Delete gear, from the inventory or admin listings |

`GET /gear-items` takes `searchTerm`, `category`, `brand`, `minPrice`, `maxPrice`, `availableOnly`, `sortBy`, `sortOrder`, `page` and `limit`. The Browse page uses all of them.

### Rental orders: [services/orders.ts](services/orders.ts)

| Method | Endpoint                         | Role            | Used for                                  |
| ------ | -------------------------------- | --------------- | ----------------------------------------- |
| POST   | `/rental-orders`                 | Customer        | Place the orders in the bag               |
| GET    | `/rental-orders/my-orders`       | Customer        | My rentals and customer overview          |
| GET    | `/rental-orders/provider-orders` | Provider        | Incoming orders and provider overview     |
| GET    | `/rental-orders/:id`             | Any user        | Order page of every role                  |
| PATCH  | `/rental-orders/:id/cancel`      | Customer        | Cancel while the order is still placed    |
| PATCH  | `/rental-orders/:id/status`      | Provider, Admin | Confirm, mark picked up and mark returned |

```
PLACED -> CONFIRMED -> PAID -> PICKED_UP -> RETURNED
   └-> CANCELLED
```

### Payments: [services/payments.ts](services/payments.ts)

| Method | Endpoint            | Role            | Used for                                       |
| ------ | ------------------- | --------------- | ---------------------------------------------- |
| POST   | `/payments/create`  | Customer        | Get the Stripe Checkout address                |
| POST   | `/payments/confirm` | Customer, Admin | Check the payment on the success page          |
| GET    | `/payments`         | Any user        | Payments page. The backend picks whose to send |
| GET    | `/payments/:id`     | Any user        | Payment details in the side panel              |
| POST   | `/payments/webhook` | Stripe only     | Not called by the frontend                     |

### Reviews: [services/reviews.ts](services/reviews.ts)

| Method | Endpoint                 | Role     | Used for                          |
| ------ | ------------------------ | -------- | --------------------------------- |
| GET    | `/reviews/gear-item/:id` | Public   | Reviews on a gear page, in pages  |
| POST   | `/reviews`               | Customer | Review gear from a returned order |

### Admin: [services/admin.ts](services/admin.ts)

| Method | Endpoint            | Role  | Used for                                         |
| ------ | ------------------- | ----- | ------------------------------------------------ |
| GET    | `/admin/users`      | Admin | Users page, overview, provider names on payments |
| PATCH  | `/admin/users/:id`  | Admin | Suspend or activate a user                       |
| GET    | `/admin/gear-items` | Admin | Gear listings, overview, listings per category   |
| GET    | `/admin/rentals`    | Admin | Rentals, overview, renter names on payments      |

## Login and roles

1. `POST /auth/login` returns an access token and a refresh token. The Server Action saves both in **httpOnly cookies**, so scripts in the browser can't read them.
2. Before a page opens, [proxy.ts](proxy.ts) verifies the access token. If it has run out, the proxy asks `/auth/refresh-token` for a new one, and the visitor notices nothing.
3. The proxy also checks the role. A customer who opens an admin address lands on their own dashboard, and a visitor lands on the login page and returns to the page they wanted after logging in.
4. The backend checks the token and role again on every request, so the proxy is a convenience and not the only lock.

## Paying with Stripe

1. The customer presses **Pay** on a confirmed order. `POST /payments/create` returns a Stripe Checkout address, and the browser goes there. Card details never touch GearUp.
2. Stripe sends the customer back to `/payment/success?session_id=...` or `/payment/cancel`.
3. The success page calls `POST /payments/confirm`, and the backend asks Stripe whether the money arrived.
4. Stripe also calls the backend's webhook, so the order becomes paid even if the customer closes the tab.

## Uploading photos

Photos go from the form to a Server Action ([actions/uploads.ts](actions/uploads.ts)), which sends them to ImgBB. The ImgBB key stays on the server. The backend only stores the photo's address. If the upload fails, the provider can paste a link instead.

## Caching

Only public data is cached. Anything that belongs to a logged-in user is always loaded fresh.

| Data       | Kept for  | Cleared right away when                                         |
| ---------- | --------- | --------------------------------------------------------------- |
| Categories | 5 minutes | An admin adds or deletes one                                    |
| Gear       | 1 minute  | Gear is added, edited or deleted, or an order changes the stock |
| Reviews    | 1 minute  | Someone posts a review                                          |

## Errors

`ApiError` carries the status, the backend's message and the messages per field.

| What happens               | What the visitor sees                                                          |
| -------------------------- | ------------------------------------------------------------------------------ |
| 400 with field errors      | The message under the right field                                              |
| 400, 403, 409              | A message that explains why, such as "It still has gear in it."                |
| 404                        | A "not found" page with a way back                                             |
| 500, no answer, over 15 s  | "We lost the signal" with **Try again** on pages, a toast on buttons and forms |
| A crash in the page itself | An error page with **Try again**. The navbar or sidebar stays                  |

## Where the API shaped the design

- **One order has one date range,** and any provider in an order can confirm all of it. So the bag makes a separate order for each provider and set of dates ([lib/bag-groups.ts](lib/bag-groups.ts)).
- **Payments come without names.** The admin's Payments page matches them with `/admin/rentals` and `/admin/users`.
- **There is no list of brands.** The brand filter is built from the 100 newest gear items.
- **There is no "my reviews" endpoint.** To know whether a customer already reviewed something, the app looks through that gear's reviews.
- **The name is stored in the access token.** After a profile change the app gets a new token, so the header shows the new name at once.

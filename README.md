# ShopEasy — Landing Page

An animated recreation of the ShopEasy premium e-commerce landing page,
with Supabase wired up for the newsletter signup, keys kept in `.env`.

## Project structure

```
shopeasy/
├── index.html
├── package.json
├── .env.example         # template — copy to .env and fill in your keys
├── .env                 # your real keys (git-ignored, not committed)
├── .gitignore
├── css/
│   └── style.css
├── js/
│   ├── supabase-client.js   # reads keys from .env via Vite
│   ├── newsletter.js        # newsletter form wired to Supabase
│   └── main.js               # scroll reveals, stat counters, hero parallax
└── README.md
```

## Setup

```bash
cd shopeasy
npm install
cp .env.example .env     # then open .env and paste in your real Supabase values
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

To build static files for deployment:
```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## Why `.env` — and what it does and doesn't do

`.env` keeps your Supabase URL and anon key out of git and lets you use
different values across environments (local, staging, production). Vite
reads `.env` at build time and inlines any variable prefixed `VITE_` into
the bundle.

**Important:** this doesn't make the key secret from end users. Once built,
the key is still present in the JavaScript your browser downloads — anyone
can view it in dev tools. That's expected: the Supabase **anon key is
designed to be public**. Real protection comes from **Row Level Security
(RLS) policies** on your tables (see below), not from hiding this key.
Never put your **service_role** key (a different, genuinely secret key from
the same API settings page) in any front-end code — that one bypasses RLS
entirely and must only ever live on a server.

## Adding Supabase

### 1. Create a project
[supabase.com](https://supabase.com) → New Project → once ready, go to
**Project Settings → API** and copy the **Project URL** and **anon public key**
into your `.env`.

### 2. Create the subscribers table
Run this in the Supabase SQL editor:

```sql
create table subscribers (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  created_at timestamp default now()
);

alter table subscribers enable row level security;

create policy "Anyone can subscribe"
on subscribers for insert
to anon
with check (true);
```

This is what makes the footer newsletter form actually save emails.

### 3. Extending further

**Auth (sign in / sign up)**:
```js
import { supabase } from './supabase-client.js';

await supabase.auth.signUp({ email, password });
await supabase.auth.signInWithPassword({ email, password });
```

**Real product data** — create a `products` table, then:
```js
const { data: products } = await supabase.from('products').select('*');
```

### Deploying

When deploying (Vercel, Netlify, etc.), don't upload your `.env` file —
instead add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment
variables in your host's dashboard. The build step reads them the same way.

### The ceiling of this setup

This is still a static site under the hood — great for public reads, simple
auth, and forms like this one, all protected by RLS. It can't do
server-side sessions, protected routes, or secure Stripe webhooks, since
there's no server. For the full app (checkout, admin dashboard, protected
accounts), the next step is a real Next.js project with server-side
Supabase auth and Stripe — best built in an environment like Claude Code
where the app can be scaffolded, run, and deployed.

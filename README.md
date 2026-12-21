# Prep-AI

Prep-AI is an AI-assisted interview practice app. Users can prepare for technical
or HR interviews, optionally tailor practice using a PDF resume, and review
feedback and performance reports.

## Features

- Google sign-in through Firebase Authentication
- Role- and experience-based technical or HR interview practice
- Optional resume upload and AI-generated interview questions
- Voice input and spoken AI questions in supported browsers
- Interview history, performance charts, and downloadable PDF reports
- Credit plans and Razorpay payments

## Tech stack

- **Client:** React, Vite, Tailwind CSS, Redux Toolkit
- **Server:** Node.js, Express, MongoDB/Mongoose
- **Integrations:** Firebase Authentication, OpenRouter, Razorpay

## Requirements

- Node.js and npm
- A MongoDB database
- Firebase project with Google sign-in enabled
- OpenRouter API key
- Razorpay account and API keys (for payments)

## Configuration

Create `server/.env`:

```env
PORT=8000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

`PORT` is optional; the server defaults to `8000`.

Create `client/.env`:

```env
VITE_FIREBASE_APIKEY=your_firebase_web_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

The Firebase project configuration is in `client/src/utils/firebase.js`. Enable
Google as a sign-in provider in Firebase Authentication. Keep private credentials
such as `JWT_SECRET`, `OPENROUTER_API_KEY`, and `RAZORPAY_KEY_SECRET` in the
server environment only; do not put them in client-side `VITE_` variables.

## Run locally

Install dependencies and start the server:

```powershell
cd server
npm install
npm run dev
```

In a second terminal, install dependencies and start the client:

```powershell
cd client
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The client expects the API
at `http://localhost:8000`, and the server's CORS configuration allows the
client origin `http://localhost:5173`.

## Available scripts

Run these from the corresponding `client` or `server` directory:

| Directory | Command | Purpose |
| --- | --- | --- |
| `client` | `npm run dev` | Start the Vite development server |
| `client` | `npm run build` | Create the production client bundle |
| `client` | `npm run lint` | Run Oxlint |
| `client` | `npm run preview` | Preview the production client bundle |
| `server` | `npm run dev` | Start the API server with Nodemon |
| `server` | `npm start` | Start the API server |

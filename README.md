# Expense Tracker

A beginner-friendly full-stack Expense Tracker using React, Express, and PostgreSQL. Authentication is deliberately not included; new expenses use `user_id = 1`.

## Run the backend

1. In `backend`, copy `.env.example` to `.env` and fill in your PostgreSQL credentials.
2. Run `npm install`.
3. Run `npm run dev`.

## Run the frontend

1. In another terminal, move to `frontend`.
2. Run `npm install`.
3. Run `npm run dev` and open the Vite URL shown in the terminal.

The database must contain the existing `users` and `expenses` tables described in the project brief.

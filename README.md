# SportsWorld

A basketball management application built as a web development exam project in autumn 2025.

## Authors

This project was developed together by:
- Michelle (https://github.com/michellenguyeen)
- Braden (https://github.com/eBradenMcK)

## Features

- Browse and search for players.
- Add, edit and delete players.
- Upload player images.
- Purchase players and track the budget.

## Technologies

React, TypeScript, Vite, Tailwind CSS, C#, ASP.NET Core, Entity Framework Core, and SQLite.

## Run Locally

Requires Node.js, npm, and .NET 9 SDK.

Start the backend:

```bash
cd SportsWorldAPI
dotnet restore
dotnet run --launch-profile http
```

In a separate terminal, start the frontend:

```bash
cd SportsWorld/sportsworld
npm install
npm run dev
```

Open the address shown in the frontend terminal. Keep both terminals running.

## Project Context

This project was created as part of a web development exam. It demonstrates frontend development, REST API integration, database operations, image uploads and shared application state.

## Notes

- The application is intended to run locally.
- The frontend uses API URLs pointing to `http://localhost:5031`.
- The database contains demo data.
- This repository is shared as a portfolio project. External contributions are not currently being accepted.

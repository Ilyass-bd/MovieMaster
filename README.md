# MovieMaster

A movie management app: add, edit and delete movies from a React front end backed by a .NET 8 API.

**Built with:** .NET 8 minimal APIs, MediatR, Entity Framework Core, SQLite, React, TypeScript and Vite.

## How it is organised

| Project | Role |
|---|---|
| `Movies.Domain` | Entities |
| `Movies.Application` | Commands, queries and validation |
| `Movies.infrastructure` | Database context and migrations |
| `Movies.Contracts` | Requests, responses and errors |
| `Movies.Presentation` | API endpoints and the React client |

## Run it

You need the .NET 8 SDK and Node.js.

Start the API (a small SQLite database with sample movies is included):

```powershell
cd Movies.Presentation
dotnet run --launch-profile http
```

Start the client in a second terminal:

```powershell
cd Movies.Presentation/Client/movies
npm install
npm run dev
```

The API runs on http://localhost:5086, with its documentation at `/swagger`.

## API routes

| Method | Route |
|---|---|
| GET | `/api/movies` |
| GET | `/api/movies/{id}` |
| POST | `/api/movies` |
| PUT | `/api/movies/{id}` |
| DELETE | `/api/movies/{id}` |

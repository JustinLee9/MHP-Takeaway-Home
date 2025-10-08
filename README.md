# Movie Search & Favorites App

A movie search app built with NestJS backend and Next.js frontend.

## Setup

### Backend

```bash
cd backend
npm install
```

Create `.env` file:
```
OMDB_API_KEY=your_key_here
```

Run the server:
```bash
npm run start:dev
```

Backend runs on `http://localhost:3000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3001`

## API Endpoints

**Search movies:**
```
GET /movies/search?q=hello
```

**Add favorite:**
```
POST /movies/favorites
Body: { "imdbID": "tt3766394" }
```

**Get favorites:**
```
GET /movies/favorites
```

**Delete favorite:**
```
DELETE /movies/favorites/:imdbID
```

## How It Works

**Backend**: NestJS controller handles HTTP requests and passes them to a service. The service calls the OMDb API and returns only the fields we need (imdbID, Title, Year, Poster). Favorites are stored in a simple array that resets when the server restarts.

**Frontend**: Two pages - search page to find movies and favorites page to view saved movies. Uses TanStack Query to fetch data and handle caching. When you add or remove a favorite, the app updates both pages automatically.

## Design Decisions

**In-memory storage**: Favorites reset on server restart. This meets the requirements but would need a database for production.

**Client-side rendering**: The app is interactive so CSR made sense over SSR.

**TanStack Query**: Handles data fetching, caching, and loading states. Cleaner than managing it manually with useState/useEffect.

## For Production

Would need to add:
- Database (MongoDB, Firebase, or Cosmos DB) instead of in-memory storage
- User authentication with JWT
- Input validation on endpoints
- Error logging (Sentry)
- Rate limiting
- HTTPS/SSL
- Docker containerization
- CI/CD pipeline
- Proper error handling and retry logic

## Bonus Features

- Infinite scrolling on search results
- Mobile responsive design

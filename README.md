# Movies TT

A React + Vite frontend application for managing and browsing movies.

---

## Features

- Browse, add, edit, and delete movies
- Integrated with a backend API
- Dockerized for easy deployment

---

## Main Functionality / Pages

1. **Authentication (Login / Register)**
   - Users can log in or register to access the app.

2. **Movie List**
   - View a list of movies
   - Search movies by title or actor name

3. **Add Movie / Import Movies**
   - Add a new movie manually via a form
   - Import multiple movies from a file

4. **Movie Info Page**
   - View detailed information about a selected movie
   - Edit movie details or delete the movie

---

## Local Development

1. Clone the repository:

```bash
git clone https://github.com/stadnytskyi-ivan/movies-tt.git
cd movies-tt
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env.local file in the root:
```bash
VITE_API_URL=http://localhost:8000/api/v1
```

4. Start the development server:
```bash
npm run dev
```

# Build and run Docker image
## Build with a custom API URL
```bash
docker build --build-arg VITE_API_URL=http://localhost:8000/api/v1 -t movies-tt .
```

## Run the container
```bash
docker run --name movies-tt -p 3000:3000 movies-tt
```

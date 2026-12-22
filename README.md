# Fakeflix

Fakeflix is a web application that borrows the conventions of the major streaming and VOD platforms. It lets you explore movies and series by genre or by trend.

The goal is not to watch content on the platform, but to help you decide what to watch and point you to the right platform.

It is a personal, educational project with its own brand identity, not affiliated with any real service.

## Project status

Development is ongoing. Movies can already be explored through trends, genres and detail pages. Series are not available yet.

### Planned

- A quiz to help users choose a movie or series for a good evening, based on their preferences and viewing history.

## Tech stack

| Layer    | Technologies                                                               |
| -------- | -------------------------------------------------------------------------- |
| Frontend | Angular 18 (standalone components, signals), NgRx, RxJS, strict TypeScript |
| Backend  | Java 25, Spring Boot 4 (REST API, Spring Cache), Lombok, Maven             |
| Data     | [TMDB API](https://developer.themoviedb.org/docs)                          |
| Tests    | Jasmine and Karma (frontend), Spring Boot Test (backend)                   |

## Architecture

The repository holds two applications. The frontend only talks to the Fakeflix API, which is the only one calling TMDB and keeps the TMDB token on the server side.

```
Angular app  ──HTTP──>  Spring Boot API  ──HTTP──>  TMDB API
```

```
fakeflix/
├── fakeflix-front/src/app/
│   ├── pages/              Routed views (home, genre, movie details, not found)
│   ├── components/         Reusable components, design system in components/ui
│   ├── services/           View logic (movies) and HTTP calls
│   ├── store/              NgRx actions, reducer, effects and facade
│   └── models/             TypeScript types
├── fakeflix-api/src/main/java/com/example/fakeflix_api/
│   ├── controllers/        REST endpoints
│   ├── services/           Business logic and caching
│   ├── external_clients/   TMDB client
│   ├── dtos/               Data transfer objects
│   └── configs/            CORS and TMDB client configuration
└── makefile
```

### Frontend

State management follows the Facade + Store pattern. Components never call HTTP services or the store directly.

```
Component → Service → Facade → Store → Effects → HttpService → API
```

### Backend

A layered REST API. Responses from TMDB are cached in memory.

```
Controller → Service → TmdbClient → TMDB
```

| Method and path                                   | Description       |
| ------------------------------------------------- | ----------------- |
| `GET /api/movies/trend/{period}/{lang}`           | Trending movies   |
| `GET /api/movies/types/{lang}`                    | List of genres    |
| `GET /api/movies/discover/{typeId}/{page}/{lang}` | Movies of a genre |
| `GET /api/movies/movie/{id}/{lang}`               | Movie details     |

## Getting started

### Prerequisites

- Node.js and npm
- JDK 25
- A TMDB API read access token

### Backend

Create `fakeflix-api/.env`:

```properties
ACCESS_TOKEN=your_tmdb_read_access_token
# Optional, defaults to http://localhost:4200
CORS_ALLOWED_ORIGINS=http://localhost:4200
```

Then start the API on `http://localhost:8080`:

```bash
cd fakeflix-api
./mvnw spring-boot:run
```

### Frontend

```bash
npm --prefix ./fakeflix-front install
make front
```

The app is served on `http://localhost:4200`.

### Tests

```bash
make testf                          # frontend
cd fakeflix-api && ./mvnw test      # backend
```

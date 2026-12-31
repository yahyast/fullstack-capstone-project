# GiftLink - Full Stack Capstone Project

GiftLink connects people who want to give away household items they no longer
need with people who prefer to recycle and find free items instead of buying
new ones. This repository is the IBM Full Stack JavaScript Developer capstone
project and contains the user stories, MongoDB data, Express backend, sentiment
microservice, React frontend, CI/CD workflow and deployment files.

## Repository layout

| Path | Description |
| --- | --- |
| `.github/ISSUE_TEMPLATE/user-story.md` | User story template used for the GitHub issues |
| `.github/workflows/main.yml` | GitHub Actions CI/CD workflow (`lint_js` and `client_build` jobs) |
| `giftlink-backend/` | Express + MongoDB REST API on port 3060 |
| `giftlink-backend/models/db.js` | MongoDB connection helper (`await client.connect()`) |
| `giftlink-backend/routes/giftRoutes.js` | `/api/gifts` and `/api/gifts/:id` endpoints |
| `giftlink-backend/routes/searchRoutes.js` | `/api/search` filtering by name, category, condition and age |
| `giftlink-backend/routes/authRoutes.js` | Register, login and profile update endpoints |
| `giftlink-backend/util/import-mongo/` | Seed data (16 gift documents) and import script |
| `giftlink-frontend/` | React single-page application built with Vite |
| `sentiment/` | Natural-language sentiment analysis microservice |
| `giftwebsite/` | Express static server that hosts the production frontend on port 9000 |
| `deploymongo.yml` | Kubernetes manifest for MongoDB |
| `deployment.yml` | Kubernetes manifest for the backend service |
| `docker-compose.yml` | Local container deployment of MongoDB, backend and frontend |

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/gifts` | List all gifts |
| GET | `/api/gifts/:id` | Retrieve one gift by its id |
| GET | `/api/search?name=&category=&condition=&age_years=` | Search and filter gifts |
| GET | `/api/gifts/search?...` | Alias for the search service |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT |
| PUT | `/api/auth/update` | Update the authenticated user's profile |
| POST | `/sentiment` | Score the sentiment of a sentence (sentiment service) |

## Running locally

### 1. MongoDB and seed data

```bash
docker run -d --name giftlink-mongo -p 27017:27017 mongo:7
docker cp giftlink-backend/util/import-mongo/gifts.json giftlink-mongo:/tmp/gifts.json
docker exec giftlink-mongo mongoimport --db giftdb --collection gifts --file /tmp/gifts.json --jsonArray
```

Alternatively, with the backend dependencies installed:

```bash
cd giftlink-backend
npm install
npm run import
```

### 2. Backend

```bash
cd giftlink-backend
npm install
MONGO_URL=mongodb://127.0.0.1:27017 JWT_SECRET=giftlink-development-secret npm start
```

The API listens on `http://localhost:3060`.

### 3. Frontend

```bash
cd giftlink-frontend
npm install
VITE_BACKEND_URL=http://localhost:3060 npm run build
```

Copy `giftlink-frontend/dist` to `giftwebsite/build`, then:

```bash
cd giftwebsite
npm install
npm start
```

The deployed frontend is served on `http://localhost:9000`.

### 4. Sentiment service

```bash
cd sentiment
npm install
npm start
```

The sentiment service listens on `http://localhost:3001`.

## Container deployment

```bash
docker compose up -d --build
```

This starts MongoDB on port 27017, the backend on port 3060 and the frontend on
port 9000.

## CI/CD

The GitHub Actions workflow in `.github/workflows/main.yml` runs on every push
to `main`:

- `lint_js` checks the backend, sentiment and static-server JavaScript files with ESLint.
- `client_build` installs the frontend dependencies and builds the React client with Vite.

## Example cURL commands

```bash
curl -s http://localhost:3060/api/gifts

curl -s -X POST http://localhost:3060/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Yahya","lastName":"Setiawan","email":"yahya@example.com","password":"giftlink123"}'

curl -s -X POST http://localhost:3060/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"yahya@example.com","password":"giftlink123"}'

curl -s http://localhost:3060/api/gifts/<gift-id>

curl -s "http://localhost:3060/api/search?category=Electronics"
```

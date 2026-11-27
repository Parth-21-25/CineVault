# 🎬 CineVault

A full-stack movie management platform to manage, search, filter, sort and track movies.
Built with Spring Boot and React, secured with JWT and Google OAuth 2.0, cached with Redis, and containerized with Docker.

**Live demo:** https://cinevaultx.netlify.app/

## Features
- Manage movies with full CRUD through 10+ RESTful APIs
- Dynamic search, filtering and sorting using Spring Data JPA Specifications
- Track movies (watchlist / status) 
- Authentication with JWT and Google OAuth 2.0
- Role-based authorization (e.g., Admin / User) on both APIs and frontend navigation
- Redis caching for frequently accessed queries, reducing API latency by ~500 ms
- Request validation and global exception handling
- Responsive React.js frontend with forms and role-based navigation

## Tech Stack
| Layer    | Technologies                                        |
|----------|-----------------------------------------------------|
| Backend  | Java, Spring Boot, Spring Data JPA, Spring Security |
| Frontend | React.js(Vite), Bootstrap, CSS, HTML                |
| Database | PostgreSQL                                          |
| Caching  | Redis                                               |
| Auth     | JWT, Google OAuth 2.0                               |
| Testing  | JUnit (service and controller layers)               |
| DevOps   | Docker, Docker Compose, cloud deployment            |

## Project Structure
```
CineVault
├── src/                  # Spring Boot backend
│   ├── Controller/       # REST controllers
│   ├── Service/          # Business logic
│   ├── Repository/       # JPA repositories and Specifications
│   ├── Mapper/           # Data transfer objects
│   ├── Entity/           # JPA entities
│   ├── Security/         # JWT, OAuth2, role-based config
│   └── specification/    # Specification class
├── frontend/             # React application
├── Dockerfile
├── docker-compose.yml    # Backend + PostgreSQL + Redis
└── pom.xml
```


## Getting Started

### Prerequisites
- Java [17+]
- Maven
- Node.js and npm
- Docker and Docker Compose 

### 1. Clone the repository
```bash
git clone https://github.com/Parth-21-25/CineVault.git
cd CineVault
```

### 2. Configure environment variables
Backend:
```
DB_URL=jdbc:postgresql://localhost:5432/cinevault
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
REDIS_HOST=localhost
REDIS_PORT=6379
```
Frontend (`frontend/.env`, copy from `.env.example`):
```
REACT_APP_API_URL=http://localhost:8080
```
(Use `VITE_API_URL` if you use Vite.)

### 3. Run with Docker (backend, PostgreSQL, Redis)
```bash
docker-compose up --build
```

### 4. Or run locally
```bash
# Backend
mvn spring-boot:run

# Frontend (in a new terminal)
cd frontend
npm install
npm run dev
```
- Backend: `http://localhost:8080`
- Frontend: `http://localhost:3000`

## Running Tests
```bash
mvn test
```

## API Overview
| Method | Endpoint                | Description                 | Access        |
|--------|-------------------------|-----------------------------|---------------|
| POST   | `/api/auth/login`       | Login and receive JWT       | Public        |
| POST   | `/api/auth/register`    | Register a user             | Public        |
| GET    | `/api/movies`           | Search, filter, sort movies | Authenticated |
| GET    | `/api/movies/{id}`      | Get movie details           | Authenticated |
| POST   | `/api/movies`           | Add a movie                 | Admin         |
| PUT    | `/api/movies/{id}`      | Update a movie              | Admin         |
| DELETE | `/api/movies/{id}`      | Delete a movie              | Admin         |
| POST   | `/api/watched/{movieId}`| mark movie as watched       | USER          |
| DELETE | `/api/watched/{movieId}`| unmarked movie as watched   | USER          |
| GET    | `/api/watched`          | Get all watched movies      | USER          |


## Author
**Parth Nagori**
GitHub: https://github.com/Parth-21-25
Email : parthnagori0312@gmail.com
# TaskFlow
React + Tailwind + Redux Toolkit + Context (frontend) | Spring Boot / Java 17 (backend)

## Run backend (port 8080)
cd backend && mvn spring-boot:run

## Run frontend (port 5173)
cd frontend && npm install && npm run dev

Open http://localhost:5173

## Architecture
React UI -> Redux thunks -> REST -> Controller -> Service -> Repository (in-memory; swap for a DB)
Redux = shared server data (tasks). Context = UI preference (theme).

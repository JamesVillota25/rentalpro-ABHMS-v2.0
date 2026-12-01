# Local Development Runbook

## Prerequisites
- Windows 11, macOS, or Linux.
- Node.js 22.12+ and npm.
- Java 21 JDK.
- Maven 3.9+.
- Docker Desktop with Docker Compose.
- Git.

## Get the project
```powershell
git clone -b development https://github.com/JamesVillota25/rentalpro-ABHMS-v2.0.git
cd rentalpro-ABHMS-v2.0
```

## Start PostgreSQL
From the repository root:
```powershell
docker compose up -d postgres
docker compose ps
```
Compose reads a root `.env` file automatically for PostgreSQL settings. To customize values, copy `.env.example` to `.env` and change the database name/user/password. Important: Spring Boot does not automatically load this root `.env` file. If you change credentials, set matching variables in the backend PowerShell terminal before starting Maven, for example:

```powershell
$env:DB_URL = "jdbc:postgresql://localhost:5432/abhms"
$env:DB_USERNAME = "abhms"
$env:DB_PASSWORD = "your-local-password"
mvn spring-boot:run
```

Never reuse development credentials outside a local environment.

## Start the API
In a second terminal:
```powershell
cd backend
mvn spring-boot:run
``
Check `http://localhost:8080/api/health`. Expected response:
```json
{"status":"UP","service":"abhms-api"}
```

## Start the frontend
In a third terminal:
```powershell
cd frontend
npm install
npm run dev
``
Open `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:8080`.

## Stop local services
Stop frontend/backend with Ctrl+C. Stop PostgreSQL while preserving its named data volume:
```powershell
docker compose down
``
The destructive command `docker compose down -v` deletes the local database volume and all data. Use it only when that data is disposable or backed up.

## Current limitations
UI routes are placeholders. The API health endpoint is the only intended public application endpoint. Authentication, business APIs, domain tables, and Flyway migrations are not implemented. A successful health response does not mean the business system is operational.

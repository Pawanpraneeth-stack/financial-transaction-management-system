# Financial Transaction Management System

A beginner-friendly full-stack demo using React, Spring Boot, MySQL, Docker Compose, and Jenkins.

## Features
- Create bank accounts
- Deposit and withdraw
- Transfer between accounts
- View account balances and transaction history
- MySQL persistence
- Dockerized frontend and backend
- Jenkins pipeline for build and deployment

> Demo/educational project only. It is not suitable for real banking or production financial transactions.

## Requirements
- Docker Engine and Docker Compose plugin
- Git
- For local development without Docker: Java 17, Maven, Node.js 20+

## Run the complete application with Docker
1. Clone the repository.
2. Open a terminal in the project root.
3. Run:

```bash
docker compose up --build -d
```

4. Open the frontend: http://localhost:3000
5. Backend API: http://localhost:8080/api
6. MySQL is available inside the Docker network on port 3306.

Stop the application:

```bash
docker compose down
```

Stop and delete the database volume (this deletes stored data):

```bash
docker compose down -v
```

## Default demo accounts
On the first startup, the backend creates:
- ACC1001 — Pawan — ₹10,000.00
- ACC1002 — Praneeth — ₹5,000.00

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/accounts` | List accounts |
| POST | `/api/accounts` | Create account |
| GET | `/api/transactions` | List transactions |
| POST | `/api/transactions` | Deposit, withdraw, or transfer |

Example deposit:

```json
{
  "type": "DEPOSIT",
  "sourceAccountId": 1,
  "amount": 500,
  "description": "Cash deposit"
}
```

Example withdrawal:

```json
{
  "type": "WITHDRAW",
  "sourceAccountId": 1,
  "amount": 100,
  "description": "ATM withdrawal"
}
```

Example transfer:

```json
{
  "type": "TRANSFER",
  "sourceAccountId": 1,
  "targetAccountId": 2,
  "amount": 250,
  "description": "Transfer to another account"
}
```

## Local development
Backend:

```bash
cd backend
mvn spring-boot:run
```

Frontend (in another terminal):

```bash
cd frontend
npm install
npm run dev
```

The Vite development server proxies `/api` requests to `http://localhost:8080`.

## Jenkins CI/CD
1. Install Jenkins and the Docker Pipeline support needed by your Jenkins installation.
2. Ensure the Jenkins agent can run Docker and Docker Compose.
3. Push this project to GitHub.
4. Create a Pipeline job and connect your GitHub repository.
5. Select `Pipeline script from SCM`, Git, your repository URL, and `Jenkinsfile`.
6. Run the pipeline.

The included pipeline checks out the source, builds the images, and deploys with Docker Compose on the Jenkins agent. For an EC2 deployment, run Jenkins on that EC2 instance or use an agent on the deployment host. Configure a webhook in GitHub to trigger builds on pushes.

## Important production improvements
Before real-world use, add authentication and role-based authorization, HTTPS, audit logging, idempotency keys, database migrations, stronger validation, secrets management, backups, monitoring, and security review. Use proper ledger accounting rather than treating this demo balance field as a production financial ledger.

## Multi-page frontend

The frontend now has three routes:
- `/` — Dashboard overview, balances, account list and recent transactions
- `/transactions` — Deposit, withdrawal, transfer and transaction history
- `/create-account` — Create a customer account and view registered accounts

The pages continue to use the existing Spring Boot REST API and MySQL database.
Frontend routes are configured for Nginx SPA fallback so direct navigation and browser refresh work.

### Local frontend setup

```bash
cd frontend
npm install
npm run dev
```

### Docker deployment

From the project root:

```bash
docker compose up --build -d
```

Open the frontend at `http://localhost:3000`.

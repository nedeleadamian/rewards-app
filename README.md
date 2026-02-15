# Rewards Application

## Project Overview
The Rewards Application is a full-stack project designed to manage user reward balances and display available offers from various partners. It consists of a Node.js/Express backend for handling business logic and an in-memory database, and a React/TypeScript frontend for the user interface.

## Tech Stack
- **Backend:** Node.js, Express, TypeScript
- **Frontend:** React, TypeScript, Vite
- **Data Store:** In-memory store (simulating a database)

## Setup & Run

### Prerequisites
- Node.js (v14+ recommended)
- npm

### Installation
1.  **Backend Dependencies:**
    Navigate to the root directory and install dependencies:
    ```bash
    npm install
    ```

2.  **Frontend Dependencies:**
    Navigate to the `frontend` directory and install dependencies:
    ```bash
    cd frontend && npm install
    ```

### Running the Application
You will need to run the backend and frontend in separate terminal windows.

1.  **Start Backend:**
    From the root directory:
    ```bash
    npm run dev
    ```
    The server will start on `http://localhost:3000`.

2.  **Start Frontend:**
    From the `frontend` directory:
    ```bash
    cd frontend && npm run dev
    ```
    The application will generally be accessible at `http://localhost:5173`.

## API Endpoints

### balances
- **GET /users/:id/balance**
  - Fetches the balance for a specific user.
  - Returns: `{ "userId": "string", "balance": number }`

- **POST /users/:id/balance/add**
  - Adds points to a user's balance.
  - Body: `{ "amount": number }`
  - Returns: `{ "userId": "string", "newBalance": number }`

- **POST /users/:id/balance/deduct**
  - Deducts points from a user's balance.
  - Body: `{ "amount": number }`
  - Returns: `{ "userId": "string", "newBalance": number }`

### offers
- **GET /offers**
  - Fetches a list of available offers. Aggregates data from multiple "slow" sources.
  - Returns: `[ { "id": "string", "title": "string", "points": number, "source": "string" }, ... ]`

### webhooks
- **POST /webhooks/partners/offers**
  - Webhook endpoint for receiving new offers from partners.
  - Body: `{ "id": "string", "title": "string", "points": number, "source": "string" }`

## Caching Strategy
The frontend implements a client-side caching strategy for the Offers list to optimize performance and reduce load on the "slow" backend endpoints.

- **Storage:** `localStorage` is used to persist offer data.
- **Duration:** Data is cached for **1 minute** (60 seconds).
- **Stale-While-Revalidate:** When the component loads, if cached data exists, it is displayed immediately ("stale" data). A background fetch is triggered to check for updates ("revalidate"). If the cache is expired, a blocking fetch occurs unless background validation is sufficient.
- **Auto-Refresh:** The offers list automatically refreshes every minute.

## Future Improvements
Short note: what you’d improve.
- **Database:** Replace the in-memory store with a real relational database like **PostgreSQL** to ensure data persistence and better concurrency handling.
- **Authentication:** Implement **JWT (JSON Web Tokens)** based authentication and authorization to secure user data and endpoints.
- **Testing:** Add comprehensive **unit and integration tests** for the Frontend components using Jest and React Testing Library.
- **Containerization:** Add **Docker** support (Dockerfile and docker-compose) for easy deployment and consistent development environments.
- **CI/CD:** Set up a **CI/CD pipeline** (e.g., GitHub Actions) to automate testing, linting, and deployment.
- **Validation:** Implement robust request validation (e.g., using `zod` or `joi`) on the backend to ensure data integrity.

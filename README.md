# GlowBook

Full-stack app to manage beauty and wellness services and their bookings.

- Register and list services (name, description, price, duration).
- Create bookings for a service (client, email, date, time) and list them with the service details.
- Validation and error messages in both the frontend and the API.

## Tech stack

| Layer    | Technology                                 |
| -------- | ------------------------------------------ |
| Frontend | Angular 21 (standalone components, signals, reactive forms) |
| Backend  | Node.js 22.12+ or 24, Express 5, mysql2    |
| Database | MySQL 8+ or MariaDB 10.5+                  |

## Project structure

```
glowbook/
├── backend/
│   └── src/
│       ├── config/        Database connection pool
│       ├── controllers/   Request handling and SQL queries
│       ├── middleware/    404 and error handling
│       ├── routes/        URL to controller mapping
│       ├── validators/    Input validation
│       ├── app.js         Express setup
│       └── server.js      Entry point
├── frontend/
│   └── src/app/
│       ├── core/          Models and API clients
│       ├── features/      services/ and bookings/ screens
│       └── shared/        Form validators
└── database/
    ├── schema.sql         Database and tables
    └── seed.sql           Optional sample data
```

## Run with Docker

With Docker running, from the project root:

```
docker compose up --build
```

Open http://localhost:8080. The first start creates the database and loads the
sample services; data is kept in a Docker volume between restarts.

| Command                  | Effect                                      |
| ------------------------ | ------------------------------------------- |
| `docker compose down`    | Stop the app and keep the data              |
| `docker compose down -v` | Stop the app and **delete all its data**    |

Optional variables, set in a `.env` file in the project root:

| Variable      | Default        | Description                                             |
| ------------- | -------------- | ------------------------------------------------------- |
| `APP_PORT`    | `8080`         | Port of the app on your machine                         |
| `DB_PASSWORD` | `glowbook`     | Database password; set it before the first start        |
| `APP_TZ`      | `America/Lima` | Timezone used to reject bookings in the past            |

## Setup without Docker

### 1. Database

With MySQL or MariaDB running, execute the scripts from the project root.
`cmd /c` is used because PowerShell does not support `<`:

```powershell
cmd /c "mysql -u root -p < database\schema.sql"
```

Optional sample services:

```powershell
cmd /c "mysql -u root -p < database\seed.sql"
```

You can also open both files in MySQL Workbench or another client and run them.

### 2. Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Edit `.env` with your database credentials:

| Variable      | Default                 | Description                  |
| ------------- | ----------------------- | ---------------------------- |
| `PORT`        | `3000`                  | API port                     |
| `CORS_ORIGIN` | `http://localhost:4200` | Allowed frontend origin      |
| `DB_HOST`     | `localhost`             | Database host                |
| `DB_PORT`     | `3306`                  | Database port                |
| `DB_USER`     | `root`                  | Database user                |
| `DB_PASSWORD` | (empty)                 | Database password            |
| `DB_NAME`     | `glowbook`              | Database name                |

Start the API at http://localhost:3000:

```powershell
npm run dev
```

### 3. Frontend

In a second terminal:

```powershell
cd frontend
npm install
npm start
```

Open http://localhost:4200. If you change the API port, update
`frontend/proxy.conf.json`.

## API

| Method | Route           | Description                          | Success |
| ------ | --------------- | ------------------------------------ | ------- |
| GET    | `/api/services` | List services                        | 200     |
| POST   | `/api/services` | Create a service                     | 201     |
| GET    | `/api/bookings` | List bookings with their service     | 200     |
| POST   | `/api/bookings` | Create a booking (status `pending`)  | 201     |

Request bodies:

```json
{ "name": "Classic manicure", "description": "Nail shaping and polish.", "price": 35, "duration": 45 }
```

```json
{ "client_name": "Ana Torres", "client_email": "ana@example.com", "service_id": 1, "booking_date": "2027-01-15", "booking_time": "10:30" }
```

Errors are returned as JSON. Invalid data gets `400`, an unknown service `404`:

```json
{ "message": "Invalid service data", "errors": { "name": "Name is required" } }
```

## Not included yet

- Editing or deleting services and bookings, and confirming a booking.
- Preventing two bookings from overlapping.
- Authentication and automated tests.

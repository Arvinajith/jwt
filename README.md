## JWT Auth API

Node.js + Express API that demonstrates secure JWT-based authentication following the MVC pattern with MongoDB (via Mongoose). Endpoints include user registration, login, and a token-protected profile route.

### Features

- MVC folder structure (`models`, `views`, `controllers`, plus `routes`, `middleware`, `config`, `utils`)
- MongoDB connection handled with Mongoose
- User registration & login with input validation
- Password hashing via `bcryptjs`
- JWT generation & verification middleware
- Protected route that returns authenticated user info
- Postman collection documenting each endpoint with sample requests/responses

### Prerequisites

- Node.js >= 18
- MongoDB instance (local or hosted)

### Setup

1. Install dependencies  
   `npm install`
2. Copy `env.example` to `.env` and update the values  
   - `MONGODB_URI` – your MongoDB connection string  
   - `JWT_SECRET` – long random string  
3. Run the development server  
   `npm run dev`

Server starts on `http://localhost:5000` by default after a successful database connection.

### API Overview

| Method | Path                        | Description                         |
| ------ | --------------------------- | ----------------------------------- |
| POST   | `/api/v1/users/register`    | Register a new user                 |
| POST   | `/api/v1/users/login`       | Authenticate and receive JWT        |
| GET    | `/api/v1/users/profile`     | Get authenticated user information  |

Detailed examples (payloads & responses) live in `docs/postman_collection.json`. Import it into Postman and set the `baseUrl` variable (e.g., `http://localhost:5000`).

### Testing The Flow Quickly

1. **Register** – POST `/api/v1/users/register` with `username`, `email`, `password`
2. **Login** – POST `/api/v1/users/login` using the same credentials; copy the token
3. **Profile** – GET `/api/v1/users/profile` with header `Authorization: Bearer <token>`

### Error Handling

- Validation errors return HTTP 400 with field-specific messages
- Duplicate emails return HTTP 409
- Auth issues return HTTP 401 with friendly descriptions
- Uncaught errors hit the centralized error handler and return HTTP 500

### Project Scripts

- `npm start` – production run
- `npm run dev` – local dev with Nodemon auto-restart

### Postman Documentation

The `docs/postman_collection.json` file includes:

- Sample request payloads
- Example success responses
- Variables for `baseUrl` and `jwtToken`

Import it via Postman **Import → File**. Update the `jwtToken` variable after logging in to test the protected profile route easily.


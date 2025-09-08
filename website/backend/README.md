# QSR Backend

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set your AWS RDS MySQL credentials and JWT secret in `.env`.
3. Start the server:
   ```bash
   npm start
   ```

## Endpoints
- `POST /auth/signup` — Register a new user
- `POST /auth/login` — Login and get JWT

## Database Table
Create a `users` table in your MySQL database:
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullName VARCHAR(100) NOT NULL,
  employeeId VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phoneNumber VARCHAR(20) NOT NULL,
  password VARCHAR(255) NOT NULL
);
```

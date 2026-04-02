# Mini Event Booking System (Junior Node.js Backend Developer)

REST API based Event Booking System with MySQL, Express.js, and OpenAPI (Swagger).  
Designed as a selection test for The Lattice.

---

## 🚀 Features

- Create and list upcoming events  
- Book tickets (with unique `booking_code`)  
- View all bookings of a user  
- Mark attendance using booking code for an event  
- MySQL schema with proper foreign keys and `remaining_tickets` to avoid race condition

---

## 🛠️ Tech Stack

- **Backend:** Node.js + Express.js  
- **Database:** MySQL  
- **Connection:** `mysql2/promise` + connection pool  
- **Docs:**  
  - `swagger.yaml` (OpenAPI v3.0.3)

---

## 📦 Project Structure

```bash
event-booking-system/
│
├── src/
│   ├── app.js
│   ├── index.js
│   ├── constant.js
│   ├── db
│   │   ├─schema.sql
│   │   └──index.js
│   ├── routes/
│   │    ├── event.routes.js
│   │    └── booking.routes.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── booking.controller.js
│   └── utils
│       ├──ApiError
│       ├──APiResponse
│       └──asyncHandler
│
├── .env
├── package.json
└──  swagger.yaml
```




---

## ▶️ Setup & Run

### 1. Clone repository:
   ```bash
   git clone https://github.com/your-username/event-booking-system.git
   cd event-booking-system
```


### 2. Install dependencies:
```bash
npm install
```


### 3. Set environment variables (create .env file):
```bash
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword

CORS_ORIGIN=*

```
### 4. Create MySQL database and import schema:

#### In MySQL terminal:
```bash
CREATE DATABASE IF NOT EXISTS event_system;
USE event_system;
```
Run this in terminal (if schema.sql is in root):

```bash
mysql -u root -p event_system < schema.sql
```
## 5.Start server:

```bash
npm run dev
```
#### Server will run at: http://localhost:3000


## APIs (OpenAPI / Swagger)

- Documentation file: swagger.yaml

- Import in Swagger UI or OpenAPI viewer to see:

    - GET /api/v1/events

    - POST /api/v1/events

    - POST /api/v1/bookings

    - GET /api/v1/bookings/users/:id

    - POST /api/v1/events/:id/attendance
 

## 📁 Schema & Data
- schema.sql contains:

    - users table + email unique

    - events table + total_capacity and remaining_tickets

    - bookings table with foreign keys (user_id, event_id)

    - attendance table with foreign key (booking_id)

- Seed user:
#### A test user is pre‑inserted in the users table for this assignment (created via MySQL seed):
```bash
INSERT INTO users (name, email) VALUES ('Sarvesh Tester', 'sarvesh123@gmail.com');
```
#### Use user_id = 1 in booking requests.



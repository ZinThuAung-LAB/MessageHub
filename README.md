# MessageHub

A private community message board where users can share messages, become members, and connect with others.

**Live Demo:** https://messagehub-zytj.onrender.com/

## Features

- User registration with input validation.
- Secure password hashing using bcrypt.
- User authentication with Passport.js.
- Persistent login sessions stored in PostgreSQL.
- Membership system with a secret club passcode.
- Create and publish community messages.
- Members can see message authors and timestamps.
- Admin-only message deletion.
- Role-based authorization middleware.
- Responsive interface for desktop and mobile devices.

## Screenshots

### Homepage

![MessageHub Homepage](screenshots/homepage.png)

### Login

![MessageHub Login](screenshots/login.png)

### Message Board

![MessageHub Message Board](screenshots/message-board.png)

## Tech Stack

**Backend**

- Node.js
- Express.js
- PostgreSQL
- Passport.js
- EJS

**Authentication and Security**

- bcryptjs
- express-session
- connect-pg-simple
- express-validator

**Frontend**

- HTML
- CSS
- EJS

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- PostgreSQL
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ZinThuAung-LAB/MessageHub.git
   ```

2. Navigate into the project directory:

   ```bash
   cd MessageHub
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root using `.env.example` as a reference.

5. Configure your local PostgreSQL database.

### Environment Variables

Configure the following variables in your `.env` file:

| Variable       | Description                          |
| -------------- | ------------------------------------ |
| PORT           | Application port                     |
| NODE_ENV       | Application environment              |
| DB_HOST        | PostgreSQL hostname                  |
| DB_PORT        | PostgreSQL port                      |
| DB_NAME        | PostgreSQL database name             |
| DB_USER        | PostgreSQL username                  |
| DB_PASSWORD    | PostgreSQL password                  |
| SESSION_SECRET | Secret used to sign session cookies  |
| CLUB_PASSCODE  | Secret passcode for club membership  |
| DATABASE_URL   | Production PostgreSQL connection URL |

### Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE members_only;
```

Connect to it:

```sql
\c members_only
```

Create the users table:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    username VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    is_member BOOLEAN NOT NULL DEFAULT FALSE,
    is_admin BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

Create the messages table:

```sql
CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    text TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_id INTEGER NOT NULL,
    CONSTRAINT fk_messages_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);
```

The session table is created automatically by `connect-pg-simple` when the session store first accesses PostgreSQL.

### Running the Application

Start the development server:

```bash
npm run dev
```

Or start the application normally:

```bash
npm start
```

Open your browser:

http://localhost:3000

## User Roles

| Feature         | Visitor | User | Member | Admin |
| --------------- | :-----: | :--: | :----: | :---: |
| View messages   |   Yes   | Yes  |  Yes   |  Yes  |
| Create messages |   No    | Yes  |  Yes   |  Yes  |
| View authors    |   No    |  No  |  Yes   |  Yes  |
| View timestamps |   No    |  No  |  Yes   |  Yes  |
| Delete messages |   No    |  No  |   No   |  Yes  |

## Admin Setup

New accounts are created as ordinary users.

To grant administrator privileges, execute the following SQL query using the appropriate database:

```sql
UPDATE users
SET is_admin = TRUE
WHERE username = 'your_username';
```

Only trusted accounts should receive administrator privileges.

## Deployment

MessageHub is deployed using Render.

- Application hosting: Render Web Service
- Database: Render PostgreSQL
- Production configuration: Environment variables

Live application:

https://messagehub-zytj.onrender.com/

## Security Notes

- Passwords are hashed using bcrypt.
- Database queries use parameterized SQL.
- Authentication is managed through Passport.js.
- Sessions are stored in PostgreSQL.
- Membership and administrator permissions are checked server-side.
- Environment secrets are excluded from Git using `.gitignore`.

Never commit your `.env` file or expose production credentials.

## Author

GitHub: https://github.com/ZinThuAung-LAB

## Project

Built as part of The Odin Project NodeJS curriculum.

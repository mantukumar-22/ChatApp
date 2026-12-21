# Full Stack ChatApp

A full-stack one-to-one chat application built with **React.js** on the
frontend and **Node.js, Express.js, and MongoDB** on the backend.

The current codebase includes user registration and login, cookie-based
JWT authentication, a user-list API, and APIs for sending and retrieving
messages.

## Features

### Frontend

-   React.js application
-   Signup and login pages
-   React Router navigation
-   Axios API requests
-   Toast notifications with `react-hot-toast`
-   Tailwind CSS utility classes and DaisyUI-style form components
-   Redux Toolkit user state slice and store configuration

### Backend

-   REST APIs built with Express.js
-   MongoDB database with Mongoose
-   User registration and login
-   Password hashing with `bcryptjs`
-   JWT authentication stored in a cookie
-   Protected user profile and messaging routes
-   One-to-one conversation creation
-   Send and retrieve messages

> The supplied `Home.jsx` is currently a placeholder. Socket.IO is
> mentioned as a future addition in the message controller, but
> real-time socket events are not implemented in the supplied code.

## Tech Stack

  Area                     Technology
  ------------------------ -------------------------------------
  Frontend                 React.js
  Routing                  React Router
  Styling                  Tailwind CSS, DaisyUI-style classes
  API requests             Axios
  Notifications            React Hot Toast
  State management setup   Redux Toolkit
  Backend                  Node.js, Express.js
  Database                 MongoDB, Mongoose
  Authentication           JSON Web Token (JWT), cookies
  Password security        bcryptjs

## Project Structure

The following is a logical overview based on the uploaded source files.
Update folder names to match your repository if they differ.

``` text
ChatApp/
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── store.js
│   │   └── userSlice.js
│   └── package.json
│
└── backend/
    ├── controller/
    │   ├── messageController.js
    │   └── userController.js
    ├── middleware/
    │   └── isAuth.js
    ├── model/
    │   ├── conversation.js
    │   ├── messages.js
    │   └── user.js
    ├── routes/
    │   ├── messageRoute.js
    │   └── userRoute.js
    ├── .env
    └── package.json
```

## Getting Started

### 1. Clone the repository

``` bash
git clone <your-repository-url>
cd ChatApp
```

### 2. Backend setup

``` bash
cd backend
npm install
```

Create a `.env` file in the backend folder:

``` env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_KEY=your_jwt_secret_key
```

Start the backend using the script defined in your backend
`package.json`. For example:

``` bash
npm run dev
```

Or:

``` bash
npm start
```

The backend entry point, database connection file, and package scripts
were not part of the supplied source files. Make sure your server
connects to MongoDB, parses JSON and cookies, enables CORS credentials
for the frontend origin, and mounts the routers.

Example route mounting, if it matches your server setup:

``` js
app.use("/user", userRouter);
app.use("/message", messageRoutes);
```

### 3. Frontend setup

Open another terminal:

``` bash
cd frontend
npm install
npm run dev
```

The supplied frontend sends API requests to:

``` text
http://localhost:4000
```

If your backend runs at a different URL, update the Axios request URLs
in the frontend.

## Frontend Routes

  Route       Page     Description
  ----------- -------- -------------------------------------
  `/`         Home     Main page (currently a placeholder)
  `/SignUp`   Signup   New user registration
  `/Login`    Login    Existing user login

## Backend API Documentation

The following endpoints assume the routers are mounted at `/user` and
`/message`.

### User APIs

  Method   Endpoint           Authentication   Description
  -------- ------------------ ---------------- -------------------------------------
  POST     `/user/register`   No               Create a user account
  POST     `/user/login`      No               Log in and set the JWT cookie
  GET      `/user/get`        Yes              Get users except the logged-in user
  GET      `/user/logout`     No               Clear the JWT cookie

#### Register user

**Endpoint:** `POST /user/register`

**Request body:**

``` json
{
  "name": "Alex",
  "email": "alex@example.com",
  "password": "your_password",
  "gender": "male"
}
```

Allowed gender values are `male` and `female`.

#### Login user

**Endpoint:** `POST /user/login`

**Request body:**

``` json
{
  "email": "alex@example.com",
  "password": "your_password"
}
```

On successful login, the backend sets a cookie named `token`.

#### Get users

**Endpoint:** `GET /user/get`

Requires the JWT cookie. Returns users other than the currently
authenticated user, excluding their password field.

#### Logout

**Endpoint:** `GET /user/logout`

Clears the `token` cookie.

### Messaging APIs

Both messaging endpoints require authentication.

  -----------------------------------------------------------------------
  Method                  Endpoint                Description
  ----------------------- ----------------------- -----------------------
  POST                    `/message/send/:id`     Send a message to the
                                                  user identified by
                                                  `:id`

  GET                     `/message/:id`          Retrieve messages in
                                                  the conversation with
                                                  that user
  -----------------------------------------------------------------------

#### Send message

**Endpoint:** `POST /message/send/RECEIVER_USER_ID`

**Request body:**

``` json
{
  "message": "Hello! How are you?"
}
```

The backend finds or creates a conversation between the authenticated
user and the receiver, creates the message, and stores its ID in the
conversation.

#### Get messages

**Endpoint:** `GET /message/OTHER_USER_ID`

Returns the messages stored in the conversation between the
authenticated user and the specified user.

## Database Models

### User

  Field            Type     Details
  ---------------- -------- ------------------------------
  `name`           String   Required
  `email`          String   Required, unique
  `password`       String   Required, stored as a hash
  `profilePhoto`   String   Optional
  `gender`         String   Required; `male` or `female`
  `createdAt`      Date     Mongoose timestamp
  `updatedAt`      Date     Mongoose timestamp

### Messages

  Field          Type       Details
  -------------- ---------- --------------------
  `senderId`     ObjectId   Reference to User
  `receiverId`   ObjectId   Reference to User
  `message`      String     Message text
  `createdAt`    Date       Mongoose timestamp
  `updatedAt`    Date       Mongoose timestamp

### Conversation

  Field            Type             Details
  ---------------- ---------------- ------------------------
  `participants`   ObjectId array   User references
  `message`        ObjectId array   References to Messages
  `createdAt`      Date             Mongoose timestamp
  `updatedAt`      Date             Mongoose timestamp

## Authentication Flow

1.  A user registers through the signup page.
2.  The frontend sends registration data to `POST /user/register`.
3.  The backend hashes the password and saves the user in MongoDB.
4.  The user logs in through the login page.
5.  The backend verifies the password and signs a JWT.
6.  The JWT is stored in the `token` cookie.
7.  Protected routes verify the cookie using the authentication
    middleware.

The frontend Axios calls use `withCredentials: true`. The backend must
configure CORS with credentials enabled and an explicit allowed frontend
origin.

## Testing

You can test the backend APIs using Postman:

1.  Register two different users.
2.  Log in as the first user.
3.  Keep the `token` cookie in Postman.
4.  Call `GET /user/get` to retrieve other users.
5.  Send a message to the second user's ID using
    `POST /message/send/:id`.
6.  Retrieve the conversation using `GET /message/:id`.

## Current Implementation Notes

-   The supplied frontend `Home.jsx` currently renders only `Home`.
-   Redux Toolkit has a user slice and store configuration, but the
    supplied `main.jsx` does not show a Redux `Provider` wrapping the
    app.
-   The supplied frontend includes signup and login API calls. A
    complete chat interface is not present in the uploaded frontend
    files.
-   The backend controller has a Socket.IO placeholder comment only;
    live messaging is not implemented in the supplied files.
-   The backend authentication middleware reads the JWT from
    `req.cookies.token`. Ensure cookie-parser is configured in the
    Express server.
-   The uploaded source files do not include package manifests, the
    server entry point, or the MongoDB connection setup. Add or document
    those based on your actual project.

## Security Recommendations

-   Set authentication cookies with appropriate `httpOnly`, `secure`,
    and `sameSite` options for your deployment.
-   Validate request bodies and message content on the backend.
-   Avoid returning password hashes in API responses.
-   Keep `.env` out of Git by adding it to `.gitignore`.
-   Use a strong, private JWT secret.
-   Return a consistent unauthorized response when JWT verification
    fails.

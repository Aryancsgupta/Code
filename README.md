# Code — Snippet Manager

Code is a full-stack snippet management and developer community application. It lets users create, organize, search, favorite, and share code snippets, and collaborate through communities.

## Features

- User registration and login
- Google and LinkedIn authentication
- Create, edit, delete, and favorite code snippets
- Syntax highlighting with JavaScript and React support
- Public and private snippets
- Community creation and membership
- Admin dashboard
- AI-powered snippet assistance
- Code execution support
- Profile and social-link management
- Image uploads

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- Prism.js
- Lucide React

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- Passport for Google and LinkedIn login
- Multer for uploads
- Groq AI API

## Project Structure

```text
Code/
├── frontend/       # React and Vite frontend
└── backend/        # Express and MongoDB API
```

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB, local or hosted
- A Groq API key for AI features
- Optional Google and LinkedIn OAuth credentials

## Installation

Clone the repository and install dependencies in both applications:

```bash
git clone https://github.com/Aryancsgupta/Code.git
cd Code

cd backend
npm install

cd ../frontend
npm install
```

## Backend Environment Variables

Create `backend/.env` with the following values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/snippet_manager
JWT_SECRET=replace-with-a-long-random-secret

GROQ_API_KEY=your-groq-api-key

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace-with-a-strong-admin-password
ADMIN_NAME=Admin User
```

Do not commit the real `.env` file or credentials.

To create or update the administrator account, run `node setupAdmin.js` from the `backend` directory after setting the admin environment variables.

## Running the Application

Start the backend from the `backend` directory:

```bash
npm start
```

The API runs at `http://localhost:5000`.

Start the frontend from the `frontend` directory in a separate terminal:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Available Frontend Scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build
```

## Available Backend Scripts

```bash
npm start        # Start the backend server
npm run dev      # Start with Nodemon
npm test         # Reserved for backend tests
```

## Main API Routes

| Area | Base route |
| --- | --- |
| Authentication | `/api/auth` |
| Snippets | `/api/snippets` |
| Communities | `/api/communities` |
| AI assistance | `/api/ai` |
| Code execution | `/api/run` |
| Uploads | `/api/upload` |
| Admin | `/api/admin` |

Uploaded files are available under `/uploads`.

## Development Notes

- The frontend and backend run on separate ports during development.
- MongoDB must be running and `MONGO_URI` must be valid before starting the backend.
- OAuth callback URLs must match the routes in the backend and the provider configuration.

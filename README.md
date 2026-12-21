# JobTrack – Job Application Tracker

A MERN stack web application that helps users manage and track their job applications in one place. Users can add, view, update, delete, search, and filter their applications through a simple dashboard.

## Dashboard Screenshot

![JobTrack Dashboard](screenshots/dashboard.png)

## Features

- **Add Applications:** Save company name, job role, location, application date, status, and notes.
- **View Applications:** Display saved applications in a dashboard.
- **Update Applications:** Edit existing application details.
- **Delete Applications:** Remove applications that are no longer needed.
- **Search Applications:** Search applications by relevant details.
- **Filter Applications:** Filter applications by status.
- **Dashboard Statistics:** View application statistics.
- **Database Integration:** Store application records in MongoDB.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Node.js
- Express.js
- Mongoose
- MongoDB

## Project Architecture

The application follows a client-server architecture.

```text
Job-Application-Tracker/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── screenshots/
│   └── dashboard.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nikitakeskar12-source/Job-Application-Tracker.git
cd Job-Application-Tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Never upload your actual credentials to GitHub.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Fetch all applications |
| POST | `/` | Add a new application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

## Testing

The following major workflows were tested:

- Adding a new job application.
- Viewing saved applications.
- Editing application details.
- Deleting an application.
- Searching for applications.
- Filtering applications by status.
- Checking MongoDB database connectivity.
- Running the frontend production build successfully.

## AI-Assisted Development – Code0

Code0, a VS Code AI development extension, was used during the development process.

### Development Activities

**1. Project Structure Analysis**
- Used Code0 to review the MERN project structure.
- Independently checked the backend files, frontend files, and database configuration.
- Outcome: Improved understanding of the project architecture and component responsibilities.

**2. Backend API Flow Review**
- Used Code0 to explore the relationship between routes, controllers, and the MongoDB model.
- Independently verified the CRUD endpoints and tested their functionality.
- Outcome: Better understanding of how API requests interact with the database.

**3. Search and Filter Feature Exploration**
- Used Code0 to explore the implementation approach for search and status filtering.
- Reviewed the suggested state and filtering logic and independently tested the completed feature.
- Outcome: Search and status filtering were implemented and verified in the application.

AI suggestions were reviewed and tested rather than accepted without verification.

## Limitations and Future Improvements

- User authentication and individual user accounts are not currently implemented.
- Add pagination for managing a large number of applications.
- Add reminders and notifications for interview dates.
- Improve dashboard analytics and reporting.
- Add deployment and live hosting.

## Repository

GitHub: https://github.com/nikitakeskar12-source/Job-Application-Tracker

---

**Developed as a MERN Stack project.**
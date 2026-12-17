# Task Tracker

A full-stack Task Management application built using Django REST Framework, React, TypeScript, and PostgreSQL.

## Features

- Create new tasks.
- View all tasks.
- Update task status (TODO, IN_PROGRESS, DONE).
- Delete tasks.
- Handle loading, error, and empty states.
- REST API integration between frontend and backend.

## Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- PostgreSQL

### Frontend
- React.js
- TypeScript
- Vite
- TanStack Query

## Project Structure

```text
task-tracker/
├── backend/
│   ├── config/
│   ├── tasks/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── README.md
└── .gitignore
```

## Prerequisites

Make sure you have installed:

- Python
- Node.js and npm
- PostgreSQL
- Git

## Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Create a virtual environment:

```bash
python -m venv venv
```

3. Activate the virtual environment (Windows):

```bash
venv\Scripts\activate
```

4. Install the required dependencies:

```bash
pip install -r requirements.txt
```

5. Create your environment file:

```bash
copy .env.example .env
```

6. Configure your PostgreSQL database credentials and Django settings in the `.env` file.

7. Run database migrations:

```bash
python manage.py migrate
```

8. Start the Django development server:

```bash
python manage.py runserver
```

Backend API:

`http://127.0.0.1:8000/api/tasks/`

## Frontend Setup

1. Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create your environment file:

```bash
copy .env.example .env
```

4. Start the frontend development server:

```bash
npm run dev
```

Frontend application:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks/` | Retrieve all tasks |
| POST | `/api/tasks/` | Create a new task |
| PATCH | `/api/tasks/{id}/` | Update a task |
| DELETE | `/api/tasks/{id}/` | Delete a task |

## Environment Variables

The backend uses environment variables for Django configuration, database credentials, and CORS settings.

The frontend uses `VITE_API_BASE_URL` to configure the backend API URL.

Refer to the `.env.example` files in the respective directories.

**Important:** Never commit actual `.env` files, passwords, or secret keys to the Git repository.

## Running the Application

Start the Django backend and React frontend in separate terminals.

The React frontend communicates with the Django REST API to perform task management operations.
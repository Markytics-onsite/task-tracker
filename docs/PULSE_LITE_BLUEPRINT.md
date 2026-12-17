 PULSE LITE – ARCHITECTURE & API BLUEPRINT

 ## 1. System Flow Diagram (High-Level)

![Pulse Lite System Architecture](images/system-flow.png)

*Figure 1: Pulse Lite – System Architecture & JWT Authentication Flow.*
### Authentication Flow
- After successful login, the Django REST API generates JWT access and refresh tokens and sends them to the React frontend.
- The frontend attaches the access token to protected API requests using the `Authorization: Bearer <access_token>` header.
- The backend validates the access token before allowing access to protected resources.
- If the API returns `401 Unauthorized`, the frontend clears the stored authentication tokens and redirects the user to the Login page.
---

 ## 2. Backend Folder Structure

The backend will be developed using Django and Django REST Framework (DRF).

The project will be divided into separate Django applications based on functionality.

 Proposed Project Structure

text
backend/
├── config/
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
│
├── accounts/
├── employees/
├── notices/
├── expenses/
├── training/
│
├── media/
├── manage.py
└── requirements.txt
### Common Files Inside Each Django App

- `models.py` – Defines database models.
- `serializers.py` – Handles serialization and validation.
- `views.py` – Handles API requests and responses.
- `urls.py` – Defines API routes.
- `permissions.py` – Manages role-based access.
- `tests.py` – Contains application tests.


 ## 3. Frontend Folder Structure

The frontend will be developed using React, TypeScript and Vite. TanStack Query will be used for managing API requests and server-side data.

Proposed Project Structure

text
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── common/
│   │
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── EmployeeDirectory.tsx
│   │   ├── Notices.tsx
│   │   ├── Expenses.tsx
│   │   └── Training.tsx
│   │
│   ├── services/
│   │   ├── apiClient.ts
│   │   ├── authService.ts
│   │   ├── employeeService.ts
│   │   ├── noticeService.ts
│   │   ├── expenseService.ts
│   │   └── trainingService.ts
│   │
│   ├── types/
│   ├── hooks/
│   ├── App.tsx
│   └── main.tsx
│
├── public/
├── package.json
└── vite.config.ts
### Shared Components and Services

- `apiClient.ts` – Automatically attaches the JWT access token to authenticated API requests.
- `ProtectedRoute.tsx` – Redirects unauthenticated users to the Login page.
- `authService.ts` – Handles login, token refresh and logout.
- `types/` – Contains TypeScript interfaces and types.
### Page Responsibilities
- My Expenses – Submit and track personal expense claims.
- Team Approvals – Review and approve team expense claims.
- Training Catalog – Browse available training programs and enroll.
---

## 4. Roles & Permissions

Pulse Lite will have three main user roles: Admin/HR, Manager and Employee.

Access to application modules will be controlled through role-based permissions.

| Module | Admin / HR | Manager | Employee |
|---|---|---|---|
| Employees | View, Create, Edit | View Team | View Directory |
| Notices | View, Create, Edit | View | View |
| Expenses | View All, Approve | View Team, Approve | Submit & View Own |
| Training | Create, Edit, View | View, Enroll | View, Enroll |
Permission Rules

- Admin/HR can manage employees, notices, expenses and training programs.
- Managers can view their team information and approve team expense claims.
- Employees can view the employee directory, submit their own expense claims and enroll in training programs.
- Permissions will be enforced at the Django REST API level.
---

## 5. API Endpoints

The backend will expose REST APIs using Django REST Framework. These endpoints will allow the frontend to communicate with the backend and perform operations based on user roles and permissions.

### 5.1 Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/login/` | Authenticate user and return JWT tokens |
| POST | `/api/auth/token/refresh/` | Refresh access token |
| POST | `/api/auth/logout/` | Logout user |
| GET | `/api/auth/me/` | Retrieve logged-in user details |
The logout endpoint will invalidate the refresh token when token blacklisting is enabled. This prevents the user from continuing to use the logged-out session.
Protected API endpoints require a valid JWT access token in the Authorization: Bearer header.

### 5.2 Employee APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees/` | Retrieve employee list |
| GET | `/api/employees/{id}/` | Retrieve employee details |
| POST | `/api/employees/` | Create employee |
| PATCH | `/api/employees/{id}/` | Update employee |
| GET | `/api/departments/` | Retrieve departments |
| POST | `/api/departments/` | Create department |
| GET | `/api/employees/?search=&department=` | Search and filter employees |

### 5.3 Notice APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/notices/` | Retrieve all notices |
| GET | `/api/notices/{id}/` | Retrieve notice details |
| POST | `/api/notices/` | Create notice |
| PATCH | `/api/notices/{id}/` | Update notice |
| DELETE | `/api/notices/{id}/` | Delete notice |

### 5.4 Expense APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/expenses/` | Retrieve expense claims |
| GET | `/api/expenses/{id}/` | Retrieve expense details |
| POST | `/api/expenses/` | Submit expense claim |
| PATCH | `/api/expenses/{id}/` | Update expense claim |
| PATCH | `/api/expenses/{id}/approve/` | Approve expense claim |
| PATCH | `/api/expenses/{id}/reject/` | Reject expense claim |

### 5.5 Training APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/training/programs/` | Retrieve training programs |
| GET | `/api/training/programs/{id}/` | Retrieve program details |
| POST | `/api/training/programs/` | Create training program |
| PATCH | `/api/training/programs/{id}/` | Update training program |
| DELETE | `/api/training/programs/{id}/` | Delete training program |
| GET | `/api/training/enrollments/` | Retrieve enrollments |
| POST | `/api/training/enrollments/` | Enroll in a training program |

### 5.6 API Response Format

**Standard Error Response**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "title": ["This field is required."]
  }
}
```

**Paginated Response**

```json
{
  "count": 25,
  "next": "http://localhost:8000/api/employees/?page=2",
  "previous": null,
  "results": []
}
```

List APIs will support pagination using the `?page=1` query parameter, with a default page size of 10 records.



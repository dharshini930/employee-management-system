# Employee Management System

A full-stack web application built with **React + Bootstrap** (frontend) and **Spring Boot + JWT** (backend).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Bootstrap 5, Bootstrap Icons, Axios, React Router v6 |
| Backend | Java 17, Spring Boot 3.2, Spring Security, Spring Data JPA |
| Auth | JWT (JSON Web Tokens) |
| Database | MySQL 8 |
| Build | Maven (backend), Vite (frontend) |

## Features

- **JWT Authentication** — Login, Register, role-based access (ADMIN / MANAGER / EMPLOYEE)
- **Employee CRUD** — Add, edit, delete, paginate, search, sort employees
- **Department Management** — Full CRUD for departments
- **Dashboard** — Live stats, recent hires, quick actions
- **Role-based UI** — Admins can delete, Managers can add/edit, Employees can view

---

## Setup Instructions

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8+
- Maven 3.8+

---

### Backend Setup

1. **Create MySQL database:**
```sql
CREATE DATABASE ems_db;
```

2. **Configure credentials** in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=yourpassword
```

3. **Run the backend:**
```bash
cd backend
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

---

### Frontend Setup

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Start dev server:**
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## API Endpoints

### Auth
| Method | URL | Access |
|--------|-----|--------|
| POST | /api/auth/login | Public |
| POST | /api/auth/register | Public |

### Employees
| Method | URL | Access |
|--------|-----|--------|
| GET | /api/employees?page=0&size=10&search= | All roles |
| GET | /api/employees/{id} | All roles |
| POST | /api/employees | ADMIN, MANAGER |
| PUT | /api/employees/{id} | ADMIN, MANAGER |
| DELETE | /api/employees/{id} | ADMIN only |

### Departments
| Method | URL | Access |
|--------|-----|--------|
| GET | /api/departments | All roles |
| POST | /api/departments | ADMIN, MANAGER |
| PUT | /api/departments/{id} | ADMIN, MANAGER |
| DELETE | /api/departments/{id} | ADMIN only |

### Dashboard
| Method | URL | Access |
|--------|-----|--------|
| GET | /api/dashboard/stats | All roles |

---

## Project Structure

```
ems-project/
├── backend/
│   ├── src/main/java/com/ems/
│   │   ├── config/          # Security, UserDetailsService
│   │   ├── controller/      # REST controllers
│   │   ├── dto/             # Request/Response DTOs
│   │   ├── entity/          # JPA entities
│   │   ├── repository/      # Spring Data repositories
│   │   ├── security/        # JWT utility & filter
│   │   └── service/         # Business logic
│   └── src/main/resources/
│       └── application.properties
└── frontend/
    └── src/
        ├── components/
        │   ├── auth/        # Login, Register
        │   ├── dashboard/   # Dashboard
        │   ├── employee/    # EmployeeList
        │   ├── department/  # DepartmentList
        │   └── common/      # Layout, Sidebar
        ├── context/         # AuthContext
        └── services/        # API service layer
```

---

## Resume Points

- Built a full-stack **Employee Management System** using **React 18** and **Spring Boot 3**
- Implemented **JWT-based authentication** with role-based access control (ADMIN / MANAGER / EMPLOYEE)
- Designed **15+ RESTful API endpoints** with pagination, sorting, and search functionality
- Used **Spring Data JPA** with MySQL for persistent data storage and ORM mapping
- Integrated **Spring Security** with stateless session management and BCrypt password hashing
- Built a responsive UI with **Bootstrap 5**, React Router, and Axios with interceptors

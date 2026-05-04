![App Preview](docs/images/apppreview.png)

# ForteRez — Full-Stack Web Application

## Overview
ForteRez is a full-stack web application developed as a Bachelor’s thesis project. It focuses on building a scalable backend system with secure authentication, data management, and integration between frontend and backend services.

The application was built using ASP.NET (.NET) for backend development, React for the frontend, and SQL Server as the database.

---

## Tech Stack

**Backend:**
- ASP.NET (.NET)
- Entity Framework Core
- ASP.NET Identity (authentication & authorization)

**Frontend:**
- React
- Next.js
- Tailwind CSS

**Database:**
- SQL Server

**Other:**
- SMTP (email services)
- REST APIs

---

## Key Features

### Backend & Architecture
- Designed and implemented RESTful APIs using ASP.NET
- Structured backend with clear separation of concerns (controllers, services, data access)
- Implemented middleware for centralized error handling

### Authentication & Security
- Authentication system using ASP.NET Identity
- Token-based authentication with manual token handling
- Refresh token logic with expiration control
- Email verification system with expiring tokens
- Login attempt limiting for security

### Data Management
- SQL Server database with Entity Framework Core
- Database schema managed through migrations
- Backend logic for handling and processing application data

### Additional Features
- File upload and storage handling
- Email system using SMTP for account verification
- Integration between frontend and backend services
- Map-related functionality (location-based features)

---

## System Architecture

The application follows a typical client-server architecture:

- Frontend (React / Next.js) communicates with backend via REST APIs
- Backend handles business logic, authentication, and data access
- SQL Server stores persistent data
- ASP.NET Identity manages users and roles

---

## Screenshots

### Home Page
![Home Page](docs/images/Homepage.png)

### Location Page
![Location Page](docs/images/locationPage.png)

### Contact page
![Contact Page](docs/images/contact.png)

### Login Page
![Login Page](docs/images/login.png)

### Admin Dashboard
![Admin Dashboard](docs/images/admin.png)

### ASP.NET Identity Tables
![ASP.NET Identity Tables](docs/images/Tables1.png)

### ForteRez Tables
![ForteRez Tables](docs/images/Tables2.png)

### Backend Schema
![Backend schema](docs/images/Backend.png)

### Frontend Schema
![Frontend schema](docs/images/Frontend.png)

## Setup Instructions

### Prerequisites
- .NET SDK
- Node.js
- SQL Server

---

### Backend Setup

1. Navigate to backend folder:
   cd backend

2. Configure database connection in appsettings.json

3. Apply migrations (this will create the database, including ASP.NET Identity tables):
   dotnet ef database update

4. Run the backend:
   dotnet run

### Frontend Setup

1. Navigate to frontend folder:
   cd frontend

2. Install dependencies:
   npm install

3. Start the application:
   npm run dev

### Notes

+ The database is generated using Entity Framework Core migrations
+ ASP.NET Identity tables (users, roles, etc.) are created automatically
+ Environment variables (e.g., SMTP credentials) must be configured manually

### Future Improvements

+ Deployment to cloud environment (Azure / Docker)
+ Improved API documentation (Swagger enhancements)
+ Performance optimizations
+ Enhanced role-based authorization system
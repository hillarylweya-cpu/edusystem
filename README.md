# EduSystem - Educational Management Platform

A comprehensive educational management system built with **Node.js**, **Express**, **React**, and **PostgreSQL**. It handles student management, course management, attendance tracking, grading, user roles, and communication.

## Features

### Core Features
- **User Management**: Admin, Teacher, Student, and Parent roles
- **Course Management**: Create and manage courses with capacity planning
- **Student Management**: Student enrollment and status tracking
- **Attendance Tracking**: Mark and track student attendance
- **Grading System**: Record and calculate grades for assignments
- **Communication**: Messaging system and course announcements
- **Dashboard**: Overview and statistics

## Tech Stack

### Backend
- **Node.js** with **Express.js**
- **PostgreSQL** for database
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Axios** for HTTP requests

### Frontend
- **React 18**
- **React Router** for navigation
- **Axios** for API calls
- **CSS** for styling

## Quick Start

### Prerequisites
- Docker and Docker Compose (recommended)
- Node.js 18+ and npm (for local development)
- PostgreSQL 15+ (if not using Docker)

### Using Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone https://github.com/hillarylweya-cpu/edusystem.git
   cd edusystem
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

3. **Start the application**
   ```bash
   docker-compose up -d
   ```

4. **Initialize database** (first time only)
   ```bash
   docker-compose exec backend node -e "require('./src/config/init-db.js')().then(() => process.exit(0))"
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Health Check: http://localhost:5000/health

### Local Development

#### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Set up environment variables
echo "NODE_ENV=development" > .env
echo "BACKEND_PORT=5000" >> .env
echo "JWT_SECRET=your_secret_key" >> .env
echo "DB_HOST=localhost" >> .env
echo "DB_PORT=5432" >> .env
echo "DB_NAME=edusystem" >> .env
echo "DB_USER=postgres" >> .env
echo "DB_PASSWORD=password" >> .env
echo "CORS_ORIGIN=http://localhost:3000" >> .env

# Create database
creatdb edusystem

# Initialize database schema
node -e "require('./src/config/init-db.js')().then(() => process.exit(0))"

# Start server
npm run dev
```

#### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Set up environment variables
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env.local

# Start development server
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (admin only)

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course (teacher/admin)
- `PUT /api/courses/:id` - Update course (teacher/admin)
- `DELETE /api/courses/:id` - Delete course (admin)

### Students
- `GET /api/students` - Get all students
- `POST /api/students/enroll` - Enroll student in course
- `GET /api/students/:studentId/courses` - Get student's courses

### Attendance
- `POST /api/attendance` - Mark attendance (teacher/admin)
- `GET /api/attendance/:studentId/course/:courseId` - Get attendance report

### Grades
- `POST /api/grades` - Record grade (teacher/admin)
- `GET /api/grades/:studentId/course/:courseId` - Get student grades

### Communication
- `POST /api/communication/messages` - Send message
- `GET /api/communication/messages/inbox` - Get inbox
- `POST /api/communication/announcements` - Post announcement
- `GET /api/communication/announcements/:courseId` - Get course announcements

## Demo Credentials

```
Admin Account:
  Email: admin@example.com
  Password: password
  Role: admin

Teacher Account:
  Email: teacher@example.com
  Password: password
  Role: teacher

Student Account:
  Email: student@example.com
  Password: password
  Role: student
```

## Database Schema

The system uses the following main tables:

- **users**: User accounts with roles
- **courses**: Course information
- **students**: Student records
- **course_enrollments**: Student course enrollments
- **attendance**: Attendance records
- **grades**: Grade records
- **messages**: Private messages
- **announcements**: Course announcements

## Deployment

### Deploy to Heroku

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:standard-0

# Set environment variables
heroku config:set JWT_SECRET=your_secret_key
heroku config:set CORS_ORIGIN=https://your-app-name.herokuapp.com

# Deploy
git push heroku main
```

### Deploy to DigitalOcean/AWS/GCP

See the docker-compose.yml for containerized deployment.

## Development

### Database Migrations

Database tables are created automatically on first run via `src/config/init-db.js`.

### Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Code Quality

Ensure code follows best practices and is well-documented.

## Troubleshooting

### Port Already in Use

```bash
# Find and kill process using port 5000 or 3000
lsof -i :5000
kill -9 <PID>
```

### Database Connection Error

- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Run database initialization script

### CORS Issues

- Verify `CORS_ORIGIN` in backend `.env`
- Check that frontend is making requests to correct API URL

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email hillarylweya@gmail.com or create an issue in the repository.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics and reporting
- [ ] Video conferencing integration
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Two-factor authentication
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Advanced search and filtering
- [ ] Parent portal

---

**EduSystem** - Making education management simple and effective.

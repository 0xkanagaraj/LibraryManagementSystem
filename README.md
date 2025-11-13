# Library Management System

A full-stack library management application built with a **React + TypeScript + Vite** frontend and **Java (Javalin) + Maven** backend. This system enables users to browse books, manage borrowing, and handle library operations efficiently.

## Project Overview

The Library Management System is a modern web application that demonstrates full-stack development using contemporary technologies. It features a clean architecture with a responsive frontend and a robust RESTful backend.

## Features

- 📚 **Browse Books** - Explore a comprehensive library catalog
- 👤 **User Authentication** - Secure login and user profiles
- 📤 **Borrowing System** - Borrow and return books with tracking
- 🔍 **Search & Filter** - Find books by title, author, or category
- 📊 **Inventory Management** - Track book availability
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🎨 **Modern UI** - Beautiful interface with Shadcn components
- ⚡ **Real-time Updates** - Live data synchronization

## Technology Stack

### Backend
- **Java 17** - Latest stable JDK
- **Javalin 6.1.6** - Lightweight and easy-to-use web framework
- **Maven 3.6+** - Build automation tool
- **Jackson 2.17.2** - JSON serialization/deserialization
- **Jakarta Validation** - Data validation framework
- **SLF4J** - Logging facade

### Frontend
- **React 18.3** - UI library for building interactive components
- **TypeScript 5.8** - Typed JavaScript for safer code
- **Vite 5.4** - Lightning-fast build tool and dev server
- **TailwindCSS 3.4** - Utility-first CSS framework
- **Shadcn/ui** - High-quality React component library
- **React Router 6.30** - Client-side routing
- **React Query 5.83** - Server state management
- **React Hook Form 7.61** - Efficient form management
- **Lucide React** - Beautiful icon library

## Project Structure

```
LibraryManagement/
├── pom.xml                          # Maven configuration
├── src/
│   └── main/
│       ├── java/com/example/library/
│       │   ├── App.java             # Main application & REST endpoints
│       │   ├── domain/              # Domain models
│       │   │   ├── Person.java      # Base class
│       │   │   ├── User.java        # User entity
│       │   │   ├── Book.java        # Book entity
│       │   │   ├── LibraryItem.java # Abstract base
│       │   │   └── Borrowable.java  # Interface
│       │   └── service/
│       │       └── LibraryService.java  # Business logic
│       └── resources/
│           └── public/              # Static files
└── library/                         # React frontend (Vite)
    ├── src/
    │   ├── App.tsx
    │   ├── pages/
    │   │   ├── Home.tsx
    │   │   ├── Books.tsx
    │   │   ├── BookDetail.tsx
    │   │   ├── About.tsx
    │   │   └── NotFound.tsx
    │   ├── components/
    │   │   ├── BookCard.tsx
    │   │   ├── Header.tsx
    │   │   └── ui/              # Shadcn components
    │   ├── lib/
    │   │   ├── auth.tsx
    │   │   └── utils.ts
    │   ├── hooks/
    │   │   └── use-mobile.tsx
    │   └── main.tsx
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.ts
    └── tsconfig.json
```

## Prerequisites

Before running the application, ensure you have:

- **Java 17 or higher**
  ```bash
  java -version
  ```
- **Node.js 18 or higher**
  ```bash
  node --version
  ```
- **npm 9 or higher**
  ```bash
  npm --version
  ```
- **Maven 3.6 or higher**
  ```bash
  mvn --version
  ```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/0xkanagaraj/LibraryManagementSystem.git
cd LibraryManagement
```

### 2. Backend Setup

```bash
# Build the backend
mvn clean package

# This creates target/library-app.jar
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd library

# Install dependencies
npm install
```

## Running the Application

### Option 1: Development Mode

**Terminal 1 - Backend:**
```bash
cd /path/to/LibraryManagement
java -jar target/library-app.jar
```

Backend will start on: `http://localhost:8080`

**Terminal 2 - Frontend:**
```bash
cd /path/to/LibraryManagement/library
npm run dev
```

Frontend will start on: `http://localhost:5173`

### Option 2: Production Build

**Build both applications:**
```bash
# Backend
mvn clean package

# Frontend
cd library
npm run build
```

**Run backend:**
```bash
java -jar target/library-app.jar
```

The frontend build is in `library/dist/` and is served by the backend.

## Available Commands

### Backend (Maven)
```bash
mvn clean              # Clean build artifacts
mvn compile            # Compile Java source code
mvn package            # Create JAR file
mvn clean package      # Clean and build
mvn dependency:resolve # Verify dependencies
```

### Frontend (Node.js)
```bash
npm run dev            # Start development server with hot reload
npm run build          # Create production build
npm run build:dev      # Build with development settings
npm run lint           # Run ESLint for code quality
npm run preview        # Preview production build
npm install            # Install/update dependencies
```

## API Endpoints

### Base URL: `http://localhost:8080`

#### Books
- `GET /api/books` - Get all books
- `GET /api/books/{id}` - Get book details
- `GET /api/books/search?q=query` - Search books

#### Users
- `GET /api/users` - List users
- `POST /api/users` - Create user
- `GET /api/users/{id}` - Get user details

#### Borrowing
- `POST /api/books/{id}/borrow` - Borrow a book
- `POST /api/books/{id}/return` - Return a book

## Key Components

### Backend Architecture

**App.java**
- REST endpoint definitions
- Request/response handling
- CORS configuration

**LibraryService.java**
- Core business logic
- Book search and filtering
- User management
- Borrowing operations

**Domain Classes**
- `Person`: Base class with id and name
- `User`: Extends Person with additional user-specific fields
- `Book`: Implements Borrowable interface
- `LibraryItem`: Abstract base for library items
- `Borrowable`: Interface for borrowable items

### Frontend Architecture

**App.tsx**
- Main application component
- Router configuration
- Layout structure

**Pages**
- Home: Landing page
- Books: Browse and search books
- BookDetail: Book details and borrowing
- About: Project information

**Components**
- BookCard: Reusable book display component
- Header: Navigation header
- UI Components: Shadcn/ui components

## Development Guidelines

### Code Style
- Follow Google Java Style Guide for backend
- Use ESLint configuration for frontend
- Use TypeScript for type safety

### Error Handling
- Backend: Try-catch blocks with meaningful error messages
- Frontend: User-friendly error notifications
- Proper HTTP status codes

### Testing
```bash
# Run ESLint on frontend
cd library
npm run lint
```

## Troubleshooting

### Issue: Port Already in Use

**Backend (8080):**
```bash
# Find process using port
lsof -i :8080

# Kill process
kill -9 <PID>
```

**Frontend (5173):**
Vite will automatically suggest an alternative port.

### Issue: Maven Build Fails

```bash
# Clear Maven cache
mvn clean

# Verify Java version
java -version

# Rebuild
mvn clean package
```

### Issue: npm Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf library/node_modules

# Reinstall
cd library
npm install
```

### Issue: Port Connection Errors

Ensure both servers are running:
- Backend: `http://localhost:8080`
- Frontend: `http://localhost:5173`

If backend isn't responding, check:
- Java is installed correctly
- JAR file exists: `target/library-app.jar`
- No conflicting services on port 8080

## Performance Optimization

### Frontend
- Code splitting with Vite
- Lazy loading routes with React Router
- Image optimization
- CSS purging with TailwindCSS

### Backend
- Connection pooling
- Efficient query design
- Caching strategies
- Request validation

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: Latest versions

## Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is provided for educational purposes.

## Support

For issues and questions:
- Check existing GitHub Issues
- Review troubleshooting section above
- Create a new issue with detailed description

## Deployment

### Using Docker (Optional)
```bash
# Build backend JAR
mvn clean package

# JAR can be deployed on any Java 17+ server
java -jar target/library-app.jar
```

### Cloud Deployment
- Backend can be deployed to: AWS, Azure, Heroku, Google Cloud, etc.
- Frontend can be served from: Netlify, Vercel, AWS S3 + CloudFront

## Future Enhancements

- Database integration (PostgreSQL/MySQL)
- Advanced search filters
- Email notifications
- Mobile app version
- Admin dashboard
- Book recommendations
- User ratings and reviews
- Payment integration

## Project Status

✅ Full-stack application  
✅ Frontend complete with modern UI  
✅ Backend API functional  
✅ Ready for deployment  

---

**Last Updated:** November 2024  
**Version:** 1.0  
**Author:** Kanagaraj

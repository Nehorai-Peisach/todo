# Full Todo List Application

A full-stack todo application built with Angular frontend and Node.js/Express backend with SQL Server database.

<img width="859" height="746" alt="image" src="https://github.com/user-attachments/assets/8e798b4c-fccf-445b-a67a-f07ab3855d15" />

## Project Structure

```
full todo list/
├── todo-api/           # Backend API (Node.js/Express)
│   ├── server.js       # Main server file
│   ├── package.json    # Backend dependencies
│   ├── .env           # Environment variables
│   ├── config/
│   │   └── database.js # Database configuration
│   └── routes/
│       └── todos.js    # Todo API routes
└── todo-app/          # Frontend Application (Angular)
    ├── package.json    # Frontend dependencies
    ├── angular.json    # Angular CLI configuration
    ├── src/
    │   ├── app/
    │   │   ├── components/ # Reusable components
    │   │   └── services/   # Angular services
    │   └── ...
    └── ...
```

## Tech Stack

### Backend (todo-api)

- **Node.js** with Express.js framework
- **SQL Server** database with mssql driver
- **CORS** enabled for cross-origin requests
- **dotenv** for environment configuration
- **nodemon** for development hot-reload

### Frontend (todo-app)

- **Angular 20** with TypeScript
- **Angular CLI** for development tools
- **Server-Side Rendering (SSR)** support
- **RxJS** for reactive programming
- Component-based architecture with custom UI components

## Prerequisites

Before running this application, make sure you have:

- **Node.js** (v18 or higher)
- **npm** package manager
- **SQL Server** instance
- **Angular CLI** (`npm install -g @angular/cli`)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Navigate to the project directory
cd "c:\nehorai\full todo list"

# Install backend dependencies
cd todo-api
npm install

# Install frontend dependencies
cd ../todo-app
npm install
```

### 2. Database Setup

1. Create a SQL Server database for the todo application
2. Configure the database connection in `todo-api/.env`:

```env
DB_SERVER=your_server_name
DB_DATABASE=your_database_name
DB_USER=your_username
DB_PASSWORD=your_password
```

### 3. Run the Application

#### Backend (API Server)

```bash
cd todo-api

# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

The API server will run on `http://localhost:3000` (or configured port)

#### Frontend (Angular App)

```bash
cd todo-app

# Development server
npm start

# Or using Angular CLI directly
ng serve
```

The Angular app will run on `http://localhost:4200`

## Available Scripts

### Backend (todo-api)

- `npm start` - Start the production server
- `npm run dev` - Start development server with nodemon

### Frontend (todo-app)

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run watch` - Build in watch mode

## Features

- ✅ Create new todos
- ✅ View todo list
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Responsive design
- ✅ RESTful API
- ✅ Database persistence

## API Endpoints

The backend API provides the following endpoints:

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Development

### Frontend Components

The Angular app includes reusable components:

- `btn` - Custom button component
- `input` - Custom input component
- `list` - Todo list display component
- `todo` - Individual todo item component

### Backend Structure

- `server.js` - Main application entry point
- `config/database.js` - Database connection configuration
- `routes/todos.js` - Todo-related API routes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.


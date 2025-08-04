# User Admin Client

A React-based admin panel for user management with full CRUD operations.

## Features

- **View Users**: Display all users from the server
- **Create Users**: Add new users with first name, last name, email, and password
- **Delete Users**: Remove users by email and name verification
- **Real-time Updates**: Automatically refresh user list after operations

## Tech Stack

- **Frontend**: React 18.2.0
- **HTTP Client**: Axios 1.6.0
- **Styling**: CSS3
- **Build Tool**: Create React App

## API Endpoints

The client connects to a backend server with these endpoints:

- `GET /users` - Fetch all users
- `POST /create` - Create a new user
- `DELETE /delete` - Delete user by email and name

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure API URL**:
   Update `.env` file with your server URL:
   ```
   REACT_APP_API_URL=http://localhost:3001
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser**:
   Navigate to `http://localhost:3000`

## Environment Variables

- `REACT_APP_API_URL`: Backend server URL (default: http://localhost:3001)

## Docker Support

This client is configured to work with Docker-based backend servers. Update the `REACT_APP_API_URL` in `.env` to match your Docker container's exposed port.

## Project Structure

```
src/
├── App.js          # Main component with user management logic
├── App.css         # Styling
└── index.js        # React entry point
```

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## License

MIT License

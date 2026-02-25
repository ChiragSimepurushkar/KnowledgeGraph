# Knowledge Graph Builder - Frontend

This is the frontend user interface for the Knowledge Graph Builder application.

## Tech Stack
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (v4)
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast

## Prerequisites
- Node.js (v18+ recommended)
- The Backend server should be running concurrently on port 5000.

## Setup Instructions

### 1. Install Dependencies
Run the following command in the `frontend` directory to install all required packages:
```bash
npm install
```

### 2. Configure Environment (Optional)
Currently, the backend API URL is expected to be running at `http://localhost:5000`. If you ever need to configure environment variables for the frontend, you can create a `.env` file in the `frontend` root.

### 3. Running the Development Server
Start the frontend development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`. If port `5173` is in use, Vite will automatically assign the next available port (e.g., `5174`, `5175`). The backend CORS is configured to accept requests from ports `5173` through `5175`.

### 4. Building for Production
To build the application for production deployment, run:
```bash
npm run build
```
This will generate optimized static files in the `dist` directory. You can preview the production build using `npm run preview`.

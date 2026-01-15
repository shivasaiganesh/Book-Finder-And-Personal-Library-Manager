# Book Finder & Personal Library Manager

A full-stack book discovery and management application built with React.js, Axios, and JSON-Server. This application allows users to search for books (powered by Google Books API), manage their personal library, track reading status, and add personal notes.

## Features

✅ **Modern UI** - Clean, responsive interface with a glassmorphism aesthetic
✅ **Google Books API Integration** - Search through millions of books
✅ **Axios** - Efficient API handling between frontend, Google Books, and JSON-Server
✅ **React Router DOM** - Seamless navigation between Search and Library pages
✅ **JSON-Server** - Local backend to persist your personal library data
✅ **Library Management** - Add, remove, and update books in your collection
✅ **Reading Status Tracking** - Mark books as Read or Unread
✅ **Personal Notes** - Add and edit notes for each book in your library
✅ **Favorites** - Highlight your top books

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher recommended)
- npm (comes with Node.js)
- Git (for version control)

## Installation

Clone the repository (if using Git):

```bash
git clone <repository-url>
cd "Book Finder And Personal Library Manager"
```

Install dependencies:

```bash
npm install
```

Install Axios and JSON-Server (if not already installed):

```bash
npm install axios
npm install --save-dev json-server
```

## Running the Application

### Step 1: Start JSON-Server

Open a terminal and start the JSON-Server backend to enable your personal library storage:

```bash
npm run server
```

This will start JSON-Server on `http://localhost:3001` and watch the `db.json` file for changes.

### Step 2: Start the React Development Server

Open a new terminal window (keep the JSON-Server running) and start the React app:

```bash
npm run dev
```

This will start the development server on `http://localhost:5173`.

### Step 3: Access the Application

Open your browser and navigate to:

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **JSON-Server API**: [http://localhost:3001/books](http://localhost:3001/books)

## Project Structure

```
book-finder/
├── db.json                 # JSON-Server database file (stores your library)
├── src/
│   ├── components/        # React components (Navbar, BookCard, etc.)
│   ├── context/           # React Context (if applicable)
│   ├── pages/             # Page components (SearchPage, LibraryPage)
│   ├── services/          # API service layer (api.js)
│   └── main.jsx           # Entry point
├── package.json
└── README.md
```

## API Structure

The JSON-Server provides the following endpoint for your personal collection:

### Books: `http://localhost:3001/books`

- `GET /books` - Get all saved books
- `POST /books` - Add a book to library
- `PUT /books/:id` - Update a book (status, notes, etc.)
- `DELETE /books/:id` - Remove a book from library

## Usage

1.  **Find Books**: Use the search bar on the home page to find books via Google Books API.
2.  **Add to Library**: Click "Add to Library" on any book you want to track.
3.  **Manage Collection**: Go to "My Collection" to view your saved books.
4.  **Track Progress**: Change the reading status (e.g., Unread -> Read).
5.  **Add Notes**: Click on a book in your library to add personal notes or reviews.

## Available Scripts

-   `npm run dev` - Start the React development server
-   `npm run build` - Build the app for production
-   `npm run preview` - Preview the production build
-   `npm run lint` - Run ESLint
-   `npm run server` - Start JSON-Server (port 3001)

## Technologies Used

-   **React.js** - UI library
-   **Vite** - Build tool and development server
-   **React Router DOM** - Routing
-   **Axios** - HTTP client for API requests
-   **JSON-Server** - REST API backend
-   **Lucide React** - Icon library
-   **CSS / Glassmorphism** - Custom styling

## Important Notes

⚠️ **Make sure JSON-Server is running!**

The "My Collection" feature requires JSON-Server to be running on port 3001. If your library is empty or not saving, check that:
1.  JSON-Server is started with `npm run server`
2.  The server is running on port 3001

## Troubleshooting

**Error: "Failed to connect to server"**
-   Ensure JSON-Server is running: `npm run server`
-   Check that port 3001 is not in use by another application.

**Error: "Cannot find module 'axios'"**
-   Run `npm install axios` to install Axios.

## License

This project is open source and available for educational purposes.

# Mp3Hub

Mp3Hub is a modern web application for managing and streaming music collections. It features a robust admin panel for organizing songs into folders, extracting metadata (artist, album, duration, and cover art), and sharing updates.

## Features

- **Music Management:** Upload and organize songs into customizable folders.
- **Automatic Metadata Extraction:** Automatically parses MP3 metadata including title, artist, album, duration, and cover art using `music-metadata`.
- **Admin Dashboard:** Secure interface for managing songs, folders, and site updates.
- **Responsive Player:** Browse and listen to your collection from any device.
- **Updates System:** Keep users informed with a built-in updates/announcement system.

## Tech Stack

- **Framework:** [Next.js 15+](https://nextjs.org/) (App Router)
- **Database:** [Prisma](https://www.prisma.io/) with SQLite
- **Styling:** [Tailwind CSS 4.0](https://tailwindcss.com/)
- **Authentication:** JWT-based secure admin access
- **Metadata Parsing:** [music-metadata](https://github.com/borewit/music-metadata)

## Getting Started

### Prerequisites

- Node.js 20.x or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Mp3Hub
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add the following:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-secret-key"
   ADMIN_PASSWORD="your-admin-password"
   ```

4. Initialize the database:
   ```bash
   npx prisma migrate dev --name init
   ```

### Running the Application

- **Development Mode:**
  ```bash
  npm run dev
  ```
  Open [http://localhost:3000](http://localhost:3000) to view the application.

- **Production Build:**
  ```bash
  npm run build
  npm start
  ```

## Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/app/admin`: Admin-specific routes and management interfaces.
- `src/components`: Reusable UI components.
- `src/lib`: Shared utilities, authentication, and Prisma client.
- `prisma`: Database schema and migrations.
- `public/uploads`: Storage for uploaded audio files and cover art.

## License

[MIT](LICENSE)

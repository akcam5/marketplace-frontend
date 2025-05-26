# KADEEL Marketplace Frontend

A modern e-commerce marketplace platform built with Nuxt.js 3 and Vue.js, serving the Guinean market.

## Features

- 🛒 **Marketplace** - Product listings, search, and categories
- 💬 **Real-time Chat** - Communication between buyers and sellers
- 🔐 **Authentication** - User registration, login, and profile management
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS
- 💼 **Job Placement** - Professional placement services

## Tech Stack

- **Framework**: Nuxt.js 3.12.4
- **Frontend**: Vue.js with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Pinia
- **Icons**: Heroicons, Tabler Icons, Lucide

## Setup

Install dependencies:

```bash
npm install
```

## Development

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

Generate static site:

```bash
npm run generate
```

## Environment Variables

Create a `.env` file in the root directory:

```env
API_BASE=http://localhost:3000
```

## Project Structure

```
├── components/     # Reusable Vue components
├── pages/         # File-based routing
├── layouts/       # Layout components
├── store/         # Pinia state management
├── composables/   # Composition functions
├── assets/        # Static assets
└── public/        # Public files
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

# KADEEL Marketplace Frontend - Technical Documentation

## Project Overview
KADEEL is a modern marketplace application built as a Vue.js frontend that serves as a comprehensive platform for professional job placement services and general marketplace functionality in Guinea. The application features a professional job placement service, user authentication, real-time chat, and listing management.

## Tech Stack & Architecture

### Core Framework
- **Nuxt.js 3.12.4** - Vue.js meta-framework providing:
  - Server-side rendering (SSR)
  - Static site generation (SSG)
  - File-based routing
  - Auto-imports
  - Built-in TypeScript support

### Frontend Technologies
- **Vue.js (Latest)** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript development
- **Composition API** - Modern Vue.js development pattern

### Styling & UI
- **Tailwind CSS 6.12.1** - Utility-first CSS framework
- **Custom Design System** with brand colors:
  - Primary: `#71A1A4` (v2-teal)
  - Background: `#F3F3F1` (v2-background)
  - Custom color palette for consistent branding
- **Plus Jakarta Sans** - Custom Google Font integration
- **Responsive Design** - Mobile-first approach

### UI Component Libraries
- **@headlessui/vue 1.7.22** - Unstyled, accessible UI components
- **@heroicons/vue 2.1.5** - Beautiful hand-crafted SVG icons
- **@tabler/icons-vue 3.21.0** - Additional icon set
- **lucide-vue-next 0.441.0** - Modern icon library

### State Management
- **Pinia 2.2.1** - Official Vue.js state management
- **@pinia/nuxt 0.5.3** - Nuxt.js integration for Pinia
- **Modular Store Architecture**:
  - `auth.js` - Authentication state management
  - `listings.js` - Marketplace listings management
  - `chat.js` - Real-time chat functionality

### Backend Integration
- **Custom API Composable** (`useApi.js`) - Centralized API communication
- **JWT Authentication** - Token-based authentication system
- **RESTful API Integration** - Standard HTTP methods (GET, POST, PUT, DELETE)
- **Automatic Token Management** - localStorage integration

### Authentication & Security
- **JWT Token Management** - Secure authentication flow
- **Protected Routes** - Route-level authentication guards
- **Persistent Sessions** - localStorage token persistence
- **Password Reset Flow** - Complete forgot/reset password functionality
- **User Profile Management** - Profile update capabilities

### Key Features Implementation

#### 1. Job Placement Service (`pages/jobs.vue`)
- Comprehensive job placement information
- Multi-step process explanation
- Target audience segmentation
- Contact integration (email, WhatsApp)
- External form integration (Tally.so)

#### 2. User Authentication System
- Login/Register functionality
- Password reset workflow
- Profile management
- Session persistence
- Error handling and validation

#### 3. Real-time Chat System
- Chat conversations management
- Message handling
- User avatars and profiles
- Real-time communication interface

#### 4. Marketplace Functionality
- Listing creation and management
- Image carousel for products
- Search and filtering capabilities
- Category-based organization
- Contact seller modals

#### 5. Responsive Layouts
- **V2 Layout** - Modern, clean design for job placement
- **Default Layout** - Standard marketplace layout
- Mobile-optimized components

### Project Structure
```
├── components/           # Reusable Vue components
│   ├── v2/              # V2 design system components
│   ├── chat/            # Chat-related components
│   └── marketplace/     # Marketplace components
├── pages/               # File-based routing
│   ├── v2/              # V2 design pages
│   ├── listings/        # Marketplace listings
│   └── auth/            # Authentication pages
├── layouts/             # Layout components
├── store/               # Pinia state management
├── composables/         # Reusable composition functions
├── plugins/             # Nuxt.js plugins
├── assets/              # Static assets and styles
└── public/              # Public static files
```

### Development Features
- **Hot Module Replacement** - Fast development experience
- **TypeScript Support** - Type safety and better DX
- **ESLint Integration** - Code quality and consistency
- **Auto-imports** - Automatic component and composable imports
- **Nuxt DevTools** - Enhanced debugging and development tools

### Build & Deployment
- **Static Site Generation** - `nuxt generate` for static hosting
- **Server-Side Rendering** - `nuxt build` for SSR deployment
- **Preview Mode** - `nuxt preview` for production testing
- **Environment Configuration** - Runtime config for different environments

### Performance Optimizations
- **Code Splitting** - Automatic route-based code splitting
- **Tree Shaking** - Unused code elimination
- **Image Optimization** - Optimized asset delivery
- **Lazy Loading** - Component and route lazy loading
- **Caching Strategies** - Built-in Nuxt.js caching

### External Integrations
- **Firebase 10.12.5** - Backend services integration
- **Tally.so Forms** - External form handling for job applications
- **WhatsApp Integration** - Direct communication links
- **Email Integration** - Contact and communication features

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement approach

### Development Environment
- **Node.js** - Runtime environment
- **npm/yarn** - Package management
- **Git** - Version control
- **VS Code** - Recommended IDE with Vue.js extensions

## Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn
- Git

### Installation
```bash
# Clone the repository
git clone [repository-url]

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Generate static site
npm run generate
```

### Environment Variables
```env
API_BASE=http://localhost:3000
```

### Available Scripts
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run generate` - Static generation
- `npm run preview` - Production preview

## Dependencies Overview

### Core Dependencies
```json
{
  "@headlessui/vue": "^1.7.22",
  "@heroicons/vue": "^2.1.5",
  "@nuxtjs/tailwindcss": "^6.12.1",
  "@pinia/nuxt": "^0.5.3",
  "@tabler/icons-vue": "^3.21.0",
  "firebase": "^10.12.5",
  "lucide-vue-next": "^0.441.0",
  "nuxt": "^3.12.4",
  "pinia": "^2.2.1",
  "vue": "latest"
}
```

### Key Configuration Files
- `nuxt.config.ts` - Nuxt.js configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `package.json` - Project dependencies and scripts

## Architecture Decisions

### Why Nuxt.js 3?
- **Full-stack capabilities** - SSR, SSG, and SPA modes
- **Developer experience** - Auto-imports, file-based routing
- **Performance** - Built-in optimizations and caching
- **SEO-friendly** - Server-side rendering capabilities
- **Vue.js ecosystem** - Seamless integration with Vue.js

### Why Pinia for State Management?
- **Official Vue.js state management** - Better TypeScript support
- **Modular architecture** - Easy to organize and maintain
- **DevTools integration** - Excellent debugging experience
- **Composition API friendly** - Modern Vue.js patterns

### Why Tailwind CSS?
- **Utility-first approach** - Rapid UI development
- **Customizable** - Easy to implement design systems
- **Performance** - Purged CSS for production
- **Responsive design** - Mobile-first utilities

This technical stack provides a robust, scalable, and maintainable foundation for the KADEEL marketplace platform, ensuring excellent user experience, developer productivity, and future extensibility. 
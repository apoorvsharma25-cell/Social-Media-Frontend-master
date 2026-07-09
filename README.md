# VMedia Frontend

React SPA for the VMedia social media platform built with Vite, Redux Toolkit, and Material UI.

## Features

- Modern responsive UI with dark/light mode
- Real-time notifications via Socket.IO
- Redux Toolkit for state management
- MUI component library with custom theming
- Formik + Yup form validation
- Debounced user search
- Image preview and upload
- Post feed with pagination

## Setup

```bash
npm install
npm run dev      # Development server (http://localhost:5173)
npm run build    # Production build
```

## Environment Variables

Create a `.env` file:
```
VITE_API_URL=http://localhost:5000/
```

## Project Structure

```
src/
├── components/      # Reusable UI components
│   ├── auth/        # Login, SignUp forms
│   ├── global/      # Sidebar, BottomNav, Loader
│   ├── home/        # CreatePost, SuggestedUsers, TrendingNews
│   ├── posts/       # SinglePost, Comments
│   └── profile/     # UserProfile, EditProfile, Followers/Following
├── context/         # Redux store
│   └── slice/       # Feature slices (auth, post, user, comment, notification)
├── pages/           # Route-level components
├── services/        # API config, Socket.IO
├── styles/          # CSS modules by feature
├── theme/           # MUI theme (light + dark)
└── utils/           # Helpers (date formatting, toast config)
```

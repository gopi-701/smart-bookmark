# Smart Bookmark App

A real-time bookmark manager built with Next.js 15+ (App Router), Supabase, and Tailwind CSS.

## Features

- **Google Authentication**: Secure sign-in without passwords.
- **Real-time Updates**: Bookmarks appear instantly across all devices/tabs.
- **Private Collections**: Row Level Security (RLS) ensures users only see their own data.
- **Responsive UI**: Built with Tailwind CSS and shadcn/ui.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database & Auth**: Supabase (PostgreSQL, GoTrue)
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React

## Setup Instructions

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment Variables**:
    Create a `.env.local` file with your Supabase credentials:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your-project-url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
    ```
4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000).

## Problem & Solution Log

### 1. Supabase Auth Helpers vs. SSR Package
**Problem**: The `@supabase/auth-helpers-nextjs` package is deprecated and caused compatibility issues with Next.js 16 middleware and cookie handling.
**Solution**: Migrated to the newer `@supabase/ssr` package. Implemented dedicated utility functions (`createClient` for server/client components and middleware) to handle cookie management correctly for Next.js 15+ streaming architecture.

### 2. Middleware Deprecation Warning
**Problem**: Next.js 16 warned that the `middleware` file convention is deprecated in favor of `proxy`.
**Note**: The warning refers to an internal Next.js change, but standard `middleware.ts` still works for Supabase auth session management. We ensured the matcher config excludes static assets to optimize performance.

### 3. Directory Structure
**Problem**: Shadcn/ui and `create-next-app` set up a `src/` directory, but initial manual file creation placed `app/` and `components/` in the project root, causing module resolution errors (e.g., `@/utils/...` not found).
**Solution**: Refactored the project structure by moving `app`, `components`, `utils`, and `middleware.ts` into the `src/` directory, aligning with the TypeScript path aliases in `tsconfig.json`.

### 4. Realtime Duplicate Entries
**Problem**: When adding a bookmark, the UI would sometimes show duplicates because both the optimistic update (or local state update) and the Realtime subscription event (INSERT) added the same item.
**Solution**: Added a check in the Realtime subscription callback to ensure the incoming bookmark ID doesn't already exist in the state before adding it.

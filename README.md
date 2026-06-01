# Student Management System

A modern, full-stack Student Management System built with Next.js 15, Prisma, and Tailwind CSS. Features complete CRUD functionality, responsive design, and robust validation.

## Features

- 🔐 **Admin Authentication:** Simple session-based login.
- 👥 **Student CRUD:** Create, Read, Update, and Delete student records.
- 🔍 **Search & Filter:** Find students by name or filter by enrolled course.
- 📊 **Dashboard Analytics:** High-level overview of total students, courses, and recent registrations.
- ✨ **Modern UI:** Built using Shadcn UI, Radix UI, and Tailwind CSS for a premium look.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React, Tailwind CSS, Shadcn UI
- **Backend:** Next.js API Routes (Serverless Functions)
- **Database:** PostgreSQL (Neon / Supabase compatible)
- **ORM:** Prisma Client
- **Validation:** Zod, React Hook Form

## Local Development Setup

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Create a `.env` file (or use the provided one) and set your PostgreSQL connection URL:
   ```env
   DATABASE_URL="postgresql://user:password@host:5432/dbname?schema=public"
   ADMIN_USERNAME="admin"
   ADMIN_PASSWORD="password"
   SESSION_SECRET="super-secret-key"
   ```

3. **Set up the Database Schema:**
   Push the Prisma schema to your PostgreSQL database:
   ```bash
   npx prisma db push
   ```

4. **Seed the Database (Optional):**
   Add initial mock data to test the system:
   ```bash
   npx prisma db seed
   ```

5. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser. Log in using the `ADMIN_USERNAME` and `ADMIN_PASSWORD` (default: `admin` / `password`).

## Deployment Instructions (Vercel)

This application is optimized for deployment on Vercel.

1. Push your code to a GitHub repository.
2. Log in to [Vercel](https://vercel.com/) and create a new project.
3. Import your GitHub repository.
4. In the **Environment Variables** section, add all variables from your `.env` file:
   - `DATABASE_URL` (Make sure to use the connection pooling URL if using Neon/Supabase)
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
   - `SESSION_SECRET`
5. Click **Deploy**. Vercel will automatically detect the Next.js framework, run `prisma generate`, and build your application.

## Project Structure

- `/app`: Next.js 15 App Router pages and API routes.
- `/components/ui`: Shadcn UI reusable components.
- `/lib`: Utility functions, Prisma client instance, and Zod schemas.
- `/prisma`: Prisma schema and database seed scripts.

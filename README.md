# Ecommerce Admin Dashboard

A professional admin dashboard for managing an ecommerce store built with Next.js, MongoDB, and NextAuth. This project provides a streamlined interface for controlling products, categories, orders, and user access from a single application.

## Overview

This application is designed for store administrators who need to oversee day-to-day ecommerce operations efficiently. It combines a secure authentication flow with role-based access control and a set of management tools for catalog and order administration.

## Key Features

- Secure Google authentication with NextAuth
- Role-based access for admin and superadmin users
- Dashboard metrics for orders and revenue by day, week, and month
- Product management with create, edit, and delete actions
- Product image uploads via AWS S3
- Category management with parent/child relationships and custom properties
- Order review with customer and shipping details
- User administration with invite-based access and promotion to admin roles

## Tech Stack

- Next.js 15 (Pages Router)
- React 19
- MongoDB with Mongoose
- NextAuth for authentication and session management
- Tailwind CSS for styling
- AWS S3 for product image storage
- Axios, SweetAlert2, and react-sortablejs for UI interactions

## Project Structure

- `components/` – reusable UI components such as layout, navigation, forms, and loaders
- `lib/` – shared helpers for authentication, MongoDB, and Mongoose connections
- `models/` – Mongoose schemas for users, products, categories, orders, and invitations
- `pages/` – application routes and API handlers
- `public/` – static assets
- `styles/` – global styling and theme files
- `utils/` – utility helpers such as alert wrappers

## Prerequisites

Before running the project locally, make sure you have:

- Node.js 18 or newer
- npm
- A MongoDB instance
- Google OAuth credentials
- An AWS S3 bucket with access keys for image uploads

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ecommerce-admin
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root and add the required environment variables:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   GOOGLE_ID=your_google_oauth_client_id
   GOOGLE_SECRET=your_google_oauth_client_secret
   S3_ACCESS_KEY=your_aws_access_key
   S3_SECRET_ACCESS_KEY=your_aws_secret_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` – start the development server
- `npm run build` – create a production build
- `npm run start` – run the production build locally
- `npm run lint` – run ESLint checks

## Usage

Once the app is running:

- Sign in with your Google account
- Access the dashboard to review order and revenue metrics
- Manage products and categories from the admin navigation
- Review orders and manage user access from the admin controls

## Deployment

This project can be deployed to platforms such as Vercel or any Node.js-compatible hosting service that supports environment variables and external services like MongoDB and AWS S3.

## Notes

- Product images are uploaded to AWS S3 and linked from the database.
- Access is controlled through NextAuth session roles, so only authorized users can manage store data.

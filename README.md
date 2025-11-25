# ShopSync

A modern e-commerce platform built with Next.js 15, Supabase, and TypeScript.

## Features

- 🛍️ Product catalog with shopping cart
- 🔐 Authentication with Supabase Auth
- 💾 Real-time data with Supabase Database
- 🎨 Modern UI with Tailwind CSS and shadcn/ui
- 🌙 Dark mode support
- 📱 Responsive design
- 🔧 **Product Management CRUD** - Add, edit, delete, and manage products
- 🖼️ **Image Upload** - Upload product images to Supabase Storage

## Product Management Setup

The `/manage-product` page provides a complete CRUD interface for managing products. Here's what you need to set up:

### 1. Database Setup

Run the SQL commands from `supabase-setup.sql` in your Supabase dashboard:

```sql
-- This will create the products table with timestamps
-- and set up the storage bucket for product images
```

### 2. Storage Bucket Setup

The setup script automatically creates:

- A public storage bucket named `product-images`
- Appropriate policies for uploading, viewing, and managing images
- Authenticated users can upload/delete images
- Public read access for displaying images

### 3. Environment Variables

Make sure you have the following environment variables set:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Using the Product Management Interface

Navigate to `/manage-product` to access the CRUD interface:

#### Features:

- **📋 Products Table**: View all products with images, details, and actions
- **➕ Add Product**: Create new products with image upload
- **✏️ Edit Product**: Modify existing product information
- **🗑️ Delete Product**: Remove products with confirmation
- **🖼️ Image Management**: Upload and manage product images
- **📱 Responsive Design**: Works on desktop and mobile

#### Form Fields:

- **Title**: Product name (required)
- **Brand**: Product brand (required)
- **Description**: Product description (required)
- **Price**: Product price in USD (required, minimum 0)
- **Reward Percentage**: Cashback percentage (0-100%, default 1.0%)
- **Image**: Product image upload (optional)

#### Image Upload:

- Supports common image formats (JPG, PNG, GIF, WebP)
- Images are stored in Supabase Storage
- Automatic file naming with timestamps
- Preview of current image when editing

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up your Supabase project and add environment variables
4. Run the SQL setup script in your Supabase dashboard
5. Start the development server: `npm run dev`
6. Navigate to `/manage-product` to start managing products

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Database**: Supabase PostgreSQL
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Language**: TypeScript

## Project Structure

```
app/
  manage-product/        # Product CRUD interface
    page.tsx            # Main product management page
  api/
    chat/              # AI chat API route
components/
  ui/                  # shadcn/ui components
lib/
  supabase/           # Supabase client configuration
types/
  product.ts          # Product type definitions
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test the product management features
5. Submit a pull request

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# TrendHive 🛍️

A modern, trendy ecommerce platform built with Next.js, featuring user authentication, product management, shopping cart, and Stripe payment integration.

## Features

- 🔐 User authentication with NextAuth.js
- 🛒 Shopping cart with Zustand state management
- 💳 Stripe payment processing
- 📦 Product management (CRUD operations)
- 🔍 Product search and filtering
- 📱 Responsive design with Tailwind CSS
- 📊 Order tracking and history
- 🎨 Modern UI with gradient designs

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS
- **Database:** Prisma with SQLite
- **Authentication:** NextAuth.js
- **Payments:** Stripe
- **State Management:** Zustand

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd trendhive
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Stripe keys and other required environment variables.

4. **Set up the database**
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Environment Variables

Create a `.env.local` file with the following variables:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
NEXT_PUBLIC_DOMAIN="http://localhost:3000"
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
trendhive/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── api/            # API routes
│   │   ├── auth/           # Authentication pages
│   │   ├── admin/          # Admin panel
│   │   └── ...             # Other pages
│   ├── components/         # Reusable components
│   └── lib/                # Utility functions
├── prisma/                 # Database schema and migrations
├── public/                 # Static assets
└── ...config files
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

# Ktlian Wears - E-commerce Platform

A modern e-commerce website built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, responsive design with Tailwind CSS
- **Product Catalog**: Browse products with filtering and search
- **Shopping Cart**: Persistent cart with localStorage
- **Admin Dashboard**: Complete product management system
- **User Authentication**: Account management and order history
- **Responsive Layout**: Mobile-first design approach
- **TypeScript**: Full type safety throughout the application

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with header/footer
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── layout/           # Layout components
│   │   ├── Header.tsx    # Navigation header
│   │   └── Footer.tsx    # Site footer
│   ├── product/          # Product-related components
│   │   └── ProductCard.tsx # Product display card
│   └── ui/               # UI components
│       ├── HeroSection.tsx      # Homepage hero
│       └── FeaturedProducts.tsx # Featured products grid
├── hooks/                # Custom React hooks
│   └── useCart.ts        # Cart management hook
├── types/                # TypeScript type definitions
│   └── index.ts          # Main type definitions
└── utils/                # Utility functions
    └── format.ts         # Formatting utilities
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React hooks + localStorage
- **Icons**: Heroicons (SVG)
- **Fonts**: Geist Sans & Geist Mono

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/dias-jaqsylyq/ktlian-wears.git
cd ktlian-wears
```

### Admin Access

To access the admin dashboard:

1. Navigate to `/admin/login`
2. Use the demo credentials:
   - **Email**: `admin@ktlianwears.com`
   - **Password**: `admin123`
3. Or use super admin credentials:
   - **Email**: `super@ktlianwears.com`
   - **Password**: `admin123`

**Admin Features:**
- Add, edit, and delete products
- Manage product inventory
- View product analytics
- Dashboard with key metrics

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Component Architecture

### Layout Components

- **Header**: Navigation bar with logo, menu, search, and cart
- **Footer**: Site footer with links and company information

### Product Components

- **ProductCard**: Individual product display with image, price, and add to cart
- **FeaturedProducts**: Grid layout for displaying product collections

### UI Components

- **HeroSection**: Homepage banner with call-to-action
- **FeaturedProducts**: Product showcase section

## 🔧 Customization

### Styling

The project uses Tailwind CSS for styling. You can customize the design by:

- Modifying the `tailwind.config.js` file
- Updating component classes
- Adding custom CSS in `globals.css`

### Data

Currently using mock data. To integrate with a real backend:

1. Replace mock data in components with API calls
2. Set up API routes in `src/app/api/`
3. Update types to match your data structure

## 📱 Responsive Design

The application is built with a mobile-first approach:

- Mobile: Single column layouts
- Tablet: Two-column grids
- Desktop: Multi-column layouts with enhanced navigation

## 🔒 Environment Variables

Create a `.env.local` file for environment variables:

```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

## 🚀 Deployment

### GitLab Pages (Recommended)

1. Push your code to GitLab
2. Set up GitLab CI/CD pipeline
3. Deploy to GitLab Pages

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Vercel
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a merge request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@ktlianwears.com or create an issue in the repository.

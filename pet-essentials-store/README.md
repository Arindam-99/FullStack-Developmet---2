# 🐾 PetEssentials - Full-Featured Pet E-Commerce Store

A comprehensive, responsive e-commerce platform built with React.js and Bootstrap, designed specifically for pet owners to find everything their beloved pets need.

## ✨ Features

### 🛍️ Core E-Commerce Functionality

- **Product Catalog**: Browse products for dogs, cats, birds, fish, and small pets
- **Advanced Filtering**: Filter by pet type, category, price range, and search
- **Shopping Cart**: Add, remove, and manage quantities with persistent storage
- **Wishlist**: Save favorite products for later
- **Checkout Process**: Complete order flow with shipping and payment forms
- **Product Details**: Detailed product pages with reviews, specifications, and related products

### 🐕 Pet-Specific Features

- **Multi-Pet Support**: Dedicated sections for different pet types
- **Category Organization**: Food & Treats, Toys, Grooming, Accessories
- **Service Booking**: Professional grooming, vet checkups, and training services
- **Product Recommendations**: Smart suggestions based on pet type

### 🎨 Design & User Experience

- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Bootstrap Framework**: Professional, consistent styling
- **Interactive UI**: Hover effects, smooth transitions, and animations
- **Accessibility**: Screen reader friendly with proper ARIA labels
- **Modern Icons**: Bootstrap Icons for consistent visual language

### 🔧 Technical Features

- **React Router**: Multi-page navigation with URL parameters
- **Context API**: Global state management for cart and wishlist
- **Local Storage**: Persistent cart and wishlist data
- **Component Architecture**: Reusable, modular components
- **Responsive Images**: Optimized loading with proper aspect ratios

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd pet-essentials-store
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation and search
│   ├── Footer.jsx      # Site footer with links
│   └── ProductCard.jsx # Product display component
├── context/            # React Context providers
│   ├── CartContext.jsx # Shopping cart state
│   └── WishlistContext.jsx # Wishlist state
├── data/               # Mock data and constants
│   └── products.js     # Product catalog and services
├── pages/              # Main application pages
│   ├── Home.jsx        # Landing page
│   ├── Products.jsx    # Product listing with filters
│   ├── ProductDetails.jsx # Individual product page
│   ├── Cart.jsx        # Shopping cart
│   ├── Checkout.jsx    # Order completion
│   ├── Wishlist.jsx    # Saved products
│   └── Services.jsx    # Service booking
├── App.jsx             # Main application component
├── App.css             # Custom styles
└── main.jsx            # Application entry point
```

## 🛠️ Technologies Used

- **Frontend Framework**: React.js 18
- **Build Tool**: Vite
- **UI Framework**: Bootstrap 5 + React Bootstrap
- **Routing**: React Router DOM
- **Icons**: Bootstrap Icons
- **State Management**: React Context API + useReducer
- **Styling**: CSS3 + Bootstrap Classes
- **Development**: ESLint for code quality

## 🎯 Key Components

### ProductCard

Reusable component for displaying products with:

- Product image with discount badges
- Rating display with stars
- Add to cart and wishlist functionality
- Responsive design for different screen sizes

### Cart Management

- Add/remove products
- Quantity adjustment
- Price calculations with tax and shipping
- Persistent storage using localStorage

### Advanced Filtering

- Filter by pet type (Dog, Cat, Bird, Fish, Small Pets)
- Category filtering (Food, Toys, Grooming, Accessories)
- Price range selection
- Search functionality
- Sort options (Name, Price, Rating)

### Service Booking

- Professional pet services
- Interactive booking modal
- Form validation
- Service details and pricing

## 📱 Responsive Design

The application is fully responsive with:

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Adapted layouts for medium screens
- **Desktop Experience**: Full-featured desktop interface
- **Touch Friendly**: Large buttons and touch targets
- **Performance**: Optimized images and lazy loading

## 🔮 Future Enhancements

- **User Authentication**: Login/register functionality
- **Payment Integration**: Real payment processing
- **Order Tracking**: Track order status and history
- **Product Reviews**: Customer review system
- **Blog Section**: Pet care tips and articles
- **Subscription Box**: Monthly pet supply subscriptions
- **Admin Panel**: Product and order management
- **API Integration**: Backend API connectivity

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Unsplash**: High-quality pet images
- **Bootstrap**: UI framework and components
- **React Community**: Excellent documentation and resources
- **Vite**: Fast build tool and development server

---

**Built with ❤️ for pet lovers everywhere! 🐾**

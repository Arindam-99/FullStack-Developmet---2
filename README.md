# 🐾 Pet Essentials Store

A modern, full-featured e-commerce web application for pet supplies and services built with React, Vite, and Bootstrap. This comprehensive platform offers everything pet owners need - from premium pet food and accessories to professional grooming and veterinary services.

![Pet Essentials Store](./pet-essentials-store/src/assets/favicon.jpeg)

## 📸 **Website Screenshots**

### **🏠 Home Page**

The landing page features a hero section, pet type navigation, featured products, and professional services with rupee pricing.

### **🛍️ Products Page**

Advanced filtering and sorting capabilities with responsive product cards showing detailed information.

### **🔐 Login/Register**

Dual-tab authentication system with form validation and social login options.

### **📦 Order Management**

Comprehensive order history with tracking, status updates, and reorder functionality.

### **🏥 Service Booking**

Interactive booking system for professional pet services with date/time selection.

_Note: The website is fully responsive and works seamlessly across desktop, tablet, and mobile devices._

## 🌟 Features

### 🛒 **E-Commerce Functionality**

- **Product Catalog**: Browse products by categories (Food, Toys, Grooming, Accessories)
- **Pet Type Filtering**: Filter products by pet type (Dogs, Cats, Birds, Fish, Small Pets)
- **Advanced Search**: Search products by name, brand, category, or description
- **Shopping Cart**: Add/remove items, update quantities, view totals
- **Wishlist**: Save favorite products for later
- **Price Filtering**: Filter products by price ranges
- **Product Sorting**: Sort by name, price (low to high/high to low), or rating

### 🔐 **User Authentication**

- **Sign In/Sign Up**: Dual-tab authentication system
- **Social Login**: Google and Facebook integration ready
- **Session Management**: Persistent login with localStorage
- **User Profile**: Personal account management
- **Order History**: View past orders and track shipments

### 📦 **Order Management**

- **Checkout Process**: Comprehensive checkout with shipping and payment forms
- **Order Tracking**: Track order status (Processing, Shipped, Delivered)
- **Order History**: View detailed order information
- **Reorder Functionality**: One-click reorder from previous purchases
- **Order Details**: Expandable modal with full order breakdown

### 🏥 **Service Booking**

- **Professional Services**: Pet grooming, veterinary checkups, training sessions
- **Interactive Booking**: Modal-based booking system with form validation
- **Service Details**: Comprehensive service information with pricing
- **Appointment Scheduling**: Date and time slot selection
- **Authentication Check**: Login required for booking services

### 💰 **Pricing & Currency**

- **Indian Rupees (₹)**: All prices displayed in INR
- **Formatted Pricing**: Proper comma separation for large numbers
- **Free Shipping**: On orders over ₹2000
- **Discount Display**: Original price vs. sale price

## 🛠️ **Technology Stack**

### **Frontend**

- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **React Router DOM**: Client-side routing and navigation
- **Bootstrap 5**: Responsive UI framework
- **React Bootstrap**: Bootstrap components for React
- **Bootstrap Icons**: Comprehensive icon library

### **State Management**

- **React Context API**: Global state management for cart and wishlist
- **Local Storage**: Persistent data storage for user sessions
- **React Hooks**: useState, useEffect, useContext for state management

### **Styling & UI**

- **Responsive Design**: Mobile-first approach with Bootstrap grid
- **Custom CSS**: Additional styling for enhanced user experience
- **Interactive Elements**: Hover effects, transitions, and animations
- **Accessibility**: ARIA labels and keyboard navigation support

## 📁 **Project Structure**

```
pet-essentials-store/
├── public/
├── src/
│   ├── assets/
│   │   ├── favicon.jpeg          # Green heart favicon
│   │   └── react.svg
│   ├── components/
│   │   ├── Header.jsx            # Navigation header with search
│   │   ├── Footer.jsx            # Site footer
│   │   └── ProductCard.jsx       # Reusable product card component
│   ├── context/
│   │   ├── CartContext.jsx       # Shopping cart state management
│   │   └── WishlistContext.jsx   # Wishlist state management
│   ├── data/
│   │   └── products.js           # Product data, categories, and services
│   ├── pages/
│   │   ├── Home.jsx              # Landing page with hero and features
│   │   ├── Products.jsx          # Product catalog with filtering
│   │   ├── ProductDetails.jsx    # Individual product details
│   │   ├── Cart.jsx              # Shopping cart page
│   │   ├── Checkout.jsx          # Checkout process
│   │   ├── Wishlist.jsx          # Saved products
│   │   ├── Services.jsx          # Professional services
│   │   ├── Profile.jsx           # User profile management
│   │   ├── Login.jsx             # Authentication (Sign In/Sign Up)
│   │   ├── Orders.jsx            # Order history and tracking
│   │   ├── Grooming.jsx          # Grooming services
│   │   └── Accessories.jsx       # Pet accessories
│   ├── App.jsx                   # Main app component with routing
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles
├── index.html                    # HTML template
├── package.json                  # Dependencies and scripts
└── README.md                     # Project documentation
```

This is my Full Stack Development Project – 2, primarily focused on building a responsive and interactive frontend using React.js with a clean Bootstrap-based UI design. The application’s frontend is fully functional, featuring modern layouts and reusable components to ensure scalability and smooth user experience.

## 🚀 **Getting Started**

### **Prerequisites**

- Node.js (v16 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### **Installation**

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/FullStack-Developmet---2.git
   cd FullStack-Developmet---2
   ```

2. **Navigate to the project directory**

   ```bash
   cd pet-essentials-store
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173/`
   - The application will automatically reload when you make changes

### **Build for Production**

```bash
npm run build
```

### **Preview Production Build**

```bash
npm run preview
```

## 📱 **How the Website Works**

### **🏠 Home Page**

- **Hero Section**: Welcome message with call-to-action buttons
- **Features**: Highlights of free shipping, secure payment, returns, and support
- **Pet Types**: Quick navigation to products by pet category
- **Featured Products**: Showcase of top-rated items
- **Professional Services**: Service booking with pricing in rupees
- **Newsletter**: Email subscription for updates

### **🛍️ Shopping Experience**

#### **Product Browsing**

1. **Navigate to Products**: Click "Products" in the header or "Shop Now" button
2. **Filter Products**: Use sidebar filters for:
   - Pet Type (Dogs, Cats, Birds, Fish, Small Pets)
   - Category (Food, Toys, Grooming, Accessories)
   - Price Range (Under ₹1000, ₹1000-₹2500, etc.)
3. **Sort Products**: Use dropdown to sort by name, price, or rating
4. **Search**: Use the search bar to find specific products

#### **Product Details**

1. **Click on any product** to view detailed information
2. **View**: High-quality images, descriptions, pricing, ratings
3. **Add to Cart**: Select quantity and add to shopping cart
4. **Add to Wishlist**: Save products for later purchase

#### **Shopping Cart**

1. **View Cart**: Click cart icon in header
2. **Manage Items**: Update quantities or remove items
3. **View Totals**: See subtotal, shipping, tax, and total
4. **Proceed to Checkout**: Complete purchase process

### **🔐 User Authentication**

#### **Sign Up Process**

1. **Click "Sign In"** in the header
2. **Switch to "Sign Up" tab**
3. **Fill out form**: Name, email, phone, password
4. **Agree to terms** and create account
5. **Email verification**: Check email for confirmation

#### **Sign In Process**

1. **Click "Sign In"** in the header
2. **Enter credentials**: Email and password
3. **Optional**: Check "Remember me" for persistent login
4. **Access account**: View profile, orders, and settings

### **📦 Order Management**

#### **Checkout Process**

1. **Review Cart**: Ensure all items are correct
2. **Shipping Information**: Enter delivery address
3. **Payment Details**: Add credit/debit card information
4. **Order Notes**: Add special instructions (optional)
5. **Place Order**: Confirm and submit order

#### **Order Tracking**

1. **Access Orders**: Click "My Orders" in user dropdown
2. **View Status**: See order progress (Processing → Shipped → Delivered)
3. **Track Shipment**: Use tracking number for real-time updates
4. **Order Details**: View complete order breakdown
5. **Reorder**: One-click reorder from previous purchases

### **🏥 Service Booking**

#### **Book Professional Services**

1. **Browse Services**: View available services on home page
2. **Click "Book Now"**: Opens booking modal (login required)
3. **Fill Booking Form**:
   - Personal information (name, email, phone)
   - Pet details (name, type)
   - Preferred date and time
   - Additional notes
4. **Confirm Booking**: Submit appointment request
5. **Confirmation**: Receive booking confirmation alert

#### **Available Services**

- **Professional Pet Grooming**: ₹2,600 (2-3 hours)
- **Veterinary Checkup**: ₹3,400 (45 minutes)
- **Pet Training Session**: ₹3,000 (1 hour)

## 🎨 **User Interface Features**

### **Responsive Design**

- **Mobile-First**: Optimized for smartphones and tablets
- **Bootstrap Grid**: Flexible layout system
- **Touch-Friendly**: Large buttons and easy navigation
- **Cross-Browser**: Compatible with all modern browsers

### **Interactive Elements**

- **Hover Effects**: Visual feedback on buttons and cards
- **Loading States**: Progress indicators during actions
- **Animations**: Smooth transitions and micro-interactions
- **Modal Windows**: Overlay dialogs for detailed information

### **Accessibility**

- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: ARIA labels and semantic HTML
- **Color Contrast**: High contrast for readability
- **Focus Indicators**: Clear focus states for navigation

## 📊 **Key Statistics**

### **Product Catalog**

- **12 Products**: Across all pet categories
- **5 Pet Types**: Dogs, Cats, Birds, Fish, Small Pets
- **4 Categories**: Food & Treats, Toys, Grooming, Accessories
- **3 Professional Services**: Grooming, Veterinary, Training

### **Price Range**

- **Minimum**: ₹519 (Tropical Fish Food Flakes)
- **Maximum**: ₹7,999 (Automatic Cat Litter Box)
- **Average**: ₹2,500 (Across all products)
- **Free Shipping**: Orders over ₹2,000

## 🔮 **Future Enhancements**

### **Backend Integration**

- **Database**: MongoDB or PostgreSQL for data persistence
- **API**: RESTful API with Node.js/Express or Django
- **Authentication**: JWT tokens with secure user management
- **Payment Gateway**: Razorpay, Stripe, or PayPal integration
- **Email Service**: Automated order confirmations and notifications

### **Additional Features**

- **Product Reviews**: User ratings and reviews system
- **Inventory Management**: Real-time stock tracking
- **Admin Dashboard**: Product and order management
- **Push Notifications**: Order updates and promotional offers
- **Multi-language**: Support for regional languages
- **Dark Mode**: Theme switching capability

### **Mobile App**

- **React Native**: Cross-platform mobile application
- **Offline Support**: Browse products without internet
- **Push Notifications**: Real-time order updates
- **Camera Integration**: Visual product search

## 🤝 **Contributing**

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 **Author**

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 **Acknowledgments**

- **React Team**: For the amazing React framework
- **Bootstrap Team**: For the responsive UI components
- **Unsplash**: For high-quality product images
- **Vite Team**: For the fast development experience
- **Open Source Community**: For inspiration and resources

## 📞 **Support**

If you have any questions or need help with the project:

1. **Check the documentation** above
2. **Search existing issues** on GitHub
3. **Create a new issue** with detailed information
4. **Contact the author** via email or LinkedIn

---

**⭐ If you found this project helpful, please give it a star on GitHub!**

---

_This project is part of Full Stack Development learning journey, showcasing modern React development practices with a focus on user experience and responsive design._

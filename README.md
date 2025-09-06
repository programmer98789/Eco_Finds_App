# 🌱 EcoFinds - Sustainable Second-Hand Marketplace

A full-featured web application for buying and selling pre-owned goods, promoting sustainable consumption through an intuitive marketplace platform.

![EcoFinds Preview](https://img.shields.io/badge/Status-Ready%20for%20Development-green)
![Tech Stack](https://img.shields.io/badge/Tech-HTML5%20%7C%20CSS3%20%7C%20JavaScript%20%7C%20Python-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 📋 Overview

EcoFinds is a comprehensive second-hand marketplace designed to revolutionize how people buy and sell pre-owned goods. The platform emphasizes sustainability, community trust, and ease of use, making it simple for users to extend product lifecycles and reduce waste.

### 🎯 Key Features

- **User Authentication**: Secure login/signup system with session management
- **Profile Management**: Customizable user profiles with dashboard
- **Product Listings**: Create, edit, delete, and browse product listings
- **Search & Filter**: Advanced search with category filtering
- **Shopping Cart**: Add items and manage purchases
- **Purchase History**: Track previous transactions
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Sustainability Focus**: Promotes eco-friendly consumption

## 🚀 Quick Start

### Prerequisites

- Python 3.7+ (for local development server)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Git (for version control)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ecofinds-marketplace.git
   cd ecofinds-marketplace
   ```

2. **Install Python dependencies** (optional, for development server)
   ```bash
   pip install -r requirements.txt
   ```

3. **Launch the application**
   ```bash
   # Using Python launcher (recommended)
   python launcher.py
   
   # Alternative: Simple Python server
   python -m http.server 8000
   ```

4. **Open your browser** to `http://localhost:8000`

### Test Accounts

The application comes with pre-configured test accounts:

- **Email**: `john@example.com` | **Password**: `password123`
- **Email**: `sarah@example.com` | **Password**: `password123`

## 🖥️ Application Screens

### Authentication
- **Login/Signup**: Secure user authentication with form validation
- **Session Management**: Maintains user sessions during browsing

### User Dashboard
- **Profile Overview**: Display user information and statistics
- **Quick Actions**: Navigate to key features like product listing
- **Account Settings**: Edit profile information

### Product Management
- **Browse Products**: View all available listings with search and filters
- **Product Details**: Comprehensive product information display
- **Add Listing**: Create new product listings with images and details
- **My Listings**: Manage personal product listings (CRUD operations)

### Shopping Features
- **Shopping Cart**: Review and manage selected items
- **Purchase History**: Track completed transactions
- **Category Filtering**: Browse by product categories
- **Keyword Search**: Find specific products quickly

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Grid and Flexbox
- **Vanilla JavaScript**: Client-side functionality and interactivity
- **Responsive Design**: Mobile-first approach

### Development Tools
- **Python**: Local development server with launcher
- **Git**: Version control and collaboration
- **GitHub**: Repository hosting and deployment

### Architecture
- **Single Page Application (SPA)**: Client-side routing
- **Component-Based**: Modular view system
- **In-Memory Storage**: Session-based data management
- **RESTful Patterns**: Structured data operations

## 🎨 Design System

### Color Palette
- **Primary**: Earth tones and sustainable greens
- **Secondary**: Warm browns and teals
- **Accent**: Orange highlights for calls-to-action
- **Neutral**: Cream and gray backgrounds

### Typography
- **Clean, readable fonts** optimized for accessibility
- **Hierarchical headings** for clear information structure
- **Consistent spacing** following design principles

### UI Components
- **Cards**: Product and information display
- **Buttons**: Multiple variants (primary, secondary, outline)
- **Forms**: Validated inputs with error handling
- **Navigation**: Intuitive menu and routing system

## 📁 Project Structure

```
ecofinds-marketplace/
├── index.html              # Main application entry point
├── style.css               # Complete stylesheet with design system
├── app.js                  # Application JavaScript logic
├── launcher.py             # Python development server
├── requirements.txt        # Python dependencies
├── README.md              # Project documentation
├── .gitignore             # Git ignore patterns
├── package.json           # Node.js metadata (optional)
└── .github/
    └── workflows/
        └── deploy.yml     # GitHub Pages deployment
```

## 🔧 Development

### Local Development

1. **Start the development server**:
   ```bash
   python launcher.py
   ```

2. **The application will open automatically** in your default browser

3. **Make changes** to HTML, CSS, or JavaScript files

4. **Refresh browser** to see changes (no build step required)

### Adding New Features

1. **HTML**: Add new views in the `index.html` file
2. **CSS**: Add styles in `style.css` following the existing design system
3. **JavaScript**: Add functionality in `app.js` following the modular pattern

### Code Organization

- **Views**: Each screen is a separate div with a unique ID
- **State Management**: Global application state in JavaScript objects
- **Event Handlers**: Organized by feature area
- **Data Models**: Simple JavaScript objects for users, products, etc.

## 🚀 Deployment

### GitHub Pages (Recommended)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages**:
   - Go to repository Settings
   - Navigate to Pages section
   - Select "Deploy from branch"
   - Choose "main" branch
   - Save settings

3. **Access your live site** at `https://yourusername.github.io/ecofinds-marketplace`

### Other Hosting Options

- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **Firebase Hosting**: Google's hosting platform
- **Surge.sh**: Simple static site hosting

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration and login
- [ ] Product creation and editing
- [ ] Search and filter functionality
- [ ] Cart operations
- [ ] Profile management
- [ ] Responsive design on mobile
- [ ] Cross-browser compatibility

### Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer 11+ (limited)

## 🤝 Contributing

We welcome contributions to EcoFinds! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/new-feature`
3. **Make your changes** and test thoroughly
4. **Commit your changes**: `git commit -m "Add new feature"`
5. **Push to branch**: `git push origin feature/new-feature`
6. **Create a Pull Request**

### Development Guidelines

- Follow existing code style and patterns
- Add comments for complex functionality
- Test across multiple browsers
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♀️ Support

If you encounter any issues or have questions:

1. **Check the documentation** above
2. **Search existing issues** on GitHub
3. **Create a new issue** with detailed information
4. **Join our community** discussions

## 🌟 Acknowledgments

- Built for hackathon/coding challenge
- Inspired by sustainable consumption principles
- Designed with accessibility and user experience in mind

---

**Made with 💚 for a more sustainable future**
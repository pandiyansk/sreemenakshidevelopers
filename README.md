# BuildCraft - Modern Construction Company Website

A modern, responsive real estate/construction company website built with React, Node.js, and MongoDB. This project replicates the structure and functionality of professional construction websites with a clean, professional design.

## 🚀 Features

- **Modern UI/UX Design** with Tailwind CSS
- **Fully Responsive** for all devices
- **Smooth Animations** with Framer Motion
- **Interactive Navigation** with mobile menu
- **Project Gallery** with filtering and search
- **Contact Form** with validation
- **Google Maps Integration**
- **Hero Sections** with call-to-action
- **Company Overview** and team sections
- **Testimonials** and client reviews
- **Service Listings** with detailed descriptions

## 🛠 Technologies Used

### Frontend
- **React 18** - Modern JavaScript framework
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **React Icons** - Icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 📁 Project Structure

```
website/
├── frontend/                 # React frontend application
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.js
│   │   │   └── Footer.js
│   │   ├── pages/           # Page components
│   │   │   ├── Home.js
│   │   │   ├── About.js
│   │   │   ├── Projects.js
│   │   │   └── Contact.js
│   │   ├── App.js          # Main App component
│   │   ├── index.js        # Entry point
│   │   └── index.css       # Global styles
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/                 # Node.js backend application
│   ├── server.js           # Main server file
│   ├── package.json
│   └── .env.example        # Environment variables template
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd website
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up Environment Variables**
   ```bash
   cd ../backend
   cp .env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/construction_website
   PORT=5000
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

### Running the Application

1. **Start MongoDB**
   - If using local MongoDB: `mongod`
   - If using MongoDB Atlas: Ensure your connection string is in `.env`

2. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   The backend will run on `http://localhost:5000`

3. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## 📱 Pages Overview

### Home Page (`/`)
- Hero section with compelling call-to-action
- Company features and values
- Service overview
- Featured projects showcase
- Client testimonials
- Company process workflow
- Contact CTA section

### About Page (`/about`)
- Company story and history
- Achievement statistics
- Core values and principles
- Company timeline/milestones
- Leadership team
- Company mission and vision

### Projects Page (`/projects`)
- Project gallery with filtering
- Search functionality
- Category filters (Residential, Commercial)
- Price range filters
- Project details with specifications
- Image galleries
- Client information

### Contact Page (`/contact`)
- Contact form with validation
- Company contact information
- Google Maps integration
- Social media links
- FAQ section
- Working hours and address

## 🎨 Design Features

### Responsive Design
- Mobile-first approach
- Tablet and desktop layouts
- Touch-friendly navigation
- Optimized images for all screen sizes

### Animations
- Smooth scroll animations
- Hover effects on interactive elements
- Page transition animations
- Loading states and micro-interactions

### UI Components
- Modern navigation with dropdown menus
- Card-based layouts
- Form validation
- Image galleries
- Testimonial carousels
- Statistics counters

## 🔧 Customization

### Adding New Pages
1. Create a new component in `frontend/src/pages/`
2. Add the route in `frontend/src/App.js`
3. Update the navigation in `frontend/src/components/Navbar.js`

### Modifying Styles
- Edit `tailwind.config.js` for theme customization
- Modify `frontend/src/index.css` for global styles
- Use Tailwind utility classes for component styling

### Backend API Endpoints
- Add new routes in `backend/server.js`
- Create new Mongoose schemas for data models
- Implement middleware for authentication/validation

## 📊 Database Schema

### Projects Collection
```javascript
{
  title: String,
  category: String, // 'Residential', 'Commercial'
  price: String,
  client: String,
  description: String,
  image: String,
  images: [String],
  featured: Boolean,
  createdAt: Date
}
```

### Contact Collection
```javascript
{
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  createdAt: Date
}
```

### Testimonials Collection
```javascript
{
  name: String,
  rating: Number,
  message: String,
  project: String,
  createdAt: Date
}
```

## 🚀 Deployment

### Frontend (Netlify/Vercel)
1. Build the frontend: `npm run build`
2. Deploy the `build` folder to your hosting provider
3. Set environment variables for API endpoints

### Backend (Heroku/Railway)
1. Deploy the Node.js application
2. Set environment variables in the hosting platform
3. Ensure MongoDB connection is configured

### Database (MongoDB Atlas)
1. Create a free MongoDB Atlas cluster
2. Add your IP to whitelist
3. Update connection string in environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For any questions or support, please contact:
- Email: info@buildcraft.com
- Phone: +91 96200 50150

## 🌟 Acknowledgments

- Built with modern web technologies
- Inspired by professional construction websites
- Uses open-source libraries and frameworks
- Images from Unsplash for demonstration purposes

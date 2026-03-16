const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection (commented out for demo - using mock data)
/*
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/construction_website', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log('MongoDB connection error:', err));
*/
console.log('Running in demo mode with mock data');

// Mock Data (since MongoDB is not connected)
const mockProjects = [
  {
    id: 1,
    title: 'Modern Villa',
    category: 'Residential',
    price: '0.67 Cr',
    client: 'Mr. Alok Srivastava',
    description: 'A stunning modern villa with contemporary design',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    featured: true
  },
  {
    id: 2,
    title: 'Luxury Apartment',
    category: 'Residential',
    price: '0.70 Cr',
    client: 'Mr. Vikranth Saxena',
    description: 'Elegant luxury apartment with modern amenities',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    featured: true
  }
];

const mockTestimonials = [
  {
    id: 1,
    name: 'Ravikumar Gandhi',
    rating: 5,
    message: 'BuildCraft is good and trustworthy. The team listens to all requirements.',
    project: 'Modern Villa'
  },
  {
    id: 2,
    name: 'Murugesh S',
    rating: 5,
    message: 'Highly recommend for construction needs. Flexible and transparent.',
    project: 'Luxury Apartment'
  }
];

const mockServices = [
  {
    id: 1,
    title: 'Turnkey Construction',
    description: 'Complete end-to-end construction solutions',
    icon: 'FaTools',
    features: ['Complete Project Management', 'Quality Assurance', 'Timely Delivery']
  },
  {
    id: 2,
    title: 'Architectural Design',
    description: 'Innovative and functional designs',
    icon: 'FaDraftingCompass',
    features: ['Custom Designs', '3D Visualization', 'Vastu Compliance']
  }
];

// Routes

// Contact Form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    // Mock save - just log the data
    console.log('Contact form submission:', { name, email, phone, subject, message });
    
    res.status(201).json({ 
      success: true, 
      message: 'Contact form submitted successfully!' 
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error submitting contact form' 
    });
  }
});

// Get all projects
app.get('/api/projects', async (req, res) => {
  try {
    res.json(mockProjects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

// Get featured projects
app.get('/api/projects/featured', async (req, res) => {
  try {
    const featuredProjects = mockProjects.filter(project => project.featured);
    res.json(featuredProjects);
  } catch (error) {
    console.error('Error fetching featured projects:', error);
    res.status(500).json({ message: 'Error fetching featured projects' });
  }
});

// Get project by ID
app.get('/api/projects/:id', async (req, res) => {
  try {
    const project = mockProjects.find(p => p.id === parseInt(req.params.id));
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ message: 'Error fetching project' });
  }
});

// Get all testimonials
app.get('/api/testimonials', async (req, res) => {
  try {
    res.json(mockTestimonials);
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    res.status(500).json({ message: 'Error fetching testimonials' });
  }
});

// Get all services
app.get('/api/services', async (req, res) => {
  try {
    res.json(mockServices);
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({ message: 'Error fetching services' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

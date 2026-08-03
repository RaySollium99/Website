import Home from './views/Home.vue'
import Devices from './views/Devices.vue'
import Gallery from './views/Gallery.vue'
import Blog from './views/Blog.vue'
import BlogPost from './views/BlogPost.vue'
import Contact from './views/Contact.vue'
import Projects from './views/Projects.vue'

export const routes = [
  // Root path
  {
    path: '/',
    component: Home
  },
  
  // English Routes
  {
    path: '/en',
    component: Home
  },
  {
    path: '/en/devices',
    component: Devices
  },
  {
    path: '/en/gallery',
    component: Gallery
  },
  {
    path: '/en/projects',
    component: Projects
  },
  {
    path: '/en/blog',
    component: Blog
  },
  {
    path: '/en/blog/:id',
    component: BlogPost
  },
  {
    path: '/en/contact',
    component: Contact
  },
  
  // Portuguese Routes
  {
    path: '/br',
    component: Home
  },
  {
    path: '/br/devices',
    component: Devices
  },
  {
    path: '/br/gallery',
    component: Gallery
  },
  {
    path: '/br/projects',
    component: Projects
  },
  {
    path: '/br/blog',
    component: Blog
  },
  {
    path: '/br/blog/:id',
    component: BlogPost
  },
  {
    path: '/br/contact',
    component: Contact
  },
]

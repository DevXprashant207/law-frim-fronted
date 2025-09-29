import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Lawyer, Enquiry, BlogPost, Service } from '../types';

interface DataContextType {
  lawyers: Lawyer[];
  enquiries: Enquiry[];
  blogPosts: BlogPost[];
  services: Service[];
  addLawyer: (lawyer: Omit<Lawyer, 'id'>) => void;
  updateLawyer: (id: string, lawyer: Partial<Lawyer>) => void;
  deleteLawyer: (id: string) => void;
  addEnquiry: (enquiry: Omit<Enquiry, 'id' | 'createdAt'>) => void;
  updateEnquiry: (id: string, enquiry: Partial<Enquiry>) => void;
  deleteEnquiry: (id: string) => void;
  addBlogPost: (post: Omit<BlogPost, 'id' | 'publishedAt'>) => void;
  updateBlogPost: (id: string, post: Partial<BlogPost>) => void;
  deleteBlogPost: (id: string) => void;
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  deleteService: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const initialLawyers: Lawyer[] = [
  {
    id: '1',
    name: 'Sarah Sterling',
    title: 'Managing Partner',
    image: 'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
    services: ['Litigation', 'Corporate Law', 'Real Estate'],
    email: 'sarah@sterlinglaw.com',
    phone: '(555) 123-4567',
    bio: 'Sarah has over 20 years of experience in corporate law and litigation.'
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Senior Partner',
    image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
    services: ['Criminal Defense', 'Litigation', 'Family Law'],
    email: 'michael@sterlinglaw.com',
    phone: '(555) 123-4568',
    bio: 'Michael specializes in criminal defense with a 95% success rate.'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    title: 'Partner',
    image: 'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
    services: ['Estate Planning', 'Corporate Law', 'Real Estate'],
    email: 'emily@sterlinglaw.com',
    phone: '(555) 123-4569',
    bio: 'Emily focuses on estate planning and corporate transactions.'
  },
  {
    id: '4',
    name: 'David Thompson',
    title: 'Associate Partner',
    image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
    services: ['Family Law', 'Estate Planning', 'Litigation'],
    email: 'david@sterlinglaw.com',
    phone: '(555) 123-4570',
    bio: 'David handles complex family law cases with compassion and expertise.'
  }
];

const initialEnquiries: Enquiry[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john@example.com',
    phone: '(555) 987-6543',
    subject: 'Corporate Law Consultation',
    message: 'I need help with a business merger.',
    status: 'new',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '(555) 987-6544',
    subject: 'Family Law Matter',
    message: 'I need assistance with a custody case.',
    status: 'in-progress',
    createdAt: new Date('2024-01-14')
  }
];

const initialBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Understanding Corporate Liability in 2024',
    excerpt: 'A comprehensive guide to recent changes in corporate liability laws and their implications for businesses.',
    content: 'Full article content here...',
    image: 'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    category: 'BLOG POST',
    author: 'Sarah Sterling',
    publishedAt: new Date('2024-01-10'),
    status: 'published'
  },
  {
    id: '2',
    title: 'Sterling & Associates Wins Major Settlement',
    excerpt: 'Our firm successfully secured a landmark victory in a complex commercial litigation case.',
    content: 'Full article content here...',
    image: 'https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    category: 'MEDIA COVERAGE',
    author: 'Michael Chen',
    publishedAt: new Date('2024-01-08'),
    status: 'published'
  },
  {
    id: '3',
    title: 'Estate Planning Essentials for Young Professionals',
    excerpt: 'Why starting your estate planning early can protect your family and secure your financial future.',
    content: 'Full article content here...',
    image: 'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    category: 'BLOG POST',
    author: 'Emily Rodriguez',
    publishedAt: new Date('2024-01-05'),
    status: 'published'
  }
];

const initialServices: Service[] = [
  { id: '1', name: 'Corporate Law', description: 'Comprehensive legal solutions for businesses of all sizes.', icon: 'Briefcase' },
  { id: '2', name: 'Family Law', description: 'Compassionate representation for family-related legal matters.', icon: 'Users' },
  { id: '3', name: 'Real Estate', description: 'Expert guidance through property transactions and disputes.', icon: 'Home' },
  { id: '4', name: 'Litigation', description: 'Aggressive advocacy in court proceedings and dispute resolution.', icon: 'Gavel' },
  { id: '5', name: 'Estate Planning', description: 'Strategic planning for asset protection and succession.', icon: 'FileText' },
  { id: '6', name: 'Criminal Defense', description: 'Dedicated defense representation for criminal charges.', icon: 'Building' }
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [lawyers, setLawyers] = useState<Lawyer[]>(initialLawyers);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);
  const [services, setServices] = useState<Service[]>(initialServices);

  const addLawyer = (lawyer: Omit<Lawyer, 'id'>) => {
    const newLawyer = { ...lawyer, id: Date.now().toString() };
    setLawyers(prev => [...prev, newLawyer]);
  };

  const updateLawyer = (id: string, updatedLawyer: Partial<Lawyer>) => {
    setLawyers(prev => prev.map(lawyer => 
      lawyer.id === id ? { ...lawyer, ...updatedLawyer } : lawyer
    ));
  };

  const deleteLawyer = (id: string) => {
    setLawyers(prev => prev.filter(lawyer => lawyer.id !== id));
  };

  const addEnquiry = (enquiry: Omit<Enquiry, 'id' | 'createdAt'>) => {
    const newEnquiry = { 
      ...enquiry, 
      id: Date.now().toString(), 
      createdAt: new Date(),
      status: 'new' as const
    };
    setEnquiries(prev => [...prev, newEnquiry]);
  };

  const updateEnquiry = (id: string, updatedEnquiry: Partial<Enquiry>) => {
    setEnquiries(prev => prev.map(enquiry => 
      enquiry.id === id ? { ...enquiry, ...updatedEnquiry } : enquiry
    ));
  };

  const deleteEnquiry = (id: string) => {
    setEnquiries(prev => prev.filter(enquiry => enquiry.id !== id));
  };

  const addBlogPost = (post: Omit<BlogPost, 'id' | 'publishedAt'>) => {
    const newPost = { 
      ...post, 
      id: Date.now().toString(), 
      publishedAt: new Date()
    };
    setBlogPosts(prev => [...prev, newPost]);
  };

  const updateBlogPost = (id: string, updatedPost: Partial<BlogPost>) => {
    setBlogPosts(prev => prev.map(post => 
      post.id === id ? { ...post, ...updatedPost } : post
    ));
  };

  const deleteBlogPost = (id: string) => {
    setBlogPosts(prev => prev.filter(post => post.id !== id));
  };

  const addService = (service: Omit<Service, 'id'>) => {
    const newService = { ...service, id: Date.now().toString() };
    setServices(prev => [...prev, newService]);
  };

  const updateService = (id: string, updatedService: Partial<Service>) => {
    setServices(prev => prev.map(service => 
      service.id === id ? { ...service, ...updatedService } : service
    ));
  };

  const deleteService = (id: string) => {
    setServices(prev => prev.filter(service => service.id !== id));
  };

  return (
    <DataContext.Provider value={{
      lawyers,
      enquiries,
      blogPosts,
      services,
      addLawyer,
      updateLawyer,
      deleteLawyer,
      addEnquiry,
      updateEnquiry,
      deleteEnquiry,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      addService,
      updateService,
      deleteService
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
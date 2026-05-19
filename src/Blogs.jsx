import React, { useState } from 'react';
import image1 from './images/diabetes.jpg';
import image2 from './images/Health-checkup.jpg';
import image3 from './images/mental-health.jpg';


const BlogSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    department: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const blogPosts = [
    {
      id: 1,
      title: 'Understanding Diabetes: Prevention and Management',
      excerpt: 'Learn about the latest advancements in diabetes care and how our personalized treatment plans can help you manage your condition effectively.',
      image: image1,
      date: '2024-10-15',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'The Benefits of Regular Health Checkups',
      excerpt: 'Discover why annual health screenings are crucial for early detection and maintaining optimal health.',
      image: image2,
      date: '2024-10-10',
      readTime: '4 min read'
    },
    {
      id: 3,
      title: 'Mental Health: Breaking the Stigma',
      excerpt: 'Explore effective strategies for mental wellness and how our comprehensive care can support your journey.',
      image: image3,
      date: '2024-10-05',
      readTime: '6 min read'
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Integrate with your backend API here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
    
    setFormData({
      name: '',
      email: '',
      phone: '',
      preferredDate: '',
      preferredTime: '',
      department: '',
      message: ''
    });
  };

  return (
    <section className="py-20 bg-linear-to-br from-teal-50 via-white to-teal-50"
      style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(14, 116, 144, 0.1), transparent), radial-gradient(circle at 80% 80%, rgba(14, 116, 144, 0.1), transparent)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-6"
            style={{ backgroundImage: 'linear-gradient(90deg, #14b8a6, #0e7490)', backgroundClip: 'text', color: 'transparent' }}>
            Health Insights & Updates
          </h2>
          <p className="text-xl text-teal-700 max-w-2xl mx-auto leading-relaxed"
              style={{ backgroundImage: 'linear-gradient(90deg, #14b8a6, #0e7490)', backgroundClip: 'text', color: 'transparent' }}>
            Stay informed with our latest articles on health, wellness, and medical advancements
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {blogPosts.map((post) => (
            <article 
              key={post.id} 
              className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-[1.02]"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-700 shadow-sm">
                    {post.date}
                  </span>
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-700 shadow-sm">
                    {post.readTime}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-teal-900 mb-4 leading-tight group-hover:text-teal-600 transition-colors duration-300 line-clamp-2"
                    style={{ backgroundImage: 'linear-gradient(90deg, #14b8a6, #0e7490)', backgroundClip: 'text', color: 'transparent' }}>
                  {post.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <a 
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 font-semibold text-teal-600 hover:text-teal-700 transition-colors duration-300 group-hover:translate-x-1"
                    style={{ backgroundImage: 'linear-gradient(90deg, #14b8a6, #0e7490)', backgroundClip: 'text', color: 'transparent' }}>
                  Read More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default BlogSection;
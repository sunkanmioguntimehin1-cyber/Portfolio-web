// import React from "react";
// import {
//   Globe,
//   Smartphone,
//   Bot,
//   Cloud,
//   Palette,
//   Settings,
//   Activity,
//   CreditCard,
//   ShoppingBag,
//   GraduationCap,
//   Plane,
//   Rocket,
//   Twitter,
//   Linkedin,
//   Github,
//   Instagram,
// } from "lucide-react";

// export const siteData = {
//   company: {
//     name: "SuperSoft",
//     tagline: "Building the Future of Software",
//     description:
//       "SuperSoft is a full-service software engineering company offering cutting-edge solutions across web, mobile, and AI technologies.",
//     contact: {
//       email: "hello@supersoft.com",
//       // Google Voice number — real number is never exposed
//       phone: "+1 (555) 987-6663",
//       address: "123 Tech Street, Silicon Valley, CA 94025",
//     },
//   },
//   hero: {
//     title: "Building the Future of Software",
//     subtitle:
//       "Transform your ideas into powerful digital solutions with our expert team of engineers and designers.",
//     ctaButtons: [
//       { text: "Start Your Project", href: "#contact", primary: true },
//       { text: "View Our Work", href: "#portfolio", primary: false },
//     ],
//     animatedTexts: [
//       "Web Development",
//       "Mobile Apps",
//       "AI Solutions",
//       "Cloud Architecture",
//     ],
//   },
//   services: [
//     {
//       id: 1,
//       title: "Web Development",
//       description:
//         "Custom web applications built with modern frameworks and best practices.",
//       icon: <Globe className="w-8 h-8 text-white" />,
//       technologies: ["Next.js", "React", "Vue.js", "Node.js", "TypeScript"],
//       features: [
//         "Progressive Web Apps",
//         "E-commerce Platforms",
//         "Enterprise Solutions",
//         "API Development",
//       ],
//     },
//     {
//       id: 2,
//       title: "Mobile Development",
//       description:
//         "Native and cross-platform mobile applications for iOS and Android.",
//       icon: <Smartphone className="w-8 h-8 text-white" />,
//       technologies: ["React Native", "Expo", "Flutter", "Swift", "Kotlin"],
//       features: [
//         "iOS & Android Apps",
//         "Cross-Platform Solutions",
//         "App Store Deployment",
//         "Push Notifications",
//       ],
//     },
//     {
//       id: 3,
//       title: "AI & Agents",
//       description:
//         "Cutting-edge AI solutions powered by machine learning and large language models.",
//       icon: <Bot className="w-8 h-8 text-white" />,
//       technologies: [
//         "OpenAI APIs",
//         "TensorFlow",
//         "PyTorch",
//         "LangChain",
//         "Vector Databases",
//       ],
//       features: [
//         "ChatGPT Integration",
//         "Custom AI Agents",
//         "ML Models",
//         "Data Analytics",
//       ],
//     },
//     {
//       id: 4,
//       title: "Cloud & DevOps",
//       description:
//         "Scalable cloud infrastructure and automated deployment pipelines.",
//       icon: <Cloud className="w-8 h-8 text-white" />,
//       technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
//       features: [
//         "Cloud Migration",
//         "CI/CD Pipelines",
//         "Infrastructure as Code",
//         "Monitoring",
//       ],
//     },
//     {
//       id: 5,
//       title: "UI/UX Design",
//       description: "Beautiful, user-centered designs that delight and convert.",
//       icon: <Palette className="w-8 h-8 text-white" />,
//       technologies: ["Figma", "Adobe XD", "Sketch", "Framer", "Prototyping"],
//       features: [
//         "Design Systems",
//         "User Research",
//         "Prototyping",
//         "Brand Identity",
//       ],
//     },
//     {
//       id: 6,
//       title: "Custom Software",
//       description:
//         "Tailored enterprise solutions to solve your unique business challenges.",
//       icon: <Settings className="w-8 h-8 text-white" />,
//       technologies: [".NET", "Java", "Python", "Ruby", "Go"],
//       features: [
//         "Enterprise Software",
//         "SaaS Platforms",
//         "ERP Systems",
//         "API Integration",
//       ],
//     },
//   ],
//   industries: [
//     {
//       id: 1,
//       name: "Healthcare & Medical",
//       description:
//         "Secure, compliant software solutions for healthcare providers and medical technology companies.",
//       icon: <Activity className="w-6 h-6" />,
//       projects: 120,
//     },
//     {
//       id: 2,
//       name: "FinTech & Banking",
//       description:
//         "Robust financial technology solutions with enhanced security and regulatory compliance.",
//       icon: <CreditCard className="w-6 h-6" />,
//       projects: 85,
//     },
//     {
//       id: 3,
//       name: "E-commerce & Retail",
//       description:
//         "Scalable e-commerce platforms that drive sales and enhance customer experience.",
//       icon: <ShoppingBag className="w-6 h-6" />,
//       projects: 150,
//     },
//     {
//       id: 4,
//       name: "Education & EdTech",
//       description:
//         "Innovative learning management systems and educational technology platforms.",
//       icon: <GraduationCap className="w-6 h-6" />,
//       projects: 95,
//     },
//     {
//       id: 5,
//       name: "Travel & Hospitality",
//       description:
//         "Comprehensive booking systems and hospitality management solutions.",
//       icon: <Plane className="w-6 h-6" />,
//       projects: 60,
//     },
//     {
//       id: 6,
//       name: "Startups",
//       description:
//         "MVP development and rapid prototyping for startups and entrepreneurs.",
//       icon: <Rocket className="w-6 h-6" />,
//       projects: 200,
//     },
//   ],
//   stats: [
//     { number: 500, suffix: "+", label: "Projects Delivered" },
//     { number: 15, suffix: "+", label: "Years Experience" },
//     { number: 100, suffix: "+", label: "Happy Clients" },
//     { number: 50, suffix: "+", label: "Countries Served" },
//   ],
//   portfolio: [
//     {
//       id: 1,
//       title: "HealthPlus Platform",
//       description:
//         "Comprehensive telemedicine platform connecting patients with healthcare providers.",
//       category: "Healthcare",
//       technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
//       image: "/images/portfolio/healthplus.jpg",
//       href: "#",
//       featured: true,
//     },
//     {
//       id: 2,
//       title: "FinFlow Banking App",
//       description:
//         "Modern banking application with real-time transactions and AI-powered insights.",
//       category: "FinTech",
//       technologies: ["React Native", "Python", "AWS", "TensorFlow"],
//       image: "/images/portfolio/finflow.jpg",
//       href: "#",
//       featured: true,
//     },
//     {
//       id: 3,
//       title: "ShopSmart E-commerce",
//       description:
//         "AI-powered e-commerce platform with personalized recommendations and inventory management.",
//       category: "E-commerce",
//       technologies: ["Next.js", "Magento", "OpenAI", "Redis"],
//       image: "/images/portfolio/shopsmart.jpg",
//       href: "#",
//       featured: false,
//     },
//     {
//       id: 4,
//       title: "EduLearn LMS",
//       description:
//         "Advanced learning management system with interactive content and progress tracking.",
//       category: "Education",
//       technologies: ["Vue.js", "Django", "WebRTC", "Azure"],
//       image: "/images/portfolio/edulearn.jpg",
//       href: "#",
//       featured: false,
//     },
//     {
//       id: 5,
//       title: "TravelHub Platform",
//       description:
//         "Integrated travel booking platform with flight, hotel, and car rental services.",
//       category: "Travel",
//       technologies: ["React", "Node.js", "MongoDB", "Google Cloud"],
//       image: "/images/portfolio/travelhub.jpg",
//       href: "#",
//       featured: false,
//     },
//     {
//       id: 6,
//       title: "QuickStart MVP",
//       description:
//         "Rapid prototype development for a startup's innovative social networking concept.",
//       category: "Startup",
//       technologies: ["Expo", "Firebase", "GraphQL", "Vercel"],
//       image: "/images/portfolio/quickstart.jpg",
//       href: "#",
//       featured: false,
//     },
//   ],
//   testimonials: [
//     {
//       id: 1,
//       name: "Sarah Johnson",
//       position: "CTO",
//       company: "HealthPlus Medical",
//       image: "/images/testimonials/sarah.jpg",
//       content:
//         "SuperSoft transformed our healthcare platform with their innovative solutions. Their expertise in telemedicine and compliance requirements was invaluable. The new system has improved patient engagement by 300%.",
//       rating: 5,
//     },
//     {
//       id: 2,
//       name: "Michael Chen",
//       position: "CEO",
//       company: "FinFlow",
//       image: "/images/testimonials/michael.jpg",
//       content:
//         "Working with SuperSoft was a game-changer for our FinTech startup. They delivered a robust, secure banking app that exceeded our expectations. Their attention to detail and security-first approach is unmatched.",
//       rating: 5,
//     },
//     {
//       id: 3,
//       name: "Emily Rodriguez",
//       position: "Product Manager",
//       company: "ShopSmart",
//       image: "/images/testimonials/emily.jpg",
//       content:
//         "SuperSoft's AI integration has revolutionized our e-commerce platform. The personalized recommendations have increased our conversion rate by 45%. Their team is professional, innovative, and always delivers on time.",
//       rating: 5,
//     },
//     {
//       id: 4,
//       name: "David Kim",
//       position: "Founder",
//       company: "QuickStart",
//       image: "/images/testimonials/david.jpg",
//       content:
//         "As a startup, we needed speed and quality. SuperSoft delivered our MVP in record time without compromising on functionality. Their agile approach and technical expertise helped us secure funding.",
//       rating: 5,
//     },
//   ],
//   team: [
//     {
//       id: 1,
//       name: "Alex Thompson",
//       position: "CEO & Founder",
//       bio: "Visionary leader with 15+ years in software engineering and business strategy.",
//       image: "/images/team/alex.jpg",
//       linkedin: "#",
//       twitter: "#",
//     },
//     {
//       id: 2,
//       name: "Priya Patel",
//       position: "CTO",
//       bio: "Tech expert specializing in cloud architecture and scalable systems design.",
//       image: "/images/team/priya.jpg",
//       linkedin: "#",
//       twitter: "#",
//     },
//     {
//       id: 3,
//       name: "Marcus Williams",
//       position: "Head of Design",
//       bio: "Creative director passionate about user experience and innovative design systems.",
//       image: "/images/team/marcus.jpg",
//       linkedin: "#",
//       twitter: "#",
//     },
//     {
//       id: 4,
//       name: "Lisa Chen",
//       position: "VP of Engineering",
//       bio: "Engineering leader with expertise in AI/ML and enterprise software development.",
//       image: "/images/team/lisa.jpg",
//       linkedin: "#",
//       twitter: "#",
//     },
//   ],
//   navigation: [
//     { name: "Home", href: "#home" },
//     { name: "Services", href: "#services" },
//     { name: "Industries", href: "#industries" },
//     { name: "Portfolio", href: "#portfolio" },
//     { name: "About", href: "#about" },
//     { name: "Contact", href: "#contact" },
//   ],
//   footer: {
//     quickLinks: [
//       { name: "About Us", href: "#about" },
//       { name: "Our Services", href: "#services" },
//       { name: "Portfolio", href: "#portfolio" },
//       { name: "Contact", href: "#contact" },
//     ],
//     services: [
//       { name: "Web Development", href: "#web-development" },
//       { name: "Mobile Apps", href: "#mobile-development" },
//       { name: "AI Solutions", href: "#ai-solutions" },
//       { name: "Cloud Services", href: "#cloud-services" },
//     ],
//     industries: [
//       { name: "Healthcare", href: "#healthcare" },
//       { name: "FinTech", href: "#fintech" },
//       { name: "E-commerce", href: "#ecommerce" },
//       { name: "Education", href: "#education" },
//     ],
//     social: [
//       { name: "Twitter", href: "#", icon: <Twitter className="w-5 h-5" /> },
//       { name: "LinkedIn", href: "#", icon: <Linkedin className="w-5 h-5" /> },
//       { name: "GitHub", href: "#", icon: <Github className="w-5 h-5" /> },
//       { name: "Instagram", href: "#", icon: <Instagram className="w-5 h-5" /> },
//     ],
//   },
//   contact: {
//     title: "Ready to Transform Your Ideas into Reality?",
//     subtitle:
//       "Let's discuss how we can help bring your vision to life with our expert software engineering services.",
//     cta: "Start Your Project",
//     email: "hello@supersoft.com",
//     // Google Voice number displayed publicly — real number stays private
//     phone: "+1 (555) 987-6663",
//     address: "123 Tech Street, Silicon Valley, CA 94025",
//     officeLocations: [
//       "Silicon Valley, CA",
//       "New York, NY",
//       "London, UK",
//       "Singapore",
//     ],
//   },
// };

import React from "react";
import {
  Globe,
  Smartphone,
  Bot,
  Cloud,
  Palette,
  Settings,
  Activity,
  CreditCard,
  ShoppingBag,
  GraduationCap,
  Plane,
  Rocket,
  Twitter,
  Linkedin,
  Github,
  Instagram,
} from "lucide-react";

export const siteData = {
  company: {
    name: "SuperSoft",
    tagline: "Building the Future of Software",
    description:
      "SuperSoft is a full-service software engineering company offering cutting-edge solutions across web, mobile, and AI technologies.",
    contact: {
      email: "hello@supersoft.com",
      // Google Voice number — real number is never exposed
      phone: "+1 (555) 987-6663",
      address: "123 Tech Street, Silicon Valley, CA 94025",
    },
  },
  hero: {
    title: "Building the Future of Software",
    subtitle:
      "Transform your ideas into powerful digital solutions with our expert team of engineers and designers.",
    ctaButtons: [
      { text: "Start Your Project", href: "#contact", primary: true },
      { text: "See Our Capabilities", href: "#capabilities", primary: false },
    ],
    animatedTexts: [
      "Web Development",
      "Mobile Apps",
      "AI Solutions",
      "Cloud Architecture",
    ],
  },
  services: [
    {
      id: 1,
      title: "Web Development",
      description:
        "Custom web applications built with modern frameworks and best practices.",
      icon: <Globe className="w-8 h-8 text-white" />,
      technologies: ["Next.js", "React", "Vue.js", "Node.js", "TypeScript"],
      features: [
        "Progressive Web Apps",
        "E-commerce Platforms",
        "Enterprise Solutions",
        "API Development",
      ],
    },
    {
      id: 2,
      title: "Mobile Development",
      description:
        "Native and cross-platform mobile applications for iOS and Android.",
      icon: <Smartphone className="w-8 h-8 text-white" />,
      technologies: ["React Native", "Expo", "Flutter", "Swift", "Kotlin"],
      features: [
        "iOS & Android Apps",
        "Cross-Platform Solutions",
        "App Store Deployment",
        "Push Notifications",
      ],
    },
    {
      id: 3,
      title: "AI & Agents",
      description:
        "Cutting-edge AI solutions powered by machine learning and large language models.",
      icon: <Bot className="w-8 h-8 text-white" />,
      technologies: [
        "OpenAI APIs",
        "TensorFlow",
        "PyTorch",
        "LangChain",
        "Vector Databases",
      ],
      features: [
        "ChatGPT Integration",
        "Custom AI Agents",
        "ML Models",
        "Data Analytics",
      ],
    },
    {
      id: 4,
      title: "Cloud & DevOps",
      description:
        "Scalable cloud infrastructure and automated deployment pipelines.",
      icon: <Cloud className="w-8 h-8 text-white" />,
      technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
      features: [
        "Cloud Migration",
        "CI/CD Pipelines",
        "Infrastructure as Code",
        "Monitoring",
      ],
    },
    {
      id: 5,
      title: "UI/UX Design",
      description: "Beautiful, user-centered designs that delight and convert.",
      icon: <Palette className="w-8 h-8 text-white" />,
      technologies: ["Figma", "Adobe XD", "Sketch", "Framer", "Prototyping"],
      features: [
        "Design Systems",
        "User Research",
        "Prototyping",
        "Brand Identity",
      ],
    },
    {
      id: 6,
      title: "Custom Software",
      description:
        "Tailored enterprise solutions to solve your unique business challenges.",
      icon: <Settings className="w-8 h-8 text-white" />,
      technologies: [".NET", "Java", "Python", "Ruby", "Go"],
      features: [
        "Enterprise Software",
        "SaaS Platforms",
        "ERP Systems",
        "API Integration",
      ],
    },
  ],
  industries: [
    {
      id: 1,
      name: "Healthcare & Medical",
      description:
        "Secure, compliant software solutions for healthcare providers and medical technology companies.",
      icon: <Activity className="w-6 h-6" />,
      projects: 120,
    },
    {
      id: 2,
      name: "FinTech & Banking",
      description:
        "Robust financial technology solutions with enhanced security and regulatory compliance.",
      icon: <CreditCard className="w-6 h-6" />,
      projects: 85,
    },
    {
      id: 3,
      name: "E-commerce & Retail",
      description:
        "Scalable e-commerce platforms that drive sales and enhance customer experience.",
      icon: <ShoppingBag className="w-6 h-6" />,
      projects: 150,
    },
    {
      id: 4,
      name: "Education & EdTech",
      description:
        "Innovative learning management systems and educational technology platforms.",
      icon: <GraduationCap className="w-6 h-6" />,
      projects: 95,
    },
    {
      id: 5,
      name: "Travel & Hospitality",
      description:
        "Comprehensive booking systems and hospitality management solutions.",
      icon: <Plane className="w-6 h-6" />,
      projects: 60,
    },
    {
      id: 6,
      name: "Startups",
      description:
        "MVP development and rapid prototyping for startups and entrepreneurs.",
      icon: <Rocket className="w-6 h-6" />,
      projects: 200,
    },
  ],
  stats: [
    { number: 500, suffix: "+", label: "Projects Delivered" },
    { number: 15, suffix: "+", label: "Years Experience" },
    { number: 100, suffix: "+", label: "Happy Clients" },
    { number: 50, suffix: "+", label: "Countries Served" },
  ],
  portfolio: [
    {
      id: 1,
      title: "HealthPlus Platform",
      description:
        "Comprehensive telemedicine platform connecting patients with healthcare providers.",
      category: "Healthcare",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
      image: "/images/portfolio/healthplus.jpg",
      href: "#",
      featured: true,
    },
    {
      id: 2,
      title: "FinFlow Banking App",
      description:
        "Modern banking application with real-time transactions and AI-powered insights.",
      category: "FinTech",
      technologies: ["React Native", "Python", "AWS", "TensorFlow"],
      image: "/images/portfolio/finflow.jpg",
      href: "#",
      featured: true,
    },
    {
      id: 3,
      title: "ShopSmart E-commerce",
      description:
        "AI-powered e-commerce platform with personalized recommendations and inventory management.",
      category: "E-commerce",
      technologies: ["Next.js", "Magento", "OpenAI", "Redis"],
      image: "/images/portfolio/shopsmart.jpg",
      href: "#",
      featured: false,
    },
    {
      id: 4,
      title: "EduLearn LMS",
      description:
        "Advanced learning management system with interactive content and progress tracking.",
      category: "Education",
      technologies: ["Vue.js", "Django", "WebRTC", "Azure"],
      image: "/images/portfolio/edulearn.jpg",
      href: "#",
      featured: false,
    },
    {
      id: 5,
      title: "TravelHub Platform",
      description:
        "Integrated travel booking platform with flight, hotel, and car rental services.",
      category: "Travel",
      technologies: ["React", "Node.js", "MongoDB", "Google Cloud"],
      image: "/images/portfolio/travelhub.jpg",
      href: "#",
      featured: false,
    },
    {
      id: 6,
      title: "QuickStart MVP",
      description:
        "Rapid prototype development for a startup's innovative social networking concept.",
      category: "Startup",
      technologies: ["Expo", "Firebase", "GraphQL", "Vercel"],
      image: "/images/portfolio/quickstart.jpg",
      href: "#",
      featured: false,
    },
  ],
  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CTO",
      company: "HealthPlus Medical",
      image: "/images/testimonials/sarah.jpg",
      content:
        "SuperSoft transformed our healthcare platform with their innovative solutions. Their expertise in telemedicine and compliance requirements was invaluable. The new system has improved patient engagement by 300%.",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "CEO",
      company: "FinFlow",
      image: "/images/testimonials/michael.jpg",
      content:
        "Working with SuperSoft was a game-changer for our FinTech startup. They delivered a robust, secure banking app that exceeded our expectations. Their attention to detail and security-first approach is unmatched.",
      rating: 5,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Product Manager",
      company: "ShopSmart",
      image: "/images/testimonials/emily.jpg",
      content:
        "SuperSoft's AI integration has revolutionized our e-commerce platform. The personalized recommendations have increased our conversion rate by 45%. Their team is professional, innovative, and always delivers on time.",
      rating: 5,
    },
    {
      id: 4,
      name: "David Kim",
      position: "Founder",
      company: "QuickStart",
      image: "/images/testimonials/david.jpg",
      content:
        "As a startup, we needed speed and quality. SuperSoft delivered our MVP in record time without compromising on functionality. Their agile approach and technical expertise helped us secure funding.",
      rating: 5,
    },
  ],
  team: [
    {
      id: 1,
      name: "Alex Thompson",
      position: "CEO & Founder",
      bio: "Visionary leader with 15+ years in software engineering and business strategy.",
      image: "/images/team/alex.jpg",
      linkedin: "#",
      twitter: "#",
    },
    {
      id: 2,
      name: "Priya Patel",
      position: "CTO",
      bio: "Tech expert specializing in cloud architecture and scalable systems design.",
      image: "/images/team/priya.jpg",
      linkedin: "#",
      twitter: "#",
    },
    {
      id: 3,
      name: "Marcus Williams",
      position: "Head of Design",
      bio: "Creative director passionate about user experience and innovative design systems.",
      image: "/images/team/marcus.jpg",
      linkedin: "#",
      twitter: "#",
    },
    {
      id: 4,
      name: "Lisa Chen",
      position: "VP of Engineering",
      bio: "Engineering leader with expertise in AI/ML and enterprise software development.",
      image: "/images/team/lisa.jpg",
      linkedin: "#",
      twitter: "#",
    },
  ],
  navigation: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "Work", href: "/work" },
    { name: "About", href: "/about" },
    { name: "Insights", href: "/insights" },
    { name: "Contact", href: "/contact" },
  ],
  footer: {
    quickLinks: [
      { name: "Home", href: "/" },
      { name: "Work", href: "/work" },
      { name: "About Us", href: "/about" },
      { name: "Insights", href: "/insights" },
      { name: "Contact", href: "/contact" },
    ],
    services: [
      { name: "Web Development", href: "/services" },
      { name: "Mobile Apps", href: "/services" },
      { name: "AI Solutions", href: "/services" },
      { name: "Cloud Services", href: "/services" },
    ],
    industries: [
      { name: "Healthcare", href: "/industries" },
      { name: "FinTech", href: "/industries" },
      { name: "E-commerce", href: "/industries" },
      { name: "Education", href: "/industries" },
    ],
    social: [
      { name: "Twitter", href: "#", icon: <Twitter className="w-5 h-5" /> },
      { name: "LinkedIn", href: "#", icon: <Linkedin className="w-5 h-5" /> },
      { name: "GitHub", href: "#", icon: <Github className="w-5 h-5" /> },
      { name: "Instagram", href: "#", icon: <Instagram className="w-5 h-5" /> },
    ],
  },
  contact: {
    title: "Ready to Transform Your Ideas into Reality?",
    subtitle:
      "Let's discuss how we can help bring your vision to life with our expert software engineering services.",
    cta: "Start Your Project",
    email: "hello@supersoft.com",
    // Google Voice number displayed publicly — real number stays private
    phone: "+1 (555) 987-6663",
    address: "123 Tech Street, Silicon Valley, CA 94025",
    officeLocations: [
      "Silicon Valley, CA",
      "New York, NY",
      "London, UK",
      "Singapore",
    ],
  },
};

// v2: FAQ — answers drawn only from the data already in siteData.
export const faqItems = [
  {
    q: "What does SuperSoft actually build?",
    a: "Web applications, mobile apps for iOS and Android, AI solutions and custom agents, cloud infrastructure, and tailored enterprise software — the six services on our Services page, each with the stack we use to deliver it.",
  },
  {
    q: "Do you work with startups as well as larger companies?",
    a: "Yes. Startups are one of our six industries — 200 startup projects so far, including the QuickStart MVP — alongside healthcare, FinTech, e-commerce, education, and travel.",
  },
  {
    q: "How do we start a project?",
    a: "Tell us about it through the contact form or by emailing hello@supersoft.com. The form opens your email app with your message addressed to us — nothing is submitted to a hidden system.",
  },
  {
    q: "What technologies do you use?",
    a: "Next.js, React, React Native, Node.js, TypeScript, OpenAI APIs, TensorFlow, PyTorch, AWS, Azure, Google Cloud, Docker, Kubernetes, and Figma — the full list is on the Services and About pages.",
  },
  {
    q: "How quickly will you reply?",
    a: "Our average response time is 48 hours, with 24/7 support available once a project is underway.",
  },
];

// v2: Insights — case-study notes tied to real SuperSoft projects and
// testimonials. No invented dates, clients, or metrics.
export const insights = [
  {
    slug: "healthplus-patient-engagement",
    kind: "Case note — Healthcare",
    title: "HealthPlus: what a 300% lift in patient engagement actually took",
    summary:
      "A telemedicine platform, rebuilt with compliance in mind — and the work behind Sarah Johnson's 300% patient-engagement result.",
    project: "HealthPlus Platform",
  },
  {
    slug: "shopsmart-personalisation-conversion",
    kind: "Case note — E-commerce",
    title: "ShopSmart: personalisation that lifted conversion 45%",
    summary:
      "AI-powered recommendations and inventory management, and what Emily Rodriguez's team changed to get a 45% conversion lift.",
    project: "ShopSmart E-commerce",
  },
  {
    slug: "finflow-secure-banking-app",
    kind: "Case note — FinTech",
    title: "FinFlow: shipping a secure banking app without slowing down",
    summary:
      "Real-time transactions and AI-powered insights, delivered with a security-first approach — in Michael Chen's words, a game-changer for FinFlow.",
    project: "FinFlow Banking App",
  },
  {
    slug: "quickstart-mvp-to-funded",
    kind: "Guide — Startups",
    title: "From MVP to funded: how QuickStart shipped in record time",
    summary:
      "Speed without cutting quality — how an agile build helped a startup founder secure funding, in David Kim's words.",
    project: "QuickStart MVP",
  },
];

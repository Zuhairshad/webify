import { Code, Palette, Rocket, type LucideIcon, Bot, Blocks, Database } from "lucide-react";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const SERVICES: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Web Development",
    description: "Crafting beautiful, high-performance websites and web applications tailored to your business needs. We use modern frameworks like Next.js to deliver seamless user experiences.",
    icon: Code,
  },
  {
    title: "UI/UX Design",
    description: "Designing intuitive and engaging user interfaces that captivate your audience. Our design process is user-centric, ensuring a product that is both beautiful and easy to use.",
    icon: Palette,
  },
  {
    title: "Digital Strategy",
    description: "Developing comprehensive digital strategies to launch and grow your product. We help you navigate the market, identify opportunities, and achieve your business goals.",
    icon: Rocket,
  },
    {
    title: "AI Integration",
    description: "Leveraging the power of artificial intelligence to build smarter, more efficient applications. From chatbots to data analysis, we can integrate AI to give you a competitive edge.",
    icon: Bot,
  },
  {
    title: "Blockchain Solutions",
    description: "Exploring the future of decentralized technology with custom blockchain development. We build secure and scalable dApps, smart contracts, and NFT marketplaces.",
    icon: Blocks,
  },
  {
    title: "Cloud & DevOps",
    description: "Ensuring your application is scalable, reliable, and secure with our cloud and DevOps expertise. We manage infrastructure so you can focus on your business.",
    icon: Database,
  },
];

export const PROJECTS = [
  {
    id: "project-cyberscape",
    title: "CyberScape",
    description: "A next-generation analytics dashboard for a leading cybersecurity firm, featuring real-time data visualization and threat intelligence.",
    imageUrl: "https://placehold.co/800x600.png",
    imageHint: "futuristic dashboard",
    details: "CyberScape was built from the ground up to provide security analysts with a powerful tool to monitor and respond to threats. We used D3.js for complex data visualizations and a microservice architecture to handle high-velocity data streams. The UI was designed to be dense with information yet easy to navigate under pressure.",
    techStack: ["Next.js", "TypeScript", "D3.js", "Python", "AWS"],
  },
  {
    id: "project-nova",
    title: "Project Nova",
    description: "An e-commerce platform for a luxury fashion brand, focusing on immersive 3D product previews and a seamless checkout experience.",
    imageUrl: "https://placehold.co/800x600.png",
    imageHint: "luxury fashion",
    details: "Project Nova redefines online shopping by allowing customers to interact with products in 3D. We used Three.js for the product viewer and integrated it with Shopify for a robust backend. The result is a highly engaging shopping experience that increased conversion rates by 40%.",
    techStack: ["Shopify", "Three.js", "React", "GraphQL"],
  },
    {
    id: "project-zenith",
    title: "Zenith",
    description: "A mobile wellness app that combines AI-powered personalized plans with a calming, minimalist interface to promote mental well-being.",
    imageUrl: "https://placehold.co/800x600.png",
    imageHint: "wellness app",
    details: "Zenith is designed to be a sanctuary in your pocket. The AI coach adapts to the user's mood and progress, offering guided meditations, journaling prompts, and mindfulness exercises. The app was built using React Native for cross-platform compatibility.",
    techStack: ["React Native", "TensorFlow.js", "Firebase", "Node.js"],
  },
  {
    id: "project-aether",
    title: "Aether",
    description: "A decentralized social media platform that gives users control over their data and content, built on the Ethereum blockchain.",
    imageUrl: "https://placehold.co/800x600.png",
    imageHint: "decentralized social",
    details: "Aether is our vision for a more equitable social network. Users own their data, and content moderation is community-driven. We developed custom smart contracts for content ownership and a decentralized identity system using IPFS and Ethereum.",
    techStack: ["Solidity", "IPFS", "Next.js", "Ethers.js"],
  },
];

export const TESTIMONIALS = [
  { name: "Sarah Johnson", company: "Nova Enterprises", quote: "EtherealTech transformed our vision into a stunning reality. Their attention to detail and commitment to quality is unparalleled.", avatar: "https://placehold.co/100x100.png", hint: "woman portrait" },
  { name: "Michael Chen", company: "CyberScape Inc.", quote: "The team's technical expertise and creative problem-solving were instrumental in launching our new platform ahead of schedule.", avatar: "https://placehold.co/100x100.png", hint: "man portrait" },
  { name: "Jessica Williams", company: "QuantumLeap", quote: "Working with EtherealTech was a dream. They are not just coders, they are true partners in innovation. Their process is transparent and their execution is flawless.", avatar: "https://placehold.co/100x100.png", hint: "woman portrait" },
];

export const BLOG_POSTS = [
  {
    slug: "the-rise-of-3d-on-the-web",
    title: "The Rise of 3D on the Web",
    author: "Jane Doe",
    date: "2024-07-15",
    category: "Technology",
    excerpt: "Web technologies are evolving, and 3D is no longer just for games. Discover how libraries like Three.js are transforming user experiences across the web.",
    imageUrl: "https://placehold.co/1200x600.png",
    imageHint: "abstract 3d render",
    content: "<p>The web is no longer a flat, two-dimensional space. Thanks to advancements in browser capabilities and libraries like Three.js, developers can now create rich, interactive 3D experiences that run smoothly on any device. This is a game-changer for e-commerce, data visualization, and digital art.</p><p>At EtherealTech, we've been at the forefront of this movement, integrating 3D into our projects to create more engaging and intuitive interfaces. In this post, we'll explore some of the exciting possibilities that 3D on the web unlocks.</p>",
  },
  {
    slug: "designing-for-the-future",
    title: "Designing for the Future: UI/UX Trends to Watch",
    author: "John Smith",
    date: "2024-06-28",
    category: "Design",
    excerpt: "From AI-driven personalization to neomorphism, we break down the UI/UX design trends that are shaping the future of digital products.",
    imageUrl: "https://placehold.co/1200x600.png",
    imageHint: "futuristic ui",
    content: "<p>A great product is more than just code; it's about the experience. As designers, we must stay ahead of the curve, anticipating how users will interact with technology tomorrow. This article delves into emerging trends like augmented reality interfaces, voice UI, and the return of hyper-realistic design elements.</p>",
  },
    {
    slug: "why-we-love-nextjs",
    title: "Why We Bet on Next.js for Modern Web Applications",
    author: "Alex Johnson",
    date: "2024-05-10",
    category: "Development",
    excerpt: "Next.js has become our go-to framework for building fast, scalable, and SEO-friendly web applications. Here's why we think it's the future of web development.",
    imageUrl: "https://placehold.co/1200x600.png",
    imageHint: "code on screen",
    content: "<p>Server-side rendering, static site generation, incredible performance optimizations, and a world-class developer experience. Next.js offers a powerful set of features out of the box that allows our team to build better products, faster. We'll share our favorite features and how we leverage them to deliver value to our clients.</p>",
  },
];

export const BLOG_CATEGORIES = ["All", "Technology", "Design", "Development"];

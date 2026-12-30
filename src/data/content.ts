// All site content. Edit here; components only render it.
// Empty strings are hidden in the UI: fill them when you have verified links.
export const profile = {
  name: "Sumsul Arifin",
  identity: "Business Development | Marketing & Sales | Supply Chain Operations | Digital Transformation | Software Engineering",
  headline: "Bridging Business Strategy, Marketing & Technology.",
  subheadline: "Driving business growth through strategic marketing, sales excellence, operational efficiency, and innovative technology solutions.",
  description: "A multidisciplinary professional with experience across sales, distribution, business operations, and software development.",
  vision: "A Business & Technology Professional Who Understands Markets, Builds Relationships, Drives Growth, Optimizes Operations, and Creates Technology Solutions.",
  email: "s.arifinoriginal@gmail.com",
  phone: "+8801675466209",
  url: "https://sumsularifin.vercel.app",
  github: "https://github.com/SumsulArifin",
  linkedin: "https://www.linkedin.com/in/sumsularifin/",
};

export const nav = ["home", "about", "expertise", "experience", "projects", "skills", "contact"];

export const tags = ["Marketing", "Sales", "Business Development", "Supply Chain", "Distribution", "Software"];

export const about = [
  { title: "Background", text: "I studied Marketing at Southeast University and built my career in commercial work: vendors, dealers, retail markets and the operations behind them." },
  { title: "Business experience", text: "Vendor management at Daraz (Alibaba Group), team supervision at Bproperty.com, and sales and distribution management at Walton Hi-Tech Industries." },
  { title: "Technology transition", text: "I moved into software through the ISDB-BISEW IT Scholarship Program in Java, then backend development at GenWeb2 and application development at Data Affiniti." },
  { title: "Leadership & operations", text: "I have supervised teams, coordinated logistics, followed sales targets and reported on performance." },
  { title: "Philosophy", text: "Technology is most useful when it solves a real commercial problem. Understanding the market comes first; the tool follows." },
];

export const expertise = [
  { icon: "megaphone", title: "Marketing & Sales", text: "Plan, sell and keep customers across B2B and B2C.", skills: ["Strategic Marketing", "Sales Management", "B2B Sales", "B2C Sales", "Customer Relationship Management (CRM)", "Lead Generation and Conversion", "Market Research and Competitor Analysis", "Sales Planning and Target Achievement", "Customer Acquisition and Retention", "Real Estate Marketing and Sales"] },
  { icon: "trending", title: "Business Development", text: "Find opportunity and turn relationships into growth.", skills: ["Business Growth Strategy", "Strategic Partnerships", "Client Relationship Management", "Business Expansion", "Negotiation and Communication", "Market Opportunity Analysis", "Revenue Growth", "Commercial Strategy", "Business Process Improvement"] },
  { icon: "target", title: "Digital Marketing", text: "Reach the right audience and measure what works.", skills: ["Digital Marketing Strategy", "Search Engine Optimization (SEO)", "Social Media Marketing", "Google Ads and Paid Campaigns", "Content Marketing", "Performance Marketing", "Email Marketing", "Marketing Analytics", "Conversion Rate Optimization", "Brand Development"] },
  { icon: "package", title: "Supply Chain & Commercial Operations", text: "Move goods and paperwork from quotation to delivery.", skills: ["Supply Chain Operations", "Procurement and Purchasing", "Import & Export Operations", "Quotation Analysis", "Purchase Order Processing", "Inventory Management", "Logistics Coordination", "Commercial Documentation", "Distribution Planning", "Vendor and Supplier Management"] },
  { icon: "network", title: "Distribution Channel Management", text: "Build dealer networks and widen market coverage.", skills: ["Dealer and Distributor Management", "Distribution Network Development", "Retail Market Development", "Channel Partner Management", "Territory Management", "Trade Marketing", "Product Distribution", "Sales Forecasting", "Market Coverage and Expansion", "Channel Performance Monitoring"] },
  { icon: "gauge", title: "Business Operations & Management", text: "Lead teams and keep processes measurable.", skills: ["Team Leadership", "Operations Management", "Performance Monitoring", "Process Optimization", "Business Reporting", "Data-Driven Decision Making", "Project Coordination", "Operational Planning"] },
  { icon: "code", title: "Information Technology & Software Engineering", text: "Design and ship full-stack and mobile applications.", skills: ["Java", "Spring Boot", "JavaScript / TypeScript", "React.js", "Next.js", "React Native", "Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL", "REST API Development", "Redux Toolkit", "Tailwind CSS", "Docker", "Git & GitHub", "ERPNext / Frappe", "Full-Stack Application Development"] },
];

export const experience = [
  { company: "Data Affiniti", role: "Software Engineer", period: "Nov 2025 – Present", duties: [
    "ERP customization and business automation (ERPNext/Frappe).",
    "Mobile app development with React Native.",
  ], skills: ["ERPNext / Frappe", "React Native", "Business automation"] },
  { company: "GenWeb2", role: "Junior Software Engineer", period: "Feb 2024 – Oct 2025", duties: [
    "Backend systems with Java (Spring Boot) and MySQL; mobile app features with Flutter.",
    "Data analysis with SQL and Python.",
  ], skills: ["Java", "Spring Boot", "MySQL", "Flutter", "Python"] },
  { company: "Walton Hi-Tech Industries Ltd.", role: "Assistant Principal Officer (Area Sales Manager)", period: "2019 – 2021", duties: [
    "Managed sales and distribution through distributors and dealers across four districts (Jamalpur, Sherpur, Tangail, Sirajganj), with regular visits to retail electronics markets to keep the business growing.",
    "Created and monitored distributors in assigned areas and implemented company policy among dealers.",
    "Achieved monthly sales targets; designed sales offers and promotions to increase sales.",
    "Monitored and developed distributor and plaza (AC) sales, and analysed product market share.",
    "Followed up overdue dealer dues and ensured collection as per company policy.",
    "Coordinated with logistics and delivery teams to ensure smooth delivery.",
    "Trained distributors and dealers, tracked their performance through the management system, and maintained regular business communication with all distributors.",
    "Prepared sales reports by collecting, analysing and summarizing information.",
  ], skills: ["Distribution", "Dealer management", "Trade promotion", "Dues collection", "Reporting"] },
  { company: "Bproperty.com", role: "Executive (Operation Supervisor)", period: "2018 – 2019", duties: [
    "Supervised the data collector team and helped them understand performance targets and goals.",
    "Trained workers for their specific roles and gave instant solutions to team problems.",
    "Shared company updates and new objectives with team members.",
  ], skills: ["Team supervision", "Training", "Coordination"] },
  { company: "Daraz Bangladesh Ltd (Alibaba Group)", role: "Junior Executive to Executive (Vendor Manager)", period: "2017 – 2018", duties: [
    "Acquired vendors and developed strong vendor relationships; kept in contact with existing and new vendors.",
    "Negotiated product prices and secured discounts from vendors for different campaigns.",
    "Monitored market trends, consumer markets and competitor activities to identify opportunities and key issues.",
    "Prepared reports by collecting, analysing and summarizing information.",
  ], skills: ["Vendor acquisition", "Negotiation", "Market research"] },
];

export type Category = "Business" | "Marketing" | "Technology";
export type Project = { name: string; text: string; stack: string[]; categories: Category[]; live?: string; repo?: string; image?: string };

export const projects: Project[] = [
  { name: "Sales and Distribution Operations", text: "Sales targets, promotions, logistics coordination and performance reporting at Walton.", stack: ["Sales planning", "Logistics", "Reporting"], categories: ["Business", "Marketing"] },
  { name: "Dealer and Distributor Management", text: "Managing dealer relationships as an Area Manager at Walton.", stack: ["Dealer relations", "Channel management"], categories: ["Business"] },
  { name: "Retail Market Development", text: "Developing the retail market and running promotions at Walton.", stack: ["Trade marketing", "Territory"], categories: ["Business", "Marketing"] },
  { name: "Vendor Management", text: "Vendor acquisition, negotiation and market research at Daraz.", stack: ["Negotiation", "Market research"], categories: ["Business", "Marketing"] },
  { name: "Business Operations", text: "Team supervision, data collection operations and coordination at Bproperty.com.", stack: ["Supervision", "Operations"], categories: ["Business"] },
  { name: "Digital Wallet / AmarPay", text: "Digital wallet with authentication and transaction management.", stack: ["React", "Redux Toolkit", "Node.js", "Express", "TypeScript", "MongoDB"], categories: ["Technology"] },
  { name: "Tour Management System", text: "Booking management with payment integration and PDF invoices.", stack: ["MERN", "JWT", "Cloudinary", "PDF"], categories: ["Technology"] },
  { name: "Care Guide DevOps Project", text: "Containerised application deployment following DevOps practices.", stack: ["Docker", "DevOps", "Deployment"], categories: ["Technology"] },
  { name: "Preorder Manager", text: "Full-stack application for managing preorders.", stack: ["Full-stack"], categories: ["Technology"] },
  { name: "Golf & Beyond Bangladesh", text: "Website development and digital presence.", stack: ["Web", "Digital presence"], categories: ["Technology", "Marketing"] },
];

export const skills: Record<string, string[]> = {
  "Business & Management": ["Business Growth Strategy", "Team Leadership", "Negotiation", "Project Coordination", "Business Reporting"],
  "Marketing & Sales": ["Strategic Marketing", "B2B & B2C Sales", "CRM", "SEO", "Google Ads", "Market Research"],
  "Supply Chain & Operations": ["Procurement", "Import & Export", "Inventory", "Logistics", "Distribution Planning"],
  "Programming Languages": ["Java", "JavaScript", "TypeScript", "SQL"],
  "Frontend Development": ["React.js", "Next.js", "React Native", "Redux Toolkit", "Tailwind CSS"],
  "Backend Development": ["Spring Boot", "Node.js", "Express.js", "REST APIs"],
  "Database & Cloud": ["MongoDB", "MySQL", "PostgreSQL", "Cloudinary"],
  "Tools & Platforms": ["Docker", "Git & GitHub", "ERPNext / Frappe", "Vercel"],
};

export const education = [
  { title: "BBA, Major in Marketing", org: "Southeast University", period: "2017" },
  { title: "IT Scholarship Program, Java Technology", org: "ISDB-BISEW", period: "2022 – 2023" },
  { title: "Fundamentals of Digital Marketing", org: "Google", period: "" },
  { title: "MERN Stack", org: "Programming Hero", period: "" },
  { title: "Graphic Design", org: "Trend Up IT", period: "" },
];

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import servicesBg from "../../assets/services.jpg";
import SEO from "../components/SEO";
import gemsMuseLogo from "../../assets/Gems muse.jpeg";
import interndeskLogo from "../../assets/interndesknewlogos.png";
import y4dLogo from "../../assets/Y4D.jpeg";
import sportxclubLogo from "../../assets/sportxclub-logo.png";
import unicornJewelsLogo from "../../assets/unicorn-jewels-logo.svg";
import samgraLogicLogo from "../../assets/samgra-logic-logo.png";
import careerhubLogo from "../../assets/careerhubtechnology-logo.png";

import {
  Sprout,
  GraduationCap,
  Heart,
  Building2,
  Users,
  Target,
  ShoppingCart,
  Lightbulb,
  Monitor,
  Cloud,
  ArrowRight,
  Check,
  Sparkles,
  Zap,
  TrendingUp,
  ExternalLink,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "../components/ui/dialog";

const services = [
  {
    id: "agriculture",
    icon: Sprout,
    title: "Agriculture",
    tagline:
      "Agriculture is the backbone of our civilization, combining tradition with innovation to feed the world.",
    features: [
      "Crop Production: advanced techniques for wheat, rice, pulses, fruits, and vegetables",
      "Animal Husbandry: integrated systems for dairy, poultry, and fisheries",
      "Organic & Sustainable Farming: eco-friendly practices to preserve soil and resources",
      "Precision Agriculture: real-time monitoring with IoT, AI-based yield prediction, and smart irrigation",
      "Agricultural Marketplaces: platforms connecting farmers to buyers directly",
      "Drone & Satellite Monitoring: field health, pest control, and yield analysis",
    ],
    summary:
      "We empower the agri-sector with smart technologies, data-driven insights, and direct-to-market platforms to maximize productivity and sustainability.",
    gradient: "from-green-500 to-emerald-500",
    color: "green",
    image:
      "https://images.unsplash.com/photo-1688677825986-4ffb926bafc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NjgyNjU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "Education",
    tagline:
      "Revolutionize learning with digital tools that make education inclusive, engaging, and effective.",
    features: [
      "Learning Management Systems (LMS) with real-time tracking and reporting",
      "Virtual Classrooms: live classes, breakout rooms, and interactive whiteboards",
      "Automated Exams & Certifications: AI-proctored tests and instant grading",
      "Gamified Learning: badges, leaderboards, and adaptive content",
      "Mobile Learning Apps: on-the-go access with offline support",
      "Parental Dashboards & Analytics: insights into student performance and progress",
    ],
    summary:
      "We build future-ready EdTech platforms that enable teachers to teach better and learners to thrive anywhere, anytime.",
    gradient: "from-blue-500 to-indigo-500",
    color: "blue",
    image:
      "https://images.unsplash.com/photo-1565688695721-2b6f5a880a15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBlZHVjYXRpb24lMjBsZWFybmluZ3xlbnwxfHx8fDE3NjY3NTk0MzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "healthcare",
    icon: Heart,
    title: "Health Care",
    tagline:
      "Modern healthcare demands secure, scalable, and intelligent digital platforms.",
    features: [
      "Telemedicine & Remote Consultations: high-definition video and integrated diagnostics",
      "Electronic Health Records (EHR): centralized patient data with role-based access",
      "Hospital Information Systems (HIS): streamline operations, billing, pharmacy, and labs",
      "AI for Diagnostics: early disease detection and treatment recommendations",
      "Appointment Scheduling & Insurance Claim Portals",
      "HIPAA & GDPR Compliance: secure handling of patient data",
    ],
    summary:
      "From clinics to enterprise hospitals, we digitize care delivery with scalable, secure, and intelligent systems for better outcomes.",
    gradient: "from-red-500 to-pink-500",
    color: "red",
    image:
      "https://images.unsplash.com/photo-1758691462848-ba1e929da259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY2ODI1MDAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "banking",
    icon: Building2,
    title: "Banking",
    tagline:
      "Drive innovation in financial services with secure, seamless, and customer-first digital banking.",
    features: [
      "Mobile & Internet Banking: intuitive interfaces with multi-factor authentication",
      "UPI, Wallets, and Digital Payments Integration",
      "Fraud Detection: AI-powered risk scoring and anomaly tracking",
      "Loan Origination & Credit Scoring Systems",
      "Chatbots & Virtual Assistants for Banking Support",
      "RegTech & Compliance Automation",
    ],
    summary:
      "We enable banks and fintechs to launch fast, stay secure, and serve digitally-savvy customers with confidence.",
    gradient: "from-yellow-500 to-orange-500",
    color: "yellow",
    image:
      "https://images.unsplash.com/photo-1665656653092-684fdd316aca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYmFua2luZyUyMGZpbmFuY2V8ZW58MXx8fHwxNzY2ODI2NTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "hrms",
    icon: Users,
    title: "HRMS",
    tagline:
      "Manage people smarter with our AI-powered, cloud-based HR solutions.",
    features: [
      "Employee Onboarding: digital forms, verifications, and orientation workflows",
      "Time & Attendance: biometric and GPS-based tracking",
      "Payroll Automation: compliance-ready with tax calculations and payslips",
      "Employee Self-Service Portals: leave, benefits, and claim management",
      "Performance Reviews: 360-degree feedback and KPI analytics",
      "Remote Work Enablement: productivity tracking and virtual HR desks",
    ],
    summary:
      "Our HRMS reduces admin burden, boosts engagement, and empowers data-driven people decisions.",
    gradient: "from-purple-500 to-violet-500",
    color: "purple",
    image:
      "https://images.unsplash.com/photo-1746801489379-90c8ae003943?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodW1hbiUyMHJlc291cmNlcyUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzY2ODI2NTUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "crm",
    icon: Target,
    title: "CRM",
    tagline:
      "Turn leads into loyal customers with our feature-rich CRM platforms.",
    features: [
      "Sales Automation: lead tracking, scoring, and conversion funnels",
      "Omnichannel Communication: email, SMS, WhatsApp, and social messaging",
      "Campaign Management: design, launch, and measure marketing campaigns",
      "Customer Lifecycle Analytics: identify churn risks and upsell opportunities",
      "Customer Service Portals: ticketing and live chat integrations",
      "Third-Party Integrations: connect with ERP, payment gateways, and more",
    ],
    summary:
      "Build meaningful relationships and grow faster with data-backed, action-oriented CRM systems.",
    gradient: "from-teal-500 to-cyan-500",
    color: "teal",
    image:
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJlbGF0aW9uc2hpcCUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzY2NzY1MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "dropshipping",
    icon: ShoppingCart,
    title: "Drop Shipping",
    tagline:
      "Start your online business with zero inventory and complete automation.",
    features: [
      "Multi-Vendor Marketplace: manage unlimited vendors and product listings",
      "Automated Order Fulfillment: real-time stock sync and logistics tracking",
      "Payment Gateway Integrations: global and local payment options",
      "Customer Review System & Rating Management",
      "Custom Storefronts: SEO-optimized and mobile-responsive themes",
      "Analytics Dashboard: monitor sales, returns, and profit margins",
    ],
    summary:
      "We simplify your eCommerce journey with powerful drop shipping tools that grow with your business.",
    gradient: "from-orange-500 to-red-500",
    color: "orange",
    image:
      "https://images.unsplash.com/photo-1656543802898-41c8c46683a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaGlwcGluZyUyMGJ1c2luZXNzfGVufDF8fHx8MTc2NjgyNjU1MHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "itconsulting",
    icon: Lightbulb,
    title: "IT Consulting",
    tagline:
      "Drive growth with expert-led digital transformation and IT strategy.",
    features: [
      "Technology Assessment & Gap Analysis",
      "IT Infrastructure Design: on-premise, hybrid, or cloud-native",
      "Security Consulting: penetration testing, SOC setup, and compliance audits",
      "DevOps Implementation: CI/CD pipelines and agile coaching",
      "Enterprise Architecture & Data Governance",
      "Custom Software Advisory & Vendor Evaluation",
    ],
    summary:
      "From startups to enterprises, we architect IT strategies that unlock scale, speed, and security.",
    gradient: "from-amber-500 to-yellow-500",
    color: "amber",
    image:
      "https://images.unsplash.com/photo-1758691736084-4ef3e6f6a2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdWx0aW5nJTIwYnVzaW5lc3MlMjBzdHJhdGVneXxlbnwxfHx8fDE3NjY4MjY1NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "desktopsupport",
    icon: Monitor,
    title: "Desktop Support",
    tagline:
      "Reliable, responsive desktop support that keeps your workforce productive.",
    features: [
      "Software Installations, Updates & Licensing",
      "Remote & Onsite Troubleshooting",
      "System Security Monitoring: antivirus, firewall, and patch management",
      "Email & Network Configuration",
      "Data Recovery & Backup Solutions",
      "Hardware Diagnostics & Repair Coordination",
    ],
    summary:
      "We provide proactive IT support that prevents issues and keeps your systems running smoothly 24/7.",
    gradient: "from-slate-500 to-gray-500",
    color: "slate",
    image:
      "https://images.unsplash.com/photo-1737702766740-1619b99f4b5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHN1cHBvcnQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NjgyNjU1MXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "cloudservices",
    icon: Cloud,
    title: "Cloud Services",
    tagline:
      "Future-proof your business with powerful, secure, and cost-efficient cloud solutions.",
    features: [
      "Cloud Infrastructure Setup: AWS, Azure, GCP",
      "Cloud Migration Services: legacy to cloud, zero data loss",
      "Kubernetes & Docker: containerized application deployment",
      "Serverless Architecture: scale on demand with lower overhead",
      "Data Backup, Archiving & Disaster Recovery Planning",
      "Cloud Cost Optimization & Billing Automation",
    ],
    summary:
      "Harness the full potential of cloud with optimized architectures, minimal downtime, and predictable costs.",
    gradient: "from-sky-500 to-blue-500",
    color: "sky",
    image:
      "https://images.unsplash.com/photo-1506399558188-acca6f8cbf41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnN8ZW58MXx8fHwxNzY2NzYxOTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const clients = [
  {
    id: "interndesk",
    name: "Interndesk",
    initials: "ID",
    logo: interndeskLogo,
    category: "EdTech & Career Portal",
    url: "https://interndesk.in/",
    domain: "interndesk.in",
    gradient: "from-teal-500 to-cyan-600",
    info: "A career and internship discovery platform connecting students, graduates, and employers with streamlined application tracking and skill-matching tools.",
  },
  {
    id: "sportxclub",
    name: "Sportxclub",
    initials: "SXC",
    logo: sportxclubLogo,
    category: "Sports & Community Hub",
    url: "https://sportxclub.com/",
    domain: "sportxclub.com",
    gradient: "from-emerald-500 to-teal-600",
    info: "A sports and recreation community platform built for athletes, clubs, and enthusiasts to discover venues, manage bookings, and engage in local events.",
  },
  {
    id: "y4d",
    name: "Y4d India & Global",
    initials: "Y4D",
    logo: y4dLogo,
    category: "NGO & Social Development",
    url: "https://www.y4d.ngo/",
    domain: "y4d.ngo",
    gradient: "from-blue-500 to-indigo-600",
    info: "A non-profit foundation focused on youth empowerment, education, skill development, healthcare, and community upliftment programs across India and globally.",
  },
  {
    id: "gemsmuse",
    name: "Gemsmuse",
    initials: "GM",
    logo: gemsMuseLogo,
    category: "Bespoke Jewelry E-Commerce",
    url: "https://gemsmuse.com/",
    domain: "gemsmuse.com",
    gradient: "from-pink-500 to-rose-600",
    info: "A curated fine jewelry brand offering handcrafted designs, bespoke gemstone pieces, and an elevated online shopping experience.",
  },
  {
    id: "unicornjewels",
    name: "Unicornjewels",
    initials: "UJ",
    logo: unicornJewelsLogo,
    category: "Fine Gems & Diamond Jewelry",
    url: "https://unicornjewels.co/",
    domain: "unicornjewels.co",
    gradient: "from-amber-500 to-orange-600",
    info: "A fine jewelry designer and manufacturer specializing in natural and lab-grown diamond jewelry with precision craftsmanship.",
  },
  {
    id: "ameya",
    name: "Ameya New York",
    initials: "ANY",
    category: "Global Fashion & Lifestyle",
    gradient: "from-purple-500 to-violet-600",
    info: "A contemporary fashion and lifestyle brand showcasing curated seasonal collections, editorial lookbooks, and modern global apparel experiences.",
  },
  {
    id: "samgra",
    name: "Samgra Logic",
    initials: "SL",
    logo: samgraLogicLogo,
    category: "Business Consulting & Digital Strategy",
    url: "https://samgralogic.com/",
    domain: "samgralogic.com",
    gradient: "from-orange-500 to-red-600",
    info: "A strategic business consulting and digital solutions firm helping organizations scale through advisory, technology, and brand growth initiatives.",
  },
  {
    id: "careerhub",
    name: "Careerhubtechnology",
    initials: "CHT",
    logo: careerhubLogo,
    category: "IT Training & Career Consultancy",
    url: "https://careerhubtechnology.com/",
    domain: "careerhubtechnology.com",
    gradient: "from-cyan-500 to-blue-600",
    info: "An IT skill development and career consultancy empowering learners with industry-aligned technical training, mentorship, and placement support.",
  },
];

function ClientLogoCard({ client, onSelect, isDuplicate = false }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(client)}
      tabIndex={isDuplicate ? -1 : 0}
      aria-label={`View ${client.name} details`}
      className="group relative flex flex-col items-center justify-center text-center w-48 sm:w-52 px-4 py-5 rounded-2xl bg-white/95 dark:bg-gray-900/85 border border-gray-200/90 dark:border-gray-800 hover:border-teal-500/60 dark:hover:border-teal-400/50 shadow-sm hover:shadow-xl hover:shadow-teal-500/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 cursor-pointer select-none"
    >
      <div
        className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${client.gradient} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-300`}
      />

      {client.logo ? (
        <div className="relative z-10 w-28 h-14 rounded-2xl bg-white p-2 flex items-center justify-center border border-gray-200/80 dark:border-white/10 shadow-md group-hover:scale-105 transition-transform duration-300 flex-shrink-0">
          <img
            src={client.logo}
            alt=""
            loading="lazy"
            className="w-full h-full object-contain"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={`relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br ${client.gradient} flex items-center justify-center text-white font-semibold text-sm tracking-wider shadow-lg group-hover:scale-105 transition-transform duration-300 flex-shrink-0`}
        >
          {client.initials}
        </div>
      )}

      <span className="relative z-10 mt-3.5 text-sm font-medium text-gray-900 dark:text-white font-['Poppins'] leading-snug tracking-tight">
        {client.name}
      </span>
    </button>
  );
}

export function Services() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setHasUserInteracted(true);
    // Small delay to ensure state updates before scrolling
    setTimeout(() => {
      const keyFeaturesSection = document.getElementById("key-features");
      if (keyFeaturesSection) {
        keyFeaturesSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 100);
  };

  return (
    <>
      <SEO
        title="Our Services - SYNTIARO"
        description="Discover SYNTIARO's comprehensive range of technology services including software development, digital transformation, LMS, and innovative solutions for your business."
      />
      <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300 overflow-x-hidden">
        {/* Hero Banner Section */}
        <motion.section
          style={{ opacity, scale }}
          className="relative h-[70vh] min-h-[500px] max-h-[700px] overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0">
              <img
                src={servicesBg}
                alt="Services background"
                className="w-full h-full object-cover"
              />

              {/* Black overlay */}
              <div className="absolute inset-0 bg-black/60"></div>
            </div>

            {/* Floating Orbs */}
            <motion.div
              className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-3xl"
              animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.3, 1] }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-3xl"
              animate={{ x: [0, -80, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-end">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-10 sm:pb-14 flex justify-end">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl text-right"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 text-white font-['Poppins'] font-light">
                  Our Services
                </h1>

                <p className="text-lg md:text-xl text-gray-300 leading-relaxed text-balance">
                  Transform your business with our comprehensive suite of
                  cutting-edge solutions
                </p>
              </motion.div>
            </div>
          </div>

          {/* Bottom Fade */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white dark:from-black to-transparent"></div>
        </motion.section>

        {/* Services Grid Navigation */}
        <section className="py-20 relative bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="inline-block mb-4">
                <span className="text-sm font-medium text-teal-600 dark:text-teal-400 tracking-wider uppercase">
                  Our Expertise
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl text-gray-900 dark:text-white mb-4 font-['Poppins'] font-medium">
                Explore Our Solutions
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Select any service to discover comprehensive features and
                industry-leading capabilities
              </p>
            </motion.div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {services.map((service, idx) => {
                const Icon = service.icon;
                const isActive =
                  hasUserInteracted && selectedService?.id === service.id;
                return (
                  <motion.button
                    key={service.id}
                    onClick={() => handleServiceSelect(service)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.5 }}
                    whileHover={{ y: -8 }}
                    className="group relative text-left"
                  >
                    <div
                      className={`relative h-full p-6 rounded-2xl transition-all duration-500 ${
                        isActive
                          ? "bg-gradient-to-br from-teal-500 to-cyan-500 shadow-2xl shadow-teal-500/20"
                          : "bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-lg hover:shadow-xl"
                      } border-2 ${
                        isActive
                          ? "border-transparent"
                          : "border-gray-100 dark:border-gray-800 hover:border-teal-500/30 dark:hover:border-teal-400/30"
                      }`}
                    >
                      {/* Active Pulse Effect */}
                      {isActive && (
                        <motion.div
                          className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-teal-400 to-cyan-400 opacity-75 blur"
                          animate={{ opacity: [0.5, 0.8, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      <div className="relative">
                        {/* Icon */}
                        <div
                          className={`w-16 h-16 mb-4 rounded-xl ${
                            isActive
                              ? "bg-white/20 backdrop-blur-sm"
                              : `bg-gradient-to-br ${service.gradient}`
                          } flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                        >
                          <Icon className="w-8 h-8 text-white" />
                        </div>

                        {/* Title */}
                        <h3
                          className={`text-lg font-medium mb-2 ${
                            isActive
                              ? "text-white"
                              : "text-gray-900 dark:text-white"
                          }`}
                        >
                          {service.title}
                        </h3>

                        {/* Feature Count */}
                        <div
                          className={`flex items-center gap-2 text-sm ${
                            isActive
                              ? "text-white/80"
                              : "text-gray-500 dark:text-gray-400"
                          }`}
                        >
                          <Check className="w-4 h-4" />
                          <span>{service.features.length} Features</span>
                        </div>

                        {/* Active Indicator */}
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
                          >
                            <Sparkles className="w-5 h-5 text-teal-600" />
                          </motion.div>
                        )}

                        {/* Hover Gradient */}
                        {!isActive && (
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Service Details */}
        <section className="py-24 relative bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-black">
          {/* Decorative Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 -left-48 w-96 h-96 bg-teal-500/5 dark:bg-teal-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedService.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                {/* Hero Section */}
                <div className="mb-20">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                    >
                      {/* Badge */}
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 mb-6">
                        <selectedService.icon className="w-5 h-5 text-white" />
                        <span className="text-sm font-medium text-white">
                          {selectedService.title} Solutions
                        </span>
                      </div>

                      <h2 className="text-4xl md:text-5xl lg:text-6xl text-gray-900 dark:text-white mb-6 font-['Poppins'] font-medium">
                        {selectedService.title}
                      </h2>

                      <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                        {selectedService.tagline}
                      </p>

                      <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 animate-pulse"></div>
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            24/7 Support
                          </span>
                        </div>
                        <div className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 animate-pulse"></div>
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            Enterprise Ready
                          </span>
                        </div>
                        <div className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 animate-pulse"></div>
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            Scalable
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="relative"
                    >
                      <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                        <ImageWithFallback
                          src={selectedService.image}
                          alt={selectedService.title}
                          className="w-full h-full object-cover"
                        />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 opacity-20 mix-blend-multiply"></div>

                        {/* Floating Stats Card */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.6 }}
                          className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-white/20"
                        >
                          <div className="grid grid-cols-3 gap-6">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 mb-1">
                                {selectedService.features.length}+
                              </div>
                              <div className="text-xs text-gray-600 dark:text-gray-400">
                                Features
                              </div>
                            </div>
                            <div className="text-center border-x border-gray-200 dark:border-gray-700">
                              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 mb-1">
                                99.9%
                              </div>
                              <div className="text-xs text-gray-600 dark:text-gray-400">
                                Uptime
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 mb-1">
                                24/7
                              </div>
                              <div className="text-xs text-gray-600 dark:text-gray-400">
                                Support
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>

                      {/* Decorative Elements */}
                      <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-3xl opacity-20 blur-2xl -z-10"></div>
                      <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-tr from-teal-500 to-cyan-500 rounded-3xl opacity-20 blur-2xl -z-10"></div>
                    </motion.div>
                  </div>
                </div>

                {/* Overview Section */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-16"
                >
                  <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-12 border border-gray-200 dark:border-gray-800 shadow-xl">
                    <div className="flex items-start gap-6 mb-8">
                      <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-lg">
                        <Sparkles className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-medium text-gray-900 dark:text-white mb-3 font-['Poppins']">
                          Service Overview
                        </h3>
                        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                          {selectedService.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                  id="key-features"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="mb-12">
                    <h3 className="text-3xl font-medium text-gray-900 dark:text-white mb-3 font-['Poppins']">
                      Key Features & Capabilities
                    </h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                      Comprehensive solutions tailored for your business success
                    </p>
                  </div>

                  {/* Features List - Professional Layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {selectedService.features.map((feature, idx) => {
                      const parts = feature.split(":");
                      const title = parts[0];
                      const description = parts[1] || "";

                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 + idx * 0.05 }}
                          className="group"
                        >
                          <div className="relative h-full bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-teal-500/50 dark:hover:border-teal-400/50 transition-all duration-300 overflow-hidden flex flex-col">
                            {/* Top Accent Bar */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                            <div className="flex flex-col h-full p-6 pt-8">
                              {/* Number Badge */}
                              <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                                  <span className="text-base font-bold text-white">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                </div>

                                {/* Check Icon */}
                                <div className="w-10 h-10 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-teal-500 group-hover:to-cyan-500 transition-all duration-300">
                                  <Check className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-white transition-colors duration-300" />
                                </div>
                              </div>

                              {/* Content */}
                              <div className="flex-1">
                                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-300">
                                  {title.trim()}
                                </h4>
                                {description && (
                                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {description.trim()}
                                  </p>
                                )}
                              </div>
                            </div>

                            {/* Subtle Gradient Background on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300 pointer-events-none"></div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Feature Summary Stats */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
                  >
                    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedService.gradient} flex items-center justify-center shadow-md`}
                        >
                          <Check className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                            {selectedService.features.length}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Total Features
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedService.gradient} flex items-center justify-center shadow-md`}
                        >
                          <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                            Premium
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Quality Assured
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedService.gradient} flex items-center justify-center shadow-md`}
                        >
                          <Zap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                            Fast
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Quick Deployment
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* CTA for Service */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="mt-16"
                >
                  <div className="relative bg-gray-900 rounded-3xl p-12 overflow-hidden mb-12">
                    <div className="relative text-center text-white">
                      <h3 className="text-3xl font-medium mb-4 font-['Poppins'] text-white">
                        Ready to Get Started with {selectedService.title}?
                      </h3>
                      <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Let's discuss how our{" "}
                        {selectedService.title.toLowerCase()} solutions can
                        transform your business
                      </p>
                      <button className="px-8 py-4 bg-white text-teal-600 rounded-xl font-medium border-2 border-white hover:bg-transparent hover:text-white hover:border-white transform hover:-translate-y-1 transition-all duration-300">
                        Schedule a Consultation
                      </button>
                    </div>
                  </div>

                  {/* Our Clients Section */}
                  <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    aria-label="Our Clients"
                    className="relative rounded-3xl border border-gray-200/80 dark:border-gray-800/90 bg-gradient-to-b from-gray-50/90 via-white to-gray-50/80 dark:from-gray-900/70 dark:via-gray-950/90 dark:to-gray-900/70 py-10 sm:py-12 px-4 sm:px-8 overflow-hidden shadow-lg dark:shadow-2xl"
                  >
                    {/* Ambient theme accent */}
                    <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-48 bg-gradient-to-r from-teal-500/15 via-cyan-500/15 to-teal-500/15 rounded-full blur-3xl" />

                    {/* Header */}
                    <div className="relative z-10 text-center mb-8">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest text-teal-700 dark:text-teal-300 bg-teal-500/10 border border-teal-500/20 mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400" />
                        Trusted Partners
                      </span>

                      <h2 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2.5 font-['Poppins'] font-medium">
                        Our{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400">
                          Clients
                        </span>
                      </h2>

                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
                        Partnering with ambitious brands, institutions, and social-impact organizations worldwide
                      </p>
                    </div>

                    {/* Auto-Sliding Right-to-Left Marquee */}
                    <div className="relative z-10">
                      <div className="clients-marquee-container py-3">
                        <div
                          className="clients-marquee-track"
                          data-paused={selectedClient ? "true" : "false"}
                        >
                          {[0, 1].map((copyIndex) => (
                            <div
                              key={copyIndex}
                              aria-hidden={copyIndex === 1 ? "true" : undefined}
                              className={`clients-marquee-group${
                                copyIndex === 1 ? " clients-marquee-duplicate" : ""
                              }`}
                            >
                              {clients.map((client) => (
                                <ClientLogoCard
                                  key={`${copyIndex}-${client.id}`}
                                  client={client}
                                  isDuplicate={copyIndex === 1}
                                  onSelect={setSelectedClient}
                                />
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Client Company Popup Modal */}
                    <Dialog
                      open={Boolean(selectedClient)}
                      onOpenChange={(open) => {
                        if (!open) setSelectedClient(null);
                      }}
                    >
                      <DialogContent className="p-0 overflow-hidden rounded-3xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-2xl sm:max-w-md [&>button]:top-4 [&>button]:right-4 [&>button]:z-20 [&>button]:w-8 [&>button]:h-8 [&>button]:rounded-full [&>button]:bg-black/25 [&>button]:hover:bg-black/45 [&>button]:text-white [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:opacity-100 [&>button]:backdrop-blur-md">
                        {selectedClient && (
                          <div>
                            {/* Unique Branded Banner Header */}
                            <div
                              className={`relative h-28 bg-gradient-to-br ${selectedClient.gradient} overflow-hidden`}
                            >
                              <div
                                className="absolute inset-0 opacity-20"
                                style={{
                                  backgroundImage:
                                    "radial-gradient(circle at 1.5px 1.5px, white 1px, transparent 0)",
                                  backgroundSize: "18px 18px",
                                }}
                              />
                              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-white/15 blur-2xl" />
                              <div className="relative z-10 h-full flex items-start justify-start p-5">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white bg-black/20 backdrop-blur-md border border-white/25">
                                  <Building2 className="w-3.5 h-3.5" />
                                  {selectedClient.category}
                                </span>
                              </div>
                            </div>

                            {/* Overlapping Logo + Body */}
                            <div className="px-6 pb-6">
                              <div className="-mt-10 mb-4 relative z-10 inline-flex">
                                {selectedClient.logo ? (
                                  <div className="w-28 h-20 rounded-2xl bg-white p-2.5 flex items-center justify-center border border-gray-200/80 shadow-xl ring-4 ring-white dark:ring-gray-950">
                                    <img
                                      src={selectedClient.logo}
                                      alt={`${selectedClient.name} logo`}
                                      className="w-full h-full object-contain"
                                    />
                                  </div>
                                ) : (
                                  <div
                                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${selectedClient.gradient} flex items-center justify-center text-white font-bold text-xl tracking-wider shadow-xl ring-4 ring-white dark:ring-gray-950`}
                                  >
                                    {selectedClient.initials}
                                  </div>
                                )}
                              </div>

                              <DialogTitle className="text-2xl font-semibold text-gray-900 dark:text-white font-['Poppins'] mb-2">
                                {selectedClient.name}
                              </DialogTitle>

                              <DialogDescription className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                                {selectedClient.info}
                              </DialogDescription>

                              {selectedClient.url ? (
                                <a
                                  href={selectedClient.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group flex items-center justify-between gap-3 w-full p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-800 hover:border-teal-500/60 dark:hover:border-teal-400/50 transition-all duration-300"
                                >
                                  <div className="min-w-0">
                                    <div className="text-[11px] uppercase tracking-wider font-medium text-gray-500 dark:text-gray-400">
                                      Official Website
                                    </div>
                                    <div className="text-sm font-medium text-teal-600 dark:text-teal-400 truncate">
                                      {selectedClient.domain}
                                    </div>
                                  </div>

                                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-500 group-hover:from-teal-600 group-hover:to-cyan-600 shadow-md flex-shrink-0 transition-all">
                                    Visit Site
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </span>
                                </a>
                              ) : (
                                <div className="flex items-center justify-between gap-3 w-full p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-900/70 border border-gray-200 dark:border-gray-800">
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    Website link not publicly listed
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </motion.section>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </div>
    </>
  );
}

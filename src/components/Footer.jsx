import React from "react";
import { NavLink } from "react-router-dom";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Github,
  Globe,
  Shield,
  HelpCircle,
  FileText,
  BookOpen,
  GraduationCap,
  Users,
  Briefcase,
  CreditCard,
  Clock,
  Bell,
  Award,
  Target,
  Eye,
  TrendingUp,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Footer navigation groups derived from the app structure
  const footerGroups = [
    {
      title: "Services",
      icon: <Briefcase className="w-4 h-4" />,
      links: [
        { name: "Fee Management", icon: <CreditCard className="w-3 h-3" />, to: "/services/fee-management" },
        { name: "Payrolls", icon: <Clock className="w-3 h-3" />, to: "/services/payrolls" },
        { name: "Students", icon: <GraduationCap className="w-3 h-3" />, to: "/services/students" },
        { name: "Faculty", icon: <Users className="w-3 h-3" />, to: "/services/faculty" },
        { name: "Non Teaching Staff", icon: <Users className="w-3 h-3" />, to: "/services/non-teaching-staff" },
      ],
    },
    {
      title: "Coursework",
      icon: <BookOpen className="w-4 h-4" />,
      links: [
        { name: "Create Course", icon: <FileText className="w-3 h-3" />, to: "/coursework/create-course" },
        { name: "Assign Classes", icon: <Users className="w-3 h-3" />, to: "/coursework/assign-classes" },
        { name: "Create Exam", icon: <Award className="w-3 h-3" />, to: "/coursework/create-exam" },
        { name: "Create Activity", icon: <Target className="w-3 h-3" />, to: "/coursework/create-activity" },
        { name: "Create Class", icon: <BookOpen className="w-3 h-3" />, to: "/coursework/create-class" },
      ],
    },
    {
      title: "Documents",
      icon: <FileText className="w-4 h-4" />,
      links: [
        { name: "Upload Document", icon: <FileText className="w-3 h-3" />, to: "/documents/upload" },
        { name: "Modify Document", icon: <FileText className="w-3 h-3" />, to: "/documents/modify" },
        { name: "Withdraw Document", icon: <FileText className="w-3 h-3" />, to: "/documents/withdraw" },
        { name: "Raise Deficiency", icon: <FileText className="w-3 h-3" />, to: "/documents/raise-deficiency" },
      ],
    },
    {
      title: "Page Services",
      icon: <Globe className="w-4 h-4" />,
      links: [
        { name: "Accept Recruitment", icon: <Users className="w-3 h-3" />, to: "/page-services/recruitment" },
        { name: "Accept Admissions", icon: <GraduationCap className="w-3 h-3" />, to: "/page-services/admissions" },
        { name: "Issue Notification", icon: <Bell className="w-3 h-3" />, to: "/page-services/notifications" },
        { name: "Send Email", icon: <Mail className="w-3 h-3" />, to: "/page-services/email" },
        { name: "Send SMS", icon: <Mail className="w-3 h-3" />, to: "/page-services/sms" },
      ],
    },
    {
      title: "Company",
      icon: <Briefcase className="w-4 h-4" />,
      links: [
        { name: "About Us", icon: <Users className="w-3 h-3" />, to: "/about" },
        { name: "Careers", icon: <TrendingUp className="w-3 h-3" />, to: "/careers" },
        { name: "Blog", icon: <FileText className="w-3 h-3" />, to: "/blog" },
        { name: "Press", icon: <Globe className="w-3 h-3" />, to: "/press" },
      ],
    },
    {
      title: "Support",
      icon: <HelpCircle className="w-4 h-4" />,
      links: [
        { name: "Help Center", icon: <HelpCircle className="w-3 h-3" />, to: "/help" },
        { name: "Contact Us", icon: <Mail className="w-3 h-3" />, to: "/contact" },
        { name: "Privacy Policy", icon: <Shield className="w-3 h-3" />, to: "/privacy" },
        { name: "Terms of Service", icon: <FileText className="w-3 h-3" />, to: "/terms" },
        { name: "FAQ", icon: <HelpCircle className="w-3 h-3" />, to: "/faq" },
      ],
    },
  ];

  // Social media links
  const socialLinks = [
    { name: "Facebook", icon: <Facebook className="w-5 h-5" />, href: "https://facebook.com", color: "hover:text-blue-600" },
    { name: "Twitter", icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com", color: "hover:text-sky-500" },
    { name: "LinkedIn", icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com", color: "hover:text-blue-700" },
    { name: "Instagram", icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com", color: "hover:text-pink-600" },
    { name: "YouTube", icon: <Youtube className="w-5 h-5" />, href: "https://youtube.com", color: "hover:text-red-600" },
    { name: "GitHub", icon: <Github className="w-5 h-5" />, href: "https://github.com", color: "hover:text-gray-900 dark:hover:text-white" },
  ];

  // Contact information
  const contactInfo = [
    { icon: <Mail className="w-4 h-4" />, text: "support@acadostud.com", href: "mailto:support@acadostud.com" },
    { icon: <Phone className="w-4 h-4" />, text: "+1 (555) 123-4567", href: "tel:+15551234567" },
    { icon: <MapPin className="w-4 h-4" />, text: "123 Education St, San Francisco, CA 94105", href: "#" },
  ];

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Grid Menu */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 mb-12">
          {footerGroups.map((group, index) => (
            <div key={index} className="space-y-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                <span className="text-indigo-600 dark:text-indigo-400">{group.icon}</span>
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `flex items-center gap-2 text-sm transition-colors duration-200 ${
                          isActive
                            ? "text-indigo-600 dark:text-indigo-400"
                            : "text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                        }`
                      }
                    >
                      <span className="text-gray-400 dark:text-gray-600">{link.icon}</span>
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact and Social Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-8 border-t border-gray-200 dark:border-gray-800">
          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
                  >
                    <span className="text-indigo-600 dark:text-indigo-400">{item.icon}</span>
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
              Follow Us
            </h3>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-500 dark:text-gray-400 ${social.color} transition-colors duration-200`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Subscribe to our newsletter
              </h4>
              <div className="flex max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white"
                />
                <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-r-lg hover:bg-indigo-700 transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Heart Message */}
        <div className="pt-8 mt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-sm text-gray-600 dark:text-gray-400">
              © {currentYear} Acadostud. All rights reserved.
            </div>

            {/* Heart Message */}
            <div className="flex items-center gap-2 text-sm font-medium">
              <span className="text-gray-700 dark:text-gray-300">Made with</span>
              <Heart className="w-5 h-5 fill-red-500 text-red-500 animate-pulse" />
              <span className="text-gray-700 dark:text-gray-300">by</span>
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-bold">
                HnS Developers
              </span>
              <span className="text-gray-700 dark:text-gray-300">for YOU!!!</span>
            </div>

            {/* Additional Links */}
            <div className="flex gap-4 text-xs text-gray-500 dark:text-gray-500">
              <a href="/sitemap" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Sitemap
              </a>
              <a href="/accessibility" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Accessibility
              </a>
              <a href="/cookies" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Cookies
              </a>
            </div>
          </div>

          {/* Optional: Additional decorative element */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 text-xs text-gray-400 dark:text-gray-600">
              <span>Version 2.0.1</span>
              <span>•</span>
              <span>Last updated: 2026</span>
              <span>•</span>
              <span>✨ Built with React & Tailwind</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
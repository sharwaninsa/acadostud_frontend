import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  LayoutDashboard,
  Briefcase,
  BookOpen,
  FileText,
  GraduationCap,
  Mail,
  ChevronDown,
  Settings,
  Bell,
  Search,
  Users,
  CreditCard,
  FileCheck,
  UserPlus,
  MessageSquare,
  PenTool,
  DollarSign,
  Clock,
  Upload,
  Download,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  LogOut,
  User,
  HelpCircle,
  Moon,
  Sun,
  ChevronRight,
} from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({});
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const navbarRef = useRef(null);
  const profileMenuRef = useRef(null);
  const dropdownTimeouts = useRef({});

  // Toggle dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close profile menu if clicked outside
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }

      // Close desktop dropdowns if clicked outside navbar
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setActiveDropdown(null);
        // Clear all timeouts
        Object.values(dropdownTimeouts.current).forEach(timeout => clearTimeout(timeout));
        dropdownTimeouts.current = {};
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsProfileMenuOpen(false);
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const toggleDropdown = (menu) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const handleDropdownEnter = (menuName) => {
    // Clear any pending timeout for this menu
    if (dropdownTimeouts.current[menuName]) {
      clearTimeout(dropdownTimeouts.current[menuName]);
      delete dropdownTimeouts.current[menuName];
    }
    setActiveDropdown(menuName);
  };

  const handleDropdownLeave = (menuName) => {
    // Set a timeout to close the dropdown after a short delay
    dropdownTimeouts.current[menuName] = setTimeout(() => {
      setActiveDropdown(null);
      delete dropdownTimeouts.current[menuName];
    }, 150); // 150ms delay for better UX
  };

  // Navigation structure derived from gloomap.xml
  const navItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
      to: '/dashboard'
    },
    {
      name: "Services",
      icon: <Briefcase className="w-4 h-4" />,
      dropdown: [
        {
          name: "Fee Management",
          icon: <CreditCard className="w-4 h-4" />,
          to: '/services/fee-management',
          submenu: [
            { name: "Create", icon: <PenTool className="w-3 h-3" />, to: '/services/fee-management/create' },
            { name: "Collect", icon: <DollarSign className="w-3 h-3" />, to: '/services/fee-management/collect' },
            { name: "Modify", icon: <Edit className="w-3 h-3" />, to: '/services/fee-management/modify' },
          ],
        },
        {
          name: "Payrolls",
          icon: <Clock className="w-4 h-4" />,
          to: '/services/payrolls',
          submenu: [
            { name: "Generate", icon: <Download className="w-3 h-3" />, to: '/services/payrolls/generate' },
            { name: "Process", icon: <Settings className="w-3 h-3" />, to: '/services/payrolls/process' }
          ],
        },
        {
          name: "Non Teaching Staff",
          icon: <Users className="w-4 h-4" />,
          to: '/services/non-teaching-staff',
          submenu: [
            { name: "Data updation", icon: <Edit className="w-3 h-3" />, to: '/services/non-teaching-staff/update' },
            { name: "Data deletion", icon: <Trash2 className="w-3 h-3" />, to: '/services/non-teaching-staff/delete' }
          ],
        },
        {
          name: "Students",
          icon: <GraduationCap className="w-4 h-4" />,
          to: '/services/students',
          submenu: [
            { name: "Details updation", icon: <Edit className="w-3 h-3" />, to: '/services/students/update' },
            { name: "Data deletion", icon: <Trash2 className="w-3 h-3" />, to: '/services/students/delete' }
          ],
        },
        {
          name: "Faculty",
          icon: <Users className="w-4 h-4" />,
          to: '/services/faculty',
          submenu: [
            { name: "Profile Updation", icon: <Edit className="w-3 h-3" />, to: '/services/faculty/update' },
            { name: "Profile Deletion", icon: <Trash2 className="w-3 h-3" />, to: '/services/faculty/delete' }
          ],
        },
      ],
    },
    {
      name: "Coursework",
      icon: <BookOpen className="w-4 h-4" />,
      dropdown: [
        { name: "Create course", icon: <PenTool className="w-4 h-4" />, to: '/coursework/create-course' },
        { name: "Assign classes", icon: <Users className="w-4 h-4" />, to: '/coursework/assign-classes' },
        { name: "Create Exam", icon: <FileText className="w-4 h-4" />, to: '/coursework/create-exam' },
        {
          name: "Create Activity",
          icon: <AlertCircle className="w-4 h-4" />,
          to: '/coursework/create-activity',
          submenu: [
            { name: "Create Activity", icon: <Settings className="w-3 h-3" />, to: '/coursework/create-activity/new' },
            { name: "Assign Faculty", icon: <Users className="w-3 h-3" />, to: '/coursework/create-activity/assign-faculty' },
            { name: "Assign Students", icon: <Users className="w-3 h-3" />, to: '/coursework/create-activity/assign-students' },
            { name: "Manage Activities", icon: <Settings className="w-3 h-3" />, to: '/coursework/create-activity/manage' }          
          ],
        },
        {
          name: "Create Class",
          icon: <BookOpen className="w-4 h-4" />,
          to: '/coursework/create-class',
          submenu: [
            { name: "Create Class", icon: <FileText className="w-3 h-3" />, to: '/coursework/create-class/new' },
            { name: "Create Section", icon: <FileText className="w-3 h-3"/>, to: '/coursework/create-class/section' },
            { name: "Assign Teachers", icon: <Users className="w-3 h-3"/>, to: '/coursework/create-class/assign-teachers' },
            { name: "Add Students", icon: <Users className="w-3 h-3"/>, to: '/coursework/create-class/add-students' },
            { name: "Modify Class", icon: <Edit className="w-3 h-3"/>, to: '/coursework/create-class/modify' }
          ],
        },
      ],
    },
    {
      name: "Documents",
      icon: <FileText className="w-4 h-4" />,
      dropdown: [
        { name: "Raise deficiency", icon: <AlertCircle className="w-4 h-4" />, to: '/documents/raise-deficiency' },
        { name: "Withdraw document", icon: <Download className="w-4 h-4" />, to: '/documents/withdraw' },
        { name: "Modify document", icon: <Edit className="w-4 h-4" />, to: '/documents/modify' },
        { name: "Upload document", icon: <Upload className="w-4 h-4" />, to: '/documents/upload' },
      ],
    },
    {
      name: "Grades",
      icon: <GraduationCap className="w-4 h-4" />,
      to: '/grades',
    },
    {
      name: "Page Services",
      icon: <Settings className="w-4 h-4" />,
      dropdown: [
        { name: "Accept Recruitment", icon: <UserPlus className="w-4 h-4" />, to: '/page-services/recruitment' },
        { name: "Accept Admissions", icon: <CheckCircle className="w-4 h-4" />, to: '/page-services/admissions' },
        { name: "Issue Notification", icon: <Bell className="w-4 h-4" />, to: '/page-services/notifications' },
        { name: "Send Email", icon: <Mail className="w-4 h-4" />, to: '/page-services/email' },
        { name: "Send SMS", icon: <MessageSquare className="w-4 h-4" />, to: '/page-services/sms' },
      ],
    },
  ];

  const renderDropdown = (items, level = 0) => {
    return (
      <div
        className={`absolute left-0 mt-2 w-56 rounded-xl bg-white dark:bg-gray-800/95 backdrop-blur-lg shadow-xl border border-gray-200 dark:border-gray-700/50 py-2 z-50 transition-all duration-200 ${
          level > 0 ? "left-full top-0 ml-2" : ""
        }`}
      >
        {items.map((item, index) => (
          <div key={index} className="relative group">
            <NavLink
              to={item.to || '#'}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer transition-colors duration-150 ${
                  isActive ? 'bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400' : ''
                }`
              }
            >
              <div className="flex items-center gap-3">
                <span className="text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                  {item.icon}
                </span>
                <span className="font-medium">{item.name}</span>
              </div>
              {item.submenu && (
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400" />
              )}
            </NavLink>
            {item.submenu && (
              <div className="absolute left-full top-0 ml-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {renderDropdown(item.submenu, level + 1)}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  // NavLink styling function
  const getNavLinkClass = ({ isActive }) => {
    return `flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${
      isActive 
        ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/30' 
        : 'text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/30'
    }`;
  };

  return (
    <nav ref={navbarRef} className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and brand */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-lg">
              A
            </div>
            <span className="font-semibold text-xl bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-100 dark:to-gray-400 bg-clip-text text-transparent">
              Acadostud
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => item.dropdown && handleDropdownEnter(item.name)}
                onMouseLeave={() => item.dropdown && handleDropdownLeave(item.name)}
              >
                {item.dropdown ? (
                  <div className={getNavLinkClass({ isActive: false })}>
                    <span className="text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 transition-colors">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                  </div>
                ) : (
                  <NavLink
                    to={item.to}
                    className={getNavLinkClass}
                  >
                    <span className="text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 transition-colors">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </NavLink>
                )}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute left-0 mt-1">
                    {renderDropdown(item.dropdown)}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* User Profile Menu */}
            <div className="relative" ref={profileMenuRef}>
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-indigo-50/50 dark:hover:bg-indigo-900/30 transition-all duration-200"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                  JD
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Profile Dropdown */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white dark:bg-gray-800/95 backdrop-blur-lg shadow-xl border border-gray-200 dark:border-gray-700/50 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">John Doe</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">john.doe@acadostud.com</p>
                  </div>
                  
                  <NavLink to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-150">
                    <User className="w-4 h-4" />
                    <span>Profile Settings</span>
                  </NavLink>
                  
                  <NavLink to="/account-settings" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-150">
                    <Settings className="w-4 h-4" />
                    <span>Account Settings</span>
                  </NavLink>
                  
                  <NavLink to="/help" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-150">
                    <HelpCircle className="w-4 h-4" />
                    <span>Help & Support</span>
                  </NavLink>
                  
                  <div className="border-t border-gray-100 dark:border-gray-700 my-2"></div>
                  
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 transition-colors duration-150">
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-indigo-50/50 dark:hover:bg-indigo-900/30 transition-all duration-200"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 inset-x-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-800/50 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="py-4">
            {navItems.map((item, index) => (
              <div key={index} className="px-4">
                {item.dropdown ? (
                  <>
                    <div
                      onClick={() => toggleDropdown(item.name)}
                      className="flex items-center justify-between py-3 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer border-b border-gray-100 dark:border-gray-800"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-gray-400 dark:text-gray-500">{item.icon}</span>
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openDropdowns[item.name] ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                    {openDropdowns[item.name] && (
                      <div className="pl-6 py-2 space-y-2 bg-gray-50/50 dark:bg-gray-800/50 rounded-lg mt-1">
                        {item.dropdown.map((subItem, subIndex) => (
                          <div key={subIndex}>
                            {subItem.submenu ? (
                              <>
                                <div
                                  onClick={() => toggleDropdown(`${item.name}-${subItem.name}`)}
                                  className="flex items-center justify-between py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="text-gray-400 dark:text-gray-500">{subItem.icon}</span>
                                    <span>{subItem.name}</span>
                                  </div>
                                  <ChevronDown
                                    className={`w-3 h-3 transition-transform duration-200 ${
                                      openDropdowns[`${item.name}-${subItem.name}`] ? "rotate-180" : ""
                                    }`}
                                  />
                                </div>
                                {openDropdowns[`${item.name}-${subItem.name}`] && (
                                  <div className="pl-6 py-1 space-y-1">
                                    {subItem.submenu.map((thirdItem, thirdIndex) => (
                                      <NavLink
                                        key={thirdIndex}
                                        to={thirdItem.to}
                                        className={({ isActive }) =>
                                          `flex items-center gap-3 py-2 text-xs cursor-pointer ${
                                            isActive 
                                              ? 'text-indigo-600 dark:text-indigo-400' 
                                              : 'text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400'
                                          }`
                                        }
                                        onClick={() => setIsMobileMenuOpen(false)}
                                      >
                                        <span className="text-gray-400 dark:text-gray-500">{thirdItem.icon}</span>
                                        <span>{thirdItem.name}</span>
                                      </NavLink>
                                    ))}
                                  </div>
                                )}
                              </>
                            ) : (
                              <NavLink
                                to={subItem.to}
                                className={({ isActive }) =>
                                  `flex items-center gap-3 py-2 text-sm cursor-pointer ${
                                    isActive 
                                      ? 'text-indigo-600 dark:text-indigo-400' 
                                      : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400'
                                  }`
                                }
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <span className="text-gray-400 dark:text-gray-500">{subItem.icon}</span>
                                <span>{subItem.name}</span>
                              </NavLink>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 py-3 border-b border-gray-100 dark:border-gray-800 cursor-pointer ${
                        isActive 
                          ? 'text-indigo-600 dark:text-indigo-400' 
                          : 'text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400'
                      }`
                    }
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="text-gray-400 dark:text-gray-500">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                  </NavLink>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
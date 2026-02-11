import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dice5, 
  GraduationCap, 
  Eye, 
  Trophy, 
  Users, 
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  Zap,
  Bot,
  Gamepad2,
  BookOpen,
  Target,
  ScrollText,
  Play,
  Video,
  Settings,
  HelpCircle,
  Globe,
  Menu,
  X,
  Bone
} from 'lucide-react';

const navItems = [
  {
    id: 'play',
    label: 'PLAY',
    icon: Dice5,
    page: 'Play',
    subItems: [
      { label: 'Lobby', icon: Users, page: 'Lobby' },
      { label: 'Quick match', icon: Zap, page: 'QuickMatch' },
      { label: 'Play friend', icon: Users, page: 'PlayFriend' },
      { label: 'Vs Celebs', icon: Users, page: 'VsCelebs' },
      { label: 'Tournaments', icon: Trophy, page: 'Tournaments' },
    ]
  },
  {
    id: 'learn',
    label: 'LEARN',
    icon: GraduationCap,
    page: 'Learn',
    subItems: [
      { label: 'Rules', icon: ScrollText, page: 'Rules' },
      { label: 'Tutorials', icon: BookOpen, page: 'Tutorials' },
      { label: 'Puzzles', icon: Target, page: 'Puzzles' },
      { label: 'Play coaches', icon: Users, page: 'PlayCoaches' },
      { label: 'Lessons', icon: BookOpen, page: 'Lessons' },
    ]
  },
  {
    id: 'watch',
    label: 'WATCH',
    icon: Eye,
    page: 'Watch',
    subItems: [
      { label: 'Live games', icon: Play, page: 'LiveGames' },
      { label: 'Videos', icon: Video, page: 'Videos' },
      { label: 'Streamers', icon: Users, page: 'Streamers' },
    ]
  },
  {
    id: 'social',
    label: 'SOCIAL',
    icon: Users,
    page: 'Social',
    subItems: [
      { label: 'Friends', icon: Users, page: 'Friends' },
      { label: 'Clubs', icon: Users, page: 'Clubs' },
      { label: 'Members', icon: Users, page: 'Members' },
      { label: 'Forum', icon: ScrollText, page: 'Forum' },
      { label: 'News', icon: ScrollText, page: 'News' },
    ]
  },
  {
    id: 'shop',
    label: 'SHOP',
    icon: MoreHorizontal,
    page: 'Shop',
    subItems: null
  },
];

export default function Sidebar({ currentPage }) {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [hoveredSubItem, setHoveredSubItem] = useState(null);
  const [activeSubNav, setActiveSubNav] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [isHoveringNav, setIsHoveringNav] = useState(false);
  const [isHoveringSubNav, setIsHoveringSubNav] = useState(false);
  const [showProfileSubNav, setShowProfileSubNav] = useState(false);
  const [hoveredProfile, setHoveredProfile] = useState(false);
  const [showBonesSubNav, setShowBonesSubNav] = useState(false);
  const [hoveredBones, setHoveredBones] = useState(false);
  const timeoutRef = useRef(null);
  const subNavTimeoutRef = useRef(null);

  const isActive = (page) => currentPage === page;

    // Check if any subnav item is active for a parent
    const hasActiveSubItem = (item) => {
      if (!item.subItems) return false;
      return item.subItems.some(subItem => isActive(subItem.page));
    };

    // Determine which subnav to show
    const getActiveSubNav = () => {
      if (hoveredBones || showBonesSubNav) return 'bones';
      if (hoveredProfile || showProfileSubNav) return 'profile';
      const hovered = navItems.find(item => item.id === hoveredItem);
      if (hoveredItem && hovered?.subItems) return hoveredItem;
      if (activeSubNav) return activeSubNav;
      return null;
    };

    const currentSubNav = getActiveSubNav();
    const subNavItems = currentSubNav === 'bones'
      ? [
          { label: 'Get More Bones', page: 'GetMoreBones' },
          { label: 'Balance', page: 'Balance' },
          { label: 'History', page: 'History' }
        ]
      : currentSubNav === 'profile' 
      ? [
          { label: 'Profile', page: 'Profile' },
          { label: 'Plan', page: 'Plan' },
          { label: 'Statistics', page: 'Statistics' }
        ]
      : navItems.find(item => item.id === currentSubNav)?.subItems;

  // Auto-collapse main nav after 3 seconds when mouse leaves nav area
  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (!isHoveringNav && !isHoveringSubNav && !collapsed) {
      timeoutRef.current = setTimeout(() => {
        setCollapsed(true);
      }, 3000);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isHoveringNav, isHoveringSubNav, collapsed]);

  // Auto-collapse after 3 seconds when page changes
  useEffect(() => {
    if (!currentPage) return;

    const pageTimer = setTimeout(() => {
      setCollapsed(true);
    }, 3000);

    return () => {
      clearTimeout(pageTimer);
    };
  }, [currentPage]);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-sidebar p-2 rounded-lg border border-white/10"
      >
        {mobileMenuOpen ? (
          <X className="w-6 h-6 text-bone-100" />
        ) : (
          <Menu className="w-6 h-6 text-bone-100" />
        )}
      </button>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Navigation */}
      <aside 
        className={`
          fixed w-full flex flex-col z-50
          transition-all duration-300 lg:translate-x-0
          ${mobileMenuOpen ? 'translate-x-0 left-0 top-0 h-screen border-r border-white/5 bg-[#09090b]' : '-translate-x-full'}
          ${collapsed ? 'lg:w-[76px]' : 'lg:w-[240px]'}
          lg:left-8 lg:top-8 lg:h-[calc(100vh-64px)] lg:rounded-2xl lg:border lg:border-[#484848] lg:backdrop-blur-md lg:bg-[rgba(255,255,255,0.1)] lg:shadow-2xl
        `}
        onMouseEnter={() => {
          setCollapsed(false);
          setIsHoveringNav(true);
          if (subNavTimeoutRef.current) {
            clearTimeout(subNavTimeoutRef.current);
          }
        }}
        onMouseLeave={() => {
          setIsHoveringNav(false);
          if (subNavTimeoutRef.current) {
            clearTimeout(subNavTimeoutRef.current);
          }
          subNavTimeoutRef.current = setTimeout(() => {
            if (!isHoveringSubNav) {
              setActiveSubNav(null);
              setHoveredItem(null);
            }
          }, 500);
        }}
      >
        {/* Logo and Close Button */}
        <div className={`border-b border-white/10 flex items-center justify-center relative overflow-hidden transition-all duration-300 lg:h-[112px] ${collapsed ? 'lg:p-4' : 'lg:py-6 lg:px-4'} p-4`}>
          <Link to={createPageUrl('Home')} onClick={() => setMobileMenuOpen(false)} className="relative w-full flex items-center justify-center lg:h-full">
            {/* Type text - positioned behind, bones sits in middle */}
            <motion.img
              key="type-text"
              initial={false}
              animate={{
                opacity: collapsed ? 0 : 1,
                height: collapsed ? '48px' : '80px',
              }}
              transition={{ duration: 0.5 }}
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/697285360cef161ecb97cfa0/201646483_type_only.png"
              alt="Bone Club"
              className="hidden lg:block object-contain absolute inset-0 m-auto w-[calc(100%-16px)]"
              style={{ willChange: 'opacity, height' }}
            />
            
            {/* Bones logo - always present, centered on top */}
            <motion.svg
              key="bones-logo"
              initial={false}
              animate={{
                height: collapsed ? '64px' : '80px',
                width: collapsed ? '64px' : '80px',
                opacity: collapsed ? 1 : 0.8,
              }}
              transition={{ duration: 0.5 }}
              viewBox="0 0 420 516.5"
              className="hidden lg:block object-contain relative z-10"
              style={{ willChange: 'height, width, opacity' }}
            >
              <defs>
                <style>{`.st1 { fill: #e5e4cd; } .st2 { fill: #f26222; } .st3 { fill: #008181; } .st4 { fill: #f2f8f8; } .st5 { fill: #6c3b17; }`}</style>
                <clipPath id="clippath"><rect x="138" y="315.7" width="149.5" height="112.1"/></clipPath>
              </defs>
              <path className="st1" d="M305.9,306.9c-.3-3.7-1-7.1-1.3-10.2l-6.1,2.1c-28.9,8.8-55.8,17.3-66.3,19.3-6.8,1.3-12.9,2.1-18.7,2.4-6.1-.3-11.9-1-18.7-2.4-10.9-2.1-37.4-10.2-66.3-19.3l-6.1-2.1c-.3,3-1,6.7-1.3,10.2-4.1,26.8-3.1,32.6-2.1,33.9,1.3,1.3,6.4,6.4,12.3,12.2,12.3,11.8,28.5,28.1,31.3,34.3,3.7,9.1,16,44.4,18.4,51.5,4.1,12.9,9.2,21.4,14.3,24.7l1,.7c3.7,2.7,9.2,6.4,17.3,6.7,8.2-.7,13.3-4,17.3-6.7l1-.7c5.1-3.4,9.9-11.8,14.3-24.7,2.4-7.5,14.6-42.7,18.4-51.5,2.7-6.1,19.4-22.4,31.3-34.3,6.1-5.8,10.9-10.5,12.3-12.2,1-1.1,1.7-7.1-2.1-33.9ZM212,350.6c.3-.3,1-1,1-1,.3,0,1,.3,1,1,0,0,17.3,31.6,11.2,37.3-4.4,4.4-9.9-.3-12.3-2.7-2.4,2.7-7.5,7.1-12.3,2.7-6.3-6.1,11.3-37.3,11.3-37.3ZM163,354.3c-13.6,0-24.5-10.9-24.5-24.4s1.4-10.2,3.7-13.9v-.3c18.1,5.8,35.7,11.2,45.3,13.6v.7c0,13.2-10.9,24.4-24.5,24.4ZM244.9,424.2c-2.7.7-5.1,1-7.5,1.7h-1.7c-3.1.3-5.8.7-8.5,1h-1.7c-3.4.7-6.8.7-10.6.7h-3.1c-3.4,0-6.4,0-9.6-.3h-1.7c-3.1-.3-6.1-.7-8.8-1.3h-1.4c-2.7-.3-5.4-1-7.8-1.3v-4.1c0-1.3.3-3,.3-4.4,2.1,0,4.4.3,6.8.7h2.1c2.7.3,5.4.7,8.2.7h15c3.7-.3,7.2-.3,10.6-.3h2.1c2.7,0,5.4-.3,8.2-.3h1.7c2.4-.3,4.8-.7,7.2-.7.3,1.3.3,4.4.3,4.4v3.7h0ZM263.7,354.3c-13.6,0-24.5-10.9-24.5-24.4v-.7h-.3c10.2-2.7,27.5-8.1,45.3-13.6,2.7,3.7,4.1,8.5,4.1,14.2,0,13.6-11,24.4-24.6,24.4Z"/>
              <path className="st3" d="M308.5,300.8c10.5-2.7,38.3-9.9,58.7-18.7h.3c8.5-3.7,15.3-8.2,20.4-12.6,0,0,0-.7.3-.7,1-.7,1.7-1.7,2.4-2.7.7-.7,1-1.7,1.3-2.7,2.4-6.4.7-14.9-11.2-17.3-20.4-3.7-58.3,10.6-76.7,18.4l-2.1,1-11.5,4.8c-64.5,32.7-133.7,11.5-160.8-1.3,0,0-.7,0-1-.3l-3.4-1.3-4-1.4c-18.3-7.8-56-23.5-76-19.7-11.9,2.4-13.6,10.6-11.5,16.7,0,0,1,2.4,1.3,3.4.7,1,1.7,2.1,2.4,2.7h.7c4.8,4.8,11.5,8.8,20,12.6,0,0,55.3,17.7,55,17.7-12.2-3.7-35.6-13.3-53.6-21.1-5.1-2.4-9.1-4.4-12.6-6.4h1.7c5.8,0,13.9,0,25.1,3.1,8.5,2.1,28.1,8.2,46.5,13.6l2.4.7h1s.7,0,1.4.3c.3,0,.7,0,1.3.3,1,0,2.1.7,3.4,1,2.1.7,3.7,1,5.8,1.7,21.7,6.8,43.4,13.6,55.3,16.3,1.7.3,3,.7,4.4,1,6.8,1.3,12.9,2.1,18,2.4,5.1-.3,11.2-1,18-2.4,1.3,0,3.4-.7,5.4-1.3,12.2-3.1,33.6-9.9,55.3-16.3,1.7-.3,3-1,4.8-1.4,1,0,2.1-.7,2.7-1,.3,0,.7,0,1.3-.3.3,0,.7,0,1.3-.3.7,0,1-.3,1.7-.7l3-.7c18.3-5.4,38.7-10.2,46.8-12.3,11.2-2.7,19-2.7,25.1-3.1h1.7c-3.4,2.1-7.8,4-12.6,6.1h-.3c-19.7,8.5-48.5,19.1-59.1,21.8v.7"/>
              <path className="st2" d="M307.9,197.1c1.4-2.4,2.7-6.1-2.7-6.5h.7-4.8c-13.9-.7-54.1-2.4-86.7-2.1h-6.8c-32.6-.3-72.8,1.3-86.7,2.1h-4.8c-5.1.3-4,4.5-2.7,6.5,1.4,2.4,6.8,56.5,3.1,62,.3,0,1,0,1.4.3,1.7.3,3.1,1,4,1.4,12.6,3.7,23.2,7.9,35,10.9,14.3,3.7,30.3,6.1,53.7,6.1s39.4-2.4,53.7-6.1c11.9-3.1,22.8-7.2,35-10.9,1-.3,2.7-.7,4.1-1.4.3,0,1,0,1.3-.3-4.1-5.5,1.7-59.5,3.1-62Z"/>
              <path className="st3" d="M303.1,159l8.7-62.1,4-24.8c8.5-25.1,5.1-27.5-6.8-30.2-43.8-9.5-83.2-10.2-101.5-10.2s-57.7.7-101.5,10.2c-11.9,2.4-12.3,8.1-3.7,33.3,7.2,21.1,17,86.3,19,106.9v2.1h.3c4.8,0,10.5-.7,17-1,4.8,0,9.9-.3,15-.7,14.6-.3,28.9-.7,40.7-.7h54.3c7.5,0,14.6.3,20.7.7,10.9.3,19.3,1,23.8,1h4.1s2.1,0,2.7.3l3-24.8Z"/>
              <g clipPath="url(#clippath)">
                <g>
                  <path className="st5" d="M212.1,417.7h-12.6c-2.7,0-5.4-.3-8.2-.7h-2c-2.4-.3-4.8-.7-6.8-.7,0,1.4-.3,3.1-.3,4.4v4.1c2.4.3,5.1,1,7.8,1.4h1.4c2.7.7,5.8,1,8.8,1.4h1.7c3.1.3,6.1.3,9.5.3h3.1c3.7,0,7.1,0,10.5-.7h1.7c2.7-.3,5.4-.7,8.5-1h1.7c2.4-.7,4.8-1,7.5-1.7v-3.7s0-3.1-.3-4.4c-2.4,0-4.8.3-7.1.7h-1.7c-2.7,0-5.4.3-8.2.3h-2c-3.4,0-6.8,0-10.5.3h-2.4,0Z"/>
                  <path className="st5" d="M212.4,349.7s-.7.7-1,1c0,0-17.7,31.3-11.2,37.4,4.8,4.4,9.9,0,12.2-2.7,2.4,2.4,7.8,7.1,12.2,2.7,6.1-5.8-11.2-37.4-11.2-37.4,0-.7-.7-1-1-1Z"/>
                  <path className="st5" d="M238.4,329.3v.7c0,13.6,10.9,24.5,24.5,24.5s24.5-10.9,24.5-24.5-1.4-10.5-4.1-14.3c-17.7,5.4-35,10.9-45.2,13.6h.3Z"/>
                  <path className="st5" d="M141.7,316c-2.4,3.7-3.7,8.5-3.7,13.9,0,13.6,10.9,24.5,24.5,24.5s24.5-11.2,24.5-24.5v-.7c-9.5-2.4-27.2-7.8-45.2-13.6v.3Z"/>
                </g>
              </g>
              <path className="st4" d="M281.2,74.2c8.1,29.2,16,84-4,108.5-2.3-.1-4.8-.2-7.5-.3-6.2-.3-13.3-.7-20.8-.7h-8.2c-1.9-24.2,22.8-76.3,40.4-107.5Z"/>
            </motion.svg>
            
            {/* Mobile logo - always large */}
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6967d4a34256e187cdad387d/0fef9eac7_Frame4.png"
              alt="Backgammon Logo" 
              className="w-48 h-auto object-contain lg:hidden"
            />
          </Link>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden text-bone-100 p-2 absolute right-2"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className={`flex-1 pt-4 px-12 overflow-y-auto ${collapsed ? 'lg:px-0' : 'lg:px-4'}`} style={{ perspective: '1000px' }}>
          <ul>
            {navItems.map((item) => {
              const hasSubItems = item.subItems && item.subItems.length > 0;
              const isItemActive = isActive(item.page) || hasActiveSubItem(item);
              
              return (
                <li 
                  key={item.id}
                  onMouseEnter={() => {
                    setHoveredItem(item.id);
                    setShowProfileSubNav(false);
                    setHoveredProfile(false);
                    if (subNavTimeoutRef.current) {
                      clearTimeout(subNavTimeoutRef.current);
                    }
                  }}
                  onMouseLeave={() => {
                    if (!hasSubItems) {
                      setHoveredItem(null);
                    }
                  }}
                  onClick={() => {
                    if (hasSubItems) {
                      setActiveSubNav(activeSubNav === item.id ? null : item.id);
                    } else {
                      setMobileMenuOpen(false);
                    }
                  }}
                >
                  <div
                    className={`
                      flex items-center justify-between h-12 cursor-pointer
                      transition-all duration-200 relative
                      ${collapsed ? 'lg:justify-center lg:px-0' : 'px-4'}
                      ${isItemActive ? 'text-white' : 'text-bone-300 hover:text-white'}
                    `}
                  >
                    {!collapsed && isItemActive && (
                      <div className="hidden lg:block absolute top-1 left-0 right-0 bottom-1 bg-[rgba(106,108,112,0.4)] rounded-2xl border border-[#8e9094] -z-10"></div>
                    )}
                    {!collapsed && !isItemActive && hoveredItem === item.id && (
                      <div className="hidden lg:block absolute top-1 left-0 right-0 bottom-1 bg-[rgba(58,58,58,0.4)] rounded-2xl border border-[rgba(72,72,72,0.8)] -z-10 transition-all duration-200"></div>
                    )}
                    {collapsed && !isItemActive && hoveredItem === item.id && (
                      <div className="hidden lg:block absolute inset-0 bg-[rgba(58,58,58,0.4)] rounded-2xl border border-[rgba(72,72,72,0.8)] -z-10 transition-all duration-200"></div>
                    )}
                    <div className={`flex items-center gap-3 relative z-10`}>
                    {item.page && !hasSubItems ? (
                      <Link 
                        to={createPageUrl(item.page)} 
                        className={`flex items-center flex-1 h-12 ${collapsed ? 'lg:justify-center lg:gap-0' : 'gap-3'}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className={`p-2 rounded-2xl transition-all duration-200 ${isItemActive && collapsed ? 'bg-[rgba(106,108,112,0.4)] border border-[#8e9094]' : ''}`}>
                           <item.icon className={`w-6 h-6 ${isItemActive ? 'text-white' : 'text-bone-500'} ${hoveredItem === item.id ? 'animate-icon-rotate' : ''}`} strokeWidth={1.5} />
                         </div>
                         <span className={`font-medium text-sm ${collapsed ? 'lg:hidden' : ''}`}>{item.label}</span>
                       </Link>
                     ) : (
                       <div className={`flex items-center flex-1 h-12 ${collapsed ? 'lg:justify-center lg:gap-0' : 'gap-3'}`}>
                         <div className={`p-2 rounded-2xl transition-all duration-200 ${isItemActive && collapsed ? 'bg-[rgba(106,108,112,0.4)] border border-[#8e9094]' : ''}`}>
                           <item.icon className={`w-6 h-6 ${isItemActive ? 'text-white' : 'text-bone-500'} ${hoveredItem === item.id ? 'animate-icon-rotate' : ''}`} strokeWidth={1.5} />
                         </div>
                         <span className={`font-medium text-sm ${collapsed ? 'lg:hidden' : ''}`}>{item.label}</span>
                       </div>
                     )}
                    
                    {hasSubItems && (
                      <ChevronRight className={`w-4 h-4 text-bone-400 transition-transform ${
                        activeSubNav === item.id ? 'rotate-90' : ''
                      } ${collapsed ? 'lg:hidden' : ''}`} />
                    )}
                    </div>
                    </div>
                  
                  {/* Expanded Sub Items on Mobile */}
                  {hasSubItems && activeSubNav === item.id && (
                    <ul className="bg-teal-900/50 lg:hidden">
                      {item.subItems.map((subItem) => (
                        <li key={subItem.page}>
                          <Link
                            to={createPageUrl(subItem.page)}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`
                              flex items-center gap-3 py-3 pl-16 pr-4
                              transition-all duration-200
                              ${isActive(subItem.page) 
                                ? 'bg-orange-500/20 text-orange-400' 
                                : 'text-bone-300 hover:bg-white/5 hover:text-bone-100'}
                            `}
                            >
                            <span className="text-sm">{subItem.label}</span>
                            </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom section */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <div 
            className={`flex items-center gap-3 w-full px-2 py-2 cursor-pointer transition-all duration-200 relative ${collapsed ? 'lg:justify-center' : ''}`}
            onMouseEnter={() => {
              setHoveredProfile(true);
              setShowProfileSubNav(true);
              setHoveredBones(false);
              setShowBonesSubNav(false);
              setHoveredItem(null);
              setActiveSubNav(null);
              if (subNavTimeoutRef.current) {
                clearTimeout(subNavTimeoutRef.current);
              }
            }}
            onMouseLeave={() => {
              setHoveredProfile(false);
              if (subNavTimeoutRef.current) {
                clearTimeout(subNavTimeoutRef.current);
              }
              subNavTimeoutRef.current = setTimeout(() => {
                if (!isHoveringSubNav) {
                  setShowProfileSubNav(false);
                }
              }, 500);
            }}
            onClick={() => setShowProfileSubNav(!showProfileSubNav)}
          >
            {!collapsed && (isActive('Profile') || isActive('Plan') || isActive('Statistics') || isActive('GetMoreBones') || isActive('Balance') || isActive('History')) && (
              <div className="hidden lg:block absolute top-1 left-0 right-0 bottom-1 bg-[rgba(106,108,112,0.4)] rounded-2xl border border-[#8e9094] -z-10"></div>
            )}
            {!collapsed && hoveredProfile && !(isActive('Profile') || isActive('Plan') || isActive('Statistics') || isActive('GetMoreBones') || isActive('Balance') || isActive('History')) && (
              <div className="hidden lg:block absolute top-1 left-0 right-0 bottom-1 bg-[rgba(58,58,58,0.4)] rounded-2xl border border-[rgba(72,72,72,0.8)] -z-10 transition-all duration-200"></div>
            )}
            <div className="w-12 h-12 flex-shrink-0">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6967d4a34256e187cdad387d/91a33e26f_skull_13.png" 
                alt="Profile" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className={`text-bone-100 font-medium text-sm ${collapsed ? 'lg:hidden' : ''}`}>Yuggybear</span>
          </div>
          <div 
            className={`flex items-center justify-between h-12 cursor-pointer transition-all duration-200 relative ${collapsed ? 'lg:justify-center lg:px-0' : 'px-4'}`}
            onMouseEnter={() => {
              setHoveredBones(true);
              setShowBonesSubNav(true);
              setHoveredProfile(false);
              setShowProfileSubNav(false);
              setHoveredItem(null);
              setActiveSubNav(null);
              if (subNavTimeoutRef.current) {
                clearTimeout(subNavTimeoutRef.current);
              }
            }}
            onMouseLeave={() => {
              setHoveredBones(false);
              if (subNavTimeoutRef.current) {
                clearTimeout(subNavTimeoutRef.current);
              }
              subNavTimeoutRef.current = setTimeout(() => {
                if (!isHoveringSubNav) {
                  setShowBonesSubNav(false);
                }
              }, 500);
            }}
            onClick={() => setShowBonesSubNav(!showBonesSubNav)}
          >
            {!collapsed && (isActive('GetMoreBones') || isActive('Balance') || isActive('History')) && (
              <div className="hidden lg:block absolute top-1 left-0 right-0 bottom-1 bg-[rgba(106,108,112,0.4)] rounded-2xl border border-[#8e9094] -z-10"></div>
            )}
            {!collapsed && hoveredBones && !(isActive('GetMoreBones') || isActive('Balance') || isActive('History')) && (
              <div className="hidden lg:block absolute top-1 left-0 right-0 bottom-1 bg-[rgba(58,58,58,0.4)] rounded-2xl border border-[rgba(72,72,72,0.8)] -z-10 transition-all duration-200"></div>
            )}
            {collapsed && !isActive('GetMoreBones') && !isActive('Balance') && !isActive('History') && hoveredBones && (
              <div className="hidden lg:block absolute inset-0 bg-[rgba(58,58,58,0.4)] rounded-2xl border border-[rgba(72,72,72,0.8)] -z-10 transition-all duration-200"></div>
            )}
            <div className={`flex items-center relative z-10 ${collapsed ? 'lg:justify-center lg:gap-0' : 'gap-3'}`}>
              <div className={`p-2 rounded-2xl transition-all duration-200 ${(isActive('GetMoreBones') || isActive('Balance') || isActive('History')) && collapsed ? 'bg-[rgba(106,108,112,0.4)] border border-[#8e9094]' : ''}`}>
                <Bone className="w-6 h-6 text-orange-500" />
              </div>
              <span className={`text-orange-500 font-semibold text-sm ${collapsed ? 'lg:hidden' : ''}`}>1,250</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Sub Navigation Panel - Desktop Only */}
      <AnimatePresence>
        {subNavItems && !collapsed && (
          <motion.aside
            key="subnav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className={`hidden lg:flex fixed h-auto max-h-[calc(100vh-80px)] w-[240px] backdrop-blur-md bg-[rgba(255,255,255,0.1)] flex-col z-40 border-2 border-[#484848] rounded-2xl shadow-2xl ${collapsed ? 'left-[136px]' : 'left-[288px]'}`}
            style={{ 
              top: (currentSubNav === 'profile' || currentSubNav === 'bones') 
                ? 'auto' 
                : `${(collapsed ? 88 : 112) + 16 + navItems.findIndex(item => item.id === currentSubNav) * 48 + 16}px`,
              bottom: (currentSubNav === 'profile' || currentSubNav === 'bones') ? '32px' : 'auto'
            }}
            onMouseEnter={() => {
              if (currentSubNav === 'bones') {
                setShowBonesSubNav(true);
              } else if (currentSubNav === 'profile') {
                setShowProfileSubNav(true);
              } else {
                setHoveredItem(currentSubNav);
              }
              setIsHoveringSubNav(true);
              if (subNavTimeoutRef.current) {
                clearTimeout(subNavTimeoutRef.current);
              }
            }}
            onMouseLeave={() => {
              setIsHoveringSubNav(false);
              if (subNavTimeoutRef.current) {
                clearTimeout(subNavTimeoutRef.current);
              }
              subNavTimeoutRef.current = setTimeout(() => {
                if (!isHoveringNav) {
                  if (currentSubNav === 'bones') {
                    setShowBonesSubNav(false);
                    setHoveredBones(false);
                  } else if (currentSubNav === 'profile') {
                    setShowProfileSubNav(false);
                    setHoveredProfile(false);
                  } else {
                    setHoveredItem(null);
                    setActiveSubNav(null);
                  }
                }
              }, 500);
            }}
            >
            <div className="flex-1 overflow-y-auto py-4">
              <ul>
              {subNavItems.map((subItem) => (
                <li 
                  key={subItem.page} 
                  className="px-4"
                  onMouseEnter={() => setHoveredSubItem(subItem.page)}
                  onMouseLeave={() => setHoveredSubItem(null)}
                >
                  <Link
                    to={createPageUrl(subItem.page)}
                    className={`
                      flex items-center px-4 rounded-2xl h-12
                      transition-all duration-200 relative
                      ${isActive(subItem.page) ? 'text-white' : 'text-bone-300 hover:text-white'}
                    `}
                    >
                    {isActive(subItem.page) && (
                      <div className="absolute top-1 left-0 right-0 bottom-1 bg-[rgba(106,108,112,0.4)] rounded-2xl border border-[#8e9094] -z-10"></div>
                    )}
                    {!isActive(subItem.page) && hoveredSubItem === subItem.page && (
                      <div className="absolute top-1 left-0 right-0 bottom-1 bg-[rgba(58,58,58,0.4)] rounded-2xl border border-[rgba(72,72,72,0.8)] -z-10"></div>
                    )}
                    <span className="text-sm font-medium uppercase pl-2.5">{subItem.label}</span>
                    </Link>
                </li>
              ))}
              </ul>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
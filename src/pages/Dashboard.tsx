import React, { useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { ChatSidebar } from '../components/chat/ChatSidebar';
import { useAuth } from '../hooks/useAuth';
import clsx from 'clsx'; 
import { ThemeToggle } from '../components/core/ThemeToggle'; // ThemeToggle is used here

// --- Icon components (Unchanged) ---
const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);
const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);
const LogoutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
  </svg>
);
const SettingsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h3.75M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
  </svg>
);
// --- End of Icon components ---


const Dashboard: React.FC = () => {
  const { logout } = useAuth();
  const location = useLocation();
  
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };
  
  const isChatRoute = location.pathname.startsWith('/chat/');

  const mobileTranslate = isChatRoute ? "-translate-x-full" : "translate-x-0";
  const desktopSidebarWidth = isSidebarVisible ? "md:w-1/3 lg:w-1/4" : "md:w-0 md:p-0 md:border-r-0 md:overflow-hidden";


  return (
    // The main container must be relative for absolute positioning (mobile) and hide overflow
    <div className="flex h-screen w-screen relative overflow-hidden">
      
      {/* 1. SIDEBAR CONTAINER: Keyed on desktop width logic */}
      <div
        className={clsx(
          "h-full flex flex-col absolute inset-y-0 left-0 z-20", 
          "bg-grey-light dark:bg-night border-r border-grey-mid/20 dark:border-grey-dark",
          "transition-all duration-300 ease-in-out",
          
          "w-full max-w-[20rem] p-4", // Mobile: Always full width (max 20rem), slides based on route
          mobileTranslate,
          
          "md:relative md:translate-x-0 md:p-4", // Desktop: Resets position
          desktopSidebarWidth // Applies the collapsing width logic
        )}
      >
        <ChatSidebar /> 
      </div>

      {/* 2. CHAT WINDOW CONTAINER: The chat window expands/contracts */}
      <div
        className={clsx(
          "absolute inset-y-0 right-0 w-full flex flex-col", 
          "transition-transform duration-300 ease-in-out",
          
          mobileTranslate === "translate-x-0" 
            ? "translate-x-full"
            : "translate-x-0",
          
          "md:relative md:flex-1 md:translate-x-0"
        )}
      >
        
        {/* 3. THE TOGGLE BUTTON (CRITICAL: Needs to be outside the sidebar, but positioned relative to chat) */}
        <button
          onClick={toggleSidebar}
          className={clsx(
            "hidden md:flex absolute z-30 w-8 h-8 rounded-full", // Only show on desktop
            "bg-pure-white dark:bg-grey-dark text-night dark:text-pure-white",
            "items-center justify-center top-1/2 -translate-y-1/2", 
            "transition-all duration-300 ease-in-out",
            "hover:bg-grey-light dark:hover:bg-grey-mid border-2 border-grey-light dark:border-night",
            "-translate-x-1/2" 
          )}
          style={{ left: 0 }} 
          title={isSidebarVisible ? "Hide sidebar" : "Show sidebar"}
        >
          {isSidebarVisible ? <ArrowLeftIcon /> : <ArrowRightIcon />}
        </button>
        
        {/* TOP-RIGHT BUTTONS (Settings, Theme, Logout) */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <ThemeToggle />

          <Link 
            to="/settings"
            className="p-2 text-grey-mid hover:text-night dark:text-grey-mid dark:hover:text-pure-white"
            title="Settings"
          >
            <SettingsIcon />
          </Link>

          <button
            onClick={logout}
            className="p-2 text-grey-mid hover:text-night dark:text-grey-mid dark:hover:text-pure-white"
            title="Logout"
          >
            <LogoutIcon />
          </button>
        </div>

        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
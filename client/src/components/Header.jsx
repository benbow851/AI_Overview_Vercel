import React from 'react';

const Header = () => {
  return (
    <header className="bg-navy border-b border-smoky-cloud border-opacity-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <img 
            src="https://nerdoptimize.com/wp-content/uploads/2024/09/main-logo-negative-2048x967.png" 
            alt="NerdOptimize" 
            className="h-10 md:h-12 w-auto"
          />
          <div className="hidden md:block">
            <span className="text-smoky-cloud text-sm font-light">AI Overview Tracker</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


import React from 'react';
import { navigationItems } from '../mock';

const Header = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="dark-header">
      <div className="dark-logo">
        Qore Team
      </div>
      <nav className="dark-nav">
        {navigationItems.map((item) => (
          <button
            key={item.name}
            onClick={() => scrollToSection(item.href)}
            className="dark-nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            {item.name}
          </button>
        ))}
        <button className="btn-primary" onClick={() => scrollToSection('#contact')}>
          Get Started
        </button>
      </nav>
    </header>
  );
};

export default Header;
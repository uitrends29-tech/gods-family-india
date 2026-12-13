
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { navigationItems } from '../../data/navigation';
import '../../styles/layout/Navbar.css';

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (label) => {
    setOpenDropdown((current) =>
      current === label ? null : label
    );
  };

  return (
    <nav className="main-navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMobileOpen((current) => !current)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`navbar-menu ${mobileOpen ? 'navbar-menu-open' : ''}`}>
          {navigationItems.map((item) => (
            <div
              className="nav-item"
              key={item.label}
            >
              <div className="nav-item-main">
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                  }
                >
                  {item.label}
                </NavLink>

                {item.children && (
                  <button
                    type="button"
                    className="dropdown-toggle"
                    onClick={() => toggleDropdown(item.label)}
                    aria-label={`Toggle ${item.label} submenu`}
                    aria-expanded={openDropdown === item.label}
                  >
                    <ChevronDown size={14} />
                  </button>
                )}
              </div>

              {item.children && (
                <div
                  className={`dropdown-menu ${
                    openDropdown === item.label
                      ? 'dropdown-menu-open'
                      : ''
                  }`}
                >
                  {item.children.map((child) => (
                    <Link
                      to={child.path}
                      className="dropdown-link"
                      key={child.path}
                      onClick={closeMobileMenu}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

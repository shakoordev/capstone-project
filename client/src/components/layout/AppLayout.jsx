import { NavLink, Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <NavLink to="/" className="app-header__brand">
            <span className="app-header__logo">NSG</span>
            <div>
              <p className="app-header__title">NextStepGermany</p>
              <p className="app-header__subtitle">Study planning platform</p>
            </div>
          </NavLink>

          <nav className="app-nav" aria-label="Main navigation">
            <NavLink
              to="/readiness"
              className={({ isActive }) =>
                `app-nav__link${isActive ? " app-nav__link--active" : ""}`
              }
            >
              Readiness
            </NavLink>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `app-nav__link${isActive ? " app-nav__link--active" : ""}`
              }
            >
              Settings
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-main" id="main-content">
        <Outlet />
      </main>
    </div>
  );
}

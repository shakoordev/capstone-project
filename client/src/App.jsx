import SettingsPage from "./pages/SettingsPage.jsx";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__logo">NSG</span>
          <div>
            <p className="app-header__title">NextStepGermany</p>
            <p className="app-header__subtitle">Study planning platform</p>
          </div>
        </div>
      </header>
      <main className="app-main">
        <SettingsPage />
      </main>
    </div>
  );
}


import { useState, useEffect } from "react";
import {
  HashRouter,
  Routes,
  Route
} from "react-router-dom";

import { Sun, Moon } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import Interviews from "./pages/Interviews";
import Skills from "./pages/Skills";
import Goals from "./pages/Goals";
import Profile from "./pages/Profile";

import { getData, saveData } from "./utils/storage";

import "./App.css";

const defaultProfile = {
  name: "",
  email: "",
  title: "",
  location: "",
  education: "",
  status: "Öğrenci",
  github: "",
  linkedin: "",
  bio: ""
};

function App() {
  const [applications, setApplications] = useState(() =>
    getData("careerpath-applications")
  );

  const [profile, setProfile] = useState(() => ({
    ...defaultProfile,
    ...getData("careerpath-profile", {})
  }));

  const [theme, setTheme] = useState(() =>
    getData("careerpath-theme", "light")
  );

  useEffect(() => {
    saveData("careerpath-applications", applications);
  }, [applications]);

  useEffect(() => {
    saveData("careerpath-profile", profile);
  }, [profile]);

  useEffect(() => {
    saveData("careerpath-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) =>
      prev === "light" ? "dark" : "light"
    );
  }

  return (
    <HashRouter>
      <div className="app">
        <Sidebar />

        <main className="main-content">
          <header className="topbar">
            <span>CareerPath / Kariyer Yönetimi</span>

            <div className="topbar-actions">
              <button
                className="theme-btn"
                onClick={toggleTheme}
                title="Temayı Değiştir"
                aria-label="Temayı değiştir"
              >
                {theme === "light"
                  ? <Moon size={21} />
                  : <Sun size={21} />}
              </button>

              <span className="topbar-name">
                {profile.name || "Kullanıcı"}
              </span>

              <div className="avatar">
                {profile.name.trim()
                  .charAt(0)
                  .toLocaleUpperCase("tr") || "K"}
              </div>
            </div>
          </header>

          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  applications={applications}
                  profile={profile}
                />
              }
            />

            <Route
              path="/basvurular"
              element={
                <Applications
                  applications={applications}
                  setApplications={setApplications}
                />
              }
            />

            <Route
              path="/mulakatlar"
              element={<Interviews />}
            />

            <Route
              path="/yetenekler"
              element={<Skills />}
            />

            <Route
              path="/hedefler"
              element={<Goals />}
            />

            <Route
              path="/profil"
              element={
                <Profile
                  profile={profile}
                  setProfile={setProfile}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;

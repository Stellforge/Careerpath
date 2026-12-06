
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  Target,
  UserRound,
  TrendingUp
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Ana Panel", icon: LayoutDashboard, path: "/" },
    { name: "Başvurularım", icon: BriefcaseBusiness, path: "/basvurular" },
    { name: "Mülakat Takvimi", icon: CalendarDays, path: "/mulakatlar" },
    { name: "Yeteneklerim", icon: GraduationCap, path: "/yetenekler" },
    { name: "Kariyer Hedeflerim", icon: Target, path: "/hedefler" },
    { name: "Profilim", icon: UserRound, path: "/profil" }
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <TrendingUp size={25} />
        </div>
        <div>
          <h2>CareerPath</h2>
          <span>Kariyer Yönetimi</span>
        </div>
      </div>

      <p className="menu-title">YÖNETİM PANELİ</p>

      <nav className="menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            title={item.name}
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>CareerPath © 2026</p>
        <span>Geleceğine yön ver.</span>
      </div>
    </aside>
  );
}

export default Sidebar;

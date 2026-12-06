import {
  BriefcaseBusiness,
  Clock,
  CalendarCheck,
  CircleCheck,
} from "lucide-react";

import CareerCharts from "../components/CareerCharts";

function Dashboard({ applications = [], profile = {} }) {
  const stats = [
    {
      title: "Toplam Başvuru",
      value: applications.length,
      icon: BriefcaseBusiness,
      color: "purple",
    },
    {
      title: "Bekleyen Başvuru",
      value: applications.filter((item) => item.status === "Bekliyor").length,
      icon: Clock,
      color: "orange",
    },
    {
      title: "Mülakat",
      value: applications.filter((item) => item.status === "Mülakat").length,
      icon: CalendarCheck,
      color: "blue",
    },
    {
      title: "İş Teklifi",
      value: applications.filter((item) => item.status === "Teklif").length,
      icon: CircleCheck,
      color: "green",
    },
  ];

  return (
    <div className="dashboard">
      <div className="welcome">
        <h1>
          {profile.name?.trim()
            ? `Hoş geldin, ${profile.name.trim().split(/\s+/)[0]}! 👋`
            : "Kariyer yolculuğuna hoş geldin! 👋"}
        </h1>
        <p>
          Kariyer hedeflerini belirle, başvurularını takip et ve geleceğine yön
          ver.
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.title}>
            <div className={`stat-icon ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <p>{stat.title}</p>
            <h2>{stat.value}</h2>
          </div>
        ))}
      </div>

      <CareerCharts applications={applications} />
      <div className="content-card">
        <h2>Son Başvurular</h2>

        {applications.length === 0 ? (
          <div className="empty-state">
            <BriefcaseBusiness size={45} />
            <h3>Henüz başvurun bulunmuyor</h3>
            <p>İlk başvurunu ekleyerek kariyer yolculuğuna başla.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Şirket</th>
                  <th>Pozisyon</th>
                  <th>Tarih</th>
                  <th>Durum</th>
                </tr>
              </thead>
              <tbody>
                {applications.slice(0, 5).map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.company}</strong>
                    </td>
                    <td>{item.position}</td>
                    <td>{item.date}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;

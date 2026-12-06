
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function CareerCharts({ applications = [] }) {
  const statuses = [
    { name: "Bekliyor", color: "#f59e0b" },
    { name: "Mülakat", color: "#3b82f6" },
    { name: "Teklif", color: "#22c55e" },
    { name: "Reddedildi", color: "#ef4444" }
  ];

  const statusData = statuses.map((status) => ({
    ...status,
    value: applications.filter(
      (item) => item.status === status.name
    ).length
  })).filter((item) => item.value > 0);

  const now = new Date();

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - 5 + index,
      1
    );

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const monthKey = `${year}-${month}`;

    return {
      name: date.toLocaleDateString("tr-TR", {
        month: "short"
      }),
      basvuru: applications.filter(
        (item) => item.date?.startsWith(monthKey)
      ).length
    };
  });

  return (
    <div className="charts-grid">
      <div className="content-card chart-card">
        <h2>Aylık Başvurular</h2>
        <p className="chart-description">
          Son 6 aylık başvuru performansın
        </p>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyData}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e5e7eb"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Bar
              dataKey="basvuru"
              name="Başvuru"
              fill="#8b5cf6"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="content-card chart-card">
        <h2>Başvuru Durumları</h2>
        <p className="chart-description">
          Başvurularının güncel dağılımı
        </p>

        {applications.length === 0 ? (
          <div className="empty-state">
            <h3>Henüz veri bulunmuyor</h3>
            <p>Başvuru eklediğinde grafik oluşacak.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {statusData.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default CareerCharts;

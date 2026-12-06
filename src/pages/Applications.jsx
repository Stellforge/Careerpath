
import { useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";

const emptyForm = {
  company: "",
  position: "",
  type: "Staj",
  date: "",
  status: "Bekliyor",
  notes: ""
};

function Applications({ applications, setApplications }) {
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tümü");

  const statuses = [
    "Bekliyor",
    "Mülakat",
    "Teklif",
    "Reddedildi"
  ];

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.company.trim() || !form.position.trim()) {
      return;
    }

    if (editId !== null) {
      setApplications((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...form, id: editId }
            : item
        )
      );
    } else {
      setApplications((prev) => [
        { ...form, id: crypto.randomUUID() },
        ...prev
      ]);
    }

    closeForm();
  }

  function closeForm() {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  }

  function handleEdit(item) {
    setForm(item);
    setEditId(item.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    if (window.confirm("Bu başvuruyu silmek istiyor musun?")) {
      setApplications((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  }

  function changeStatus(id, status) {
    setApplications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  const filteredApplications = applications.filter((item) => {
    const matchesSearch =
      `${item.company} ${item.position}`
        .toLocaleLowerCase("tr")
        .includes(search.toLocaleLowerCase("tr"));

    const matchesFilter =
      filter === "Tümü" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div className="welcome">
          <h1>Başvurularım</h1>
          <p>İş ve staj başvurularını tek bir yerden yönet.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditId(null);
            setShowForm(true);
          }}
        >
          <Plus size={20} />
          Yeni Başvuru
        </button>
      </div>

      {showForm && (
        <div className="content-card form-card">
          <h2>
            {editId !== null
              ? "Başvuruyu Düzenle"
              : "Yeni Başvuru Ekle"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Şirket Adı
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Örn. Trendyol"
                  required
                />
              </label>

              <label>
                Pozisyon
                <input
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  placeholder="Örn. Frontend Developer"
                  required
                />
              </label>

              <label>
                Başvuru Türü
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  <option>Staj</option>
                  <option>Tam Zamanlı</option>
                  <option>Yarı Zamanlı</option>
                  <option>Freelance</option>
                </select>
              </label>

              <label>
                Başvuru Tarihi
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Başvuru Durumu
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>

              <label>
                Notlar
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Başvuruyla ilgili notların..."
                  rows={3}
                />
              </label>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={closeForm}
              >
                İptal
              </button>

              <button type="submit" className="primary-btn">
                Kaydet
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="content-card">
        <div className="filter-bar">
          <div className="search-box">
            <Search size={19} />
            <input
              placeholder="Şirket veya pozisyon ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>Tümü</option>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>

        <div className="table-wrapper">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Şirket</th>
                <th>Pozisyon</th>
                <th>Tür</th>
                <th>Tarih</th>
                <th>Durum</th>
                <th>İşlemler</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.company}</strong></td>
                  <td>{item.position}</td>
                  <td>{item.type}</td>
                  <td>{item.date}</td>
                  <td>
                    <select
                      className={`status-select ${
                        statuses.indexOf(item.status) === 0
                          ? "orange"
                          : statuses.indexOf(item.status) === 1
                          ? "blue"
                          : statuses.indexOf(item.status) === 2
                          ? "green"
                          : "red"
                      }`}
                      value={item.status}
                      onChange={(e) =>
                        changeStatus(item.id, e.target.value)
                      }
                    >
                      {statuses.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-btn"
                        title="Düzenle"
                        onClick={() => handleEdit(item)}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="delete-btn"
                        title="Sil"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredApplications.length === 0 && (
            <div className="empty-state">
              <h3>Başvuru bulunamadı</h3>
              <p>Yeni bir başvuru ekleyebilir veya filtreleri değiştirebilirsin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Applications;

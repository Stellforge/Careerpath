
import { useState, useEffect } from "react";
import {
  Plus,
  CalendarDays,
  Clock,
  Video,
  Trash2,
  Pencil
} from "lucide-react";

import { getData, saveData } from "../utils/storage";

const emptyForm = {
  company: "",
  position: "",
  date: "",
  time: "",
  type: "Online",
  notes: ""
};

function Interviews() {
  const [interviews, setInterviews] = useState(() =>
    getData("careerpath-interviews")
  );

  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    saveData("careerpath-interviews", interviews);
  }, [interviews]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function closeForm() {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.company.trim() || !form.position.trim()) {
      return;
    }

    if (editId !== null) {
      setInterviews((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...form, id: editId }
            : item
        )
      );
    } else {
      setInterviews((prev) => [
        ...prev,
        { ...form, id: crypto.randomUUID() }
      ]);
    }

    closeForm();
  }

  function handleEdit(item) {
    setForm(item);
    setEditId(item.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    if (window.confirm("Mülakat kaydı silinsin mi?")) {
      setInterviews((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  }

  const sortedInterviews = [...interviews].sort((a, b) =>
    `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)
  );

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div className="welcome">
          <h1>Mülakat Takvimi</h1>
          <p>Görüşmelerini planla ve mülakatlarına hazırlan.</p>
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
          Mülakat Ekle
        </button>
      </div>

      {showForm && (
        <div className="content-card form-card">
          <h2>
            {editId !== null
              ? "Mülakatı Düzenle"
              : "Yeni Mülakat"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Şirket Adı
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Pozisyon
                <input
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Mülakat Tarihi
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Mülakat Saati
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Görüşme Türü
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  <option>Online</option>
                  <option>Yüz Yüze</option>
                  <option>Telefon</option>
                </select>
              </label>

              <label>
                Mülakat Notları
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Görüşme bağlantısı, adres veya hazırlık notları..."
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

              <button className="primary-btn" type="submit">
                Kaydet
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="interview-grid">
        {sortedInterviews.map((item) => {
          const isPast =
            new Date(`${item.date}T${item.time}`) < new Date();

          return (
            <div className="content-card interview-card" key={item.id}>
              <div className="interview-header">
                <div className="stat-icon purple">
                  <CalendarDays size={24} />
                </div>

                <span className={`interview-badge ${isPast ? "gray" : "green"}`}>
                  {isPast ? "Geçmiş" : "Yaklaşan"}
                </span>
              </div>

              <h2>{item.company}</h2>
              <p className="interview-position">{item.position}</p>

              <div className="interview-details">
                <p>
                  <CalendarDays size={17} />
                  {new Date(`${item.date}T00:00:00`)
                    .toLocaleDateString("tr-TR")}
                </p>

                <p>
                  <Clock size={17} />
                  {item.time}
                </p>

                <p>
                  <Video size={17} />
                  {item.type}
                </p>
              </div>

              {item.notes && (
                <div className="interview-notes">
                  {item.notes}
                </div>
              )}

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
            </div>
          );
        })}
      </div>

      {interviews.length === 0 && (
        <div className="content-card empty-state">
          <CalendarDays size={45} />
          <h3>Henüz planlanmış mülakat yok</h3>
          <p>Yeni bir mülakat ekleyerek takvimini oluştur.</p>
        </div>
      )}
    </div>
  );
}

export default Interviews;

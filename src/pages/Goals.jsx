
import { useState, useEffect } from "react";
import {
  Plus,
  Target,
  CalendarDays,
  Pencil,
  Trash2
} from "lucide-react";

import { getData, saveData } from "../utils/storage";

const emptyForm = {
  title: "",
  description: "",
  deadline: "",
  progress: 0
};

function Goals() {
  const [goals, setGoals] = useState(() =>
    getData("careerpath-goals")
  );

  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    saveData("careerpath-goals", goals);
  }, [goals]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "progress" ? Number(value) : value
    });
  }

  function closeForm() {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim()) return;

    if (editId !== null) {
      setGoals((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...form, id: editId }
            : item
        )
      );
    } else {
      setGoals((prev) => [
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
    if (window.confirm("Bu hedef silinsin mi?")) {
      setGoals((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  }

  function updateProgress(id, progress) {
    setGoals((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, progress: Number(progress) }
          : item
      )
    );
  }

  const completed = goals.filter(
    (goal) => goal.progress === 100
  ).length;

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div className="welcome">
          <h1>Kariyer Hedeflerim</h1>
          <p>
            Geleceğini planla ve hedeflerine adım adım ulaş.
          </p>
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
          Hedef Ekle
        </button>
      </div>

      <div className="goal-summary">
        <div className="content-card">
          <p>Toplam Hedef</p>
          <h2>{goals.length}</h2>
        </div>

        <div className="content-card">
          <p>Devam Eden</p>
          <h2>{goals.length - completed}</h2>
        </div>

        <div className="content-card">
          <p>Tamamlanan</p>
          <h2>{completed}</h2>
        </div>
      </div>

      {showForm && (
        <div className="content-card form-card">
          <h2>
            {editId !== null
              ? "Hedefi Düzenle"
              : "Yeni Hedef Ekle"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Hedef Adı
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Örn. React öğrenmek"
                  required
                />
              </label>

              <label>
                Hedef Tarihi
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="full-width">
                Açıklama
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Hedefin hakkında detaylar..."
                />
              </label>

              <label className="full-width">
                İlerleme: %{form.progress}
                <input
                  type="range"
                  name="progress"
                  min="0"
                  max="100"
                  value={form.progress}
                  onChange={handleChange}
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

              <button
                type="submit"
                className="primary-btn"
              >
                Kaydet
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="goals-list">
        {goals.map((goal) => (
          <div
            className="content-card goal-card"
            key={goal.id}
          >
            <div className="goal-header">
              <div className="stat-icon purple">
                <Target size={25} />
              </div>

              <div className="goal-title">
                <h2>{goal.title}</h2>

                <p className="goal-date">
                  <CalendarDays size={15} />
                  {new Date(`${goal.deadline}T00:00:00`)
                    .toLocaleDateString("tr-TR")}
                </p>
              </div>

              <span
                className={`interview-badge ${
                  goal.progress === 100 ? "green" : "orange"
                }`}
              >
                {goal.progress === 100
                  ? "Tamamlandı"
                  : "Devam Ediyor"}
              </span>
            </div>

            {goal.description && (
              <p className="goal-description">
                {goal.description}
              </p>
            )}

            <div className="progress-section">
              <div className="progress-label">
                <span>Hedef İlerlemesi</span>
                <strong>%{goal.progress}</strong>
              </div>

              <div className="progress-track">
                <div
                  className={`progress-fill ${
                    goal.progress === 100 ? "completed" : ""
                  }`}
                  style={{
                    width: `${goal.progress}%`
                  }}
                />
              </div>

              <input
                className="goal-range"
                type="range"
                min="0"
                max="100"
                aria-label={`${goal.title} ilerlemesi`}
                value={goal.progress}
                onChange={(e) =>
                  updateProgress(goal.id, e.target.value)
                }
              />
            </div>

            <div className="action-buttons">
              <button
                className="edit-btn"
                title="Düzenle"
                onClick={() => handleEdit(goal)}
              >
                <Pencil size={17} />
              </button>

              <button
                className="delete-btn"
                title="Sil"
                onClick={() => handleDelete(goal.id)}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {goals.length === 0 && (
        <div className="content-card empty-state">
          <Target size={45} />
          <h3>Henüz kariyer hedefin yok</h3>
          <p>Geleceğin için ilk hedefini oluştur.</p>
        </div>
      )}
    </div>
  );
}

export default Goals;

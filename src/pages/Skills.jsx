
import { useState, useEffect } from "react";
import {
  Plus,
  GraduationCap,
  Pencil,
  Trash2
} from "lucide-react";

import { getData, saveData } from "../utils/storage";

const emptyForm = {
  name: "",
  category: "Yazılım",
  level: 50
};

function Skills() {
  const [skills, setSkills] = useState(() =>
    getData("careerpath-skills")
  );

  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    saveData("careerpath-skills", skills);
  }, [skills]);

  function closeForm() {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim()) return;

    if (editId !== null) {
      setSkills((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...form, id: editId }
            : item
        )
      );
    } else {
      setSkills((prev) => [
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
    if (window.confirm("Bu yetenek silinsin mi?")) {
      setSkills((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  }

  function getLevelText(level) {
    if (level < 30) return "Başlangıç";
    if (level < 60) return "Orta";
    if (level < 85) return "İleri";
    return "Uzman";
  }

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div className="welcome">
          <h1>Yeteneklerim</h1>
          <p>
            Yeteneklerini keşfet ve gelişimini takip et.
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
          Yetenek Ekle
        </button>
      </div>

      {showForm && (
        <div className="content-card form-card">
          <h2>
            {editId !== null
              ? "Yeteneği Düzenle"
              : "Yeni Yetenek Ekle"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Yetenek Adı
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value
                    })
                  }
                  placeholder="Örn. React"
                  required
                />
              </label>

              <label>
                Kategori
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value
                    })
                  }
                >
                  <option>Yazılım</option>
                  <option>Tasarım</option>
                  <option>Yabancı Dil</option>
                  <option>Kişisel Beceri</option>
                  <option>Ofis Programları</option>
                  <option>Diğer</option>
                </select>
              </label>

              <label className="full-width">
                Yetkinlik Seviyesi: %{form.level}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.level}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      level: Number(e.target.value)
                    })
                  }
                />
                <span>{getLevelText(form.level)}</span>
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

      <div className="skills-grid">
        {skills.map((skill) => (
          <div
            className="content-card skill-card"
            key={skill.id}
          >
            <div className="interview-header">
              <div className="stat-icon purple">
                <GraduationCap size={25} />
              </div>

              <span className="interview-badge purple">
                {getLevelText(skill.level)}
              </span>
            </div>

            <h2>{skill.name}</h2>

            <p className="interview-position">
              {skill.category}
            </p>

            <div className="progress-section">
              <div className="progress-label">
                <span>Yetkinlik Seviyesi</span>
                <strong>%{skill.level}</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>

            <div className="action-buttons">
              <button
                className="edit-btn"
                title="Düzenle"
                onClick={() => handleEdit(skill)}
              >
                <Pencil size={17} />
              </button>

              <button
                className="delete-btn"
                title="Sil"
                onClick={() => handleDelete(skill.id)}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {skills.length === 0 && (
        <div className="content-card empty-state">
          <GraduationCap size={45} />
          <h3>Henüz yetenek eklemedin</h3>
          <p>İlk yeteneğini ekleyerek gelişimini takip et.</p>
        </div>
      )}
    </div>
  );
}

export default Skills;

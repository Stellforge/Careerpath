
import { useState } from "react";
import { UserRound, Save, CheckCircle } from "lucide-react";

function Profile({ profile, setProfile }) {
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    setSaved(false);

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setProfile({ ...form });
    setSaved(true);
  }

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toLocaleUpperCase("tr");

  return (
    <div className="dashboard">
      <div className="welcome">
        <h1>Profilim</h1>
        <p>Kişisel bilgilerini ve kariyer profilini yönet.</p>
      </div>

      <div className="content-card profile-banner">
        <div className="profile-avatar">
          {initials || <UserRound size={40} />}
        </div>

        <div>
          <h2>{profile.name || "CareerPath Kullanıcısı"}</h2>
          <p>{profile.title || "Kariyer yolculuğuna başla"}</p>
          <span>{profile.location}</span>
        </div>
      </div>

      <div className="content-card">
        <h2>Kişisel Bilgiler</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Ad Soyad
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Adın ve soyadın"
                required
              />
            </label>

            <label>
              E-posta
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="ornek@email.com"
              />
            </label>

            <label>
              Meslek / Unvan
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Örn. Frontend Developer"
              />
            </label>

            <label>
              Konum
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Örn. Ankara"
              />
            </label>

            <label>
              Eğitim
              <input
                name="education"
                value={form.education}
                onChange={handleChange}
                placeholder="Okul veya bölüm"
              />
            </label>

            <label>
              Kariyer Durumu
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Öğrenci</option>
                <option>Yeni Mezun</option>
                <option>İş Arıyor</option>
                <option>Çalışıyor</option>
                <option>Freelancer</option>
              </select>
            </label>

            <label>
              GitHub Adresi
              <input
                type="url"
                name="github"
                value={form.github}
                onChange={handleChange}
                placeholder="https://github.com/..."
              />
            </label>

            <label>
              LinkedIn Adresi
              <input
                type="url"
                name="linkedin"
                value={form.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/..."
              />
            </label>

            <label className="full-width">
              Hakkımda
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                rows={5}
                placeholder="Kendinden ve kariyer hedeflerinden bahset..."
              />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              <Save size={18} />
              Değişiklikleri Kaydet
            </button>
          </div>

          {saved && (
            <div className="success-message" role="status">
              <CheckCircle size={20} />
              Profil bilgilerin başarıyla kaydedildi.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Profile;

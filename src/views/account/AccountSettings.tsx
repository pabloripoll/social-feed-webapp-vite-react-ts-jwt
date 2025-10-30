import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../../auth/AuthContext';
import { API_URL } from '../../api';

type Profile = {
  name?: string;
  email?: string;
  username?: string;
  avatar?: string;
};

const AccountProfile: React.FC = () => {
  const { token } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_URL}/api/v1/account/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to load profile');
        const data = await res.json();
        setProfile(data);
        setNickname(data.name || '');
      } catch (e: any) {
        setError(e.message || 'Unknown error');
      }
      setLoading(false);
    };
    fetchProfile();
  }, [token]);

  // Handle avatar upload
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setAvatarUploading(true);
    setError('');
    setSuccess('');
    const formData = new FormData();
    formData.append('avatar', e.target.files[0]);
    try {
      const res = await fetch(`${API_URL}/api/v1/account/profile/avatar`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to upload avatar");
      const updated = await res.json();
      setProfile((p) => p ? { ...p, avatar: updated.avatar } : p);
      setSuccess("Avatar updated!");
    } catch (err: any) {
      setError(err.message || "Avatar upload failed");
    }
    setAvatarUploading(false);
  };

  // Handle avatar delete
  const handleAvatarDelete = async () => {
    if (!window.confirm("Delete avatar?")) return;
    setAvatarUploading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch(`${API_URL}/api/v1/account/profile/avatar`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete avatar");
      setProfile((p) => p ? { ...p, avatar: undefined } : p);
      setSuccess("Avatar deleted!");
    } catch (err: any) {
      setError(err.message || "Avatar delete failed");
    }
    setAvatarUploading(false);
  };

  // Save nickname or password
  const handleSave = async (field: "name" | "password") => {
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const body: any = {};
      if (field === "name") body.name = nickname;
      if (field === "password") body.password = password;
      const res = await fetch(`${API_URL}/api/v1/account/profile`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to update profile');
      if (field === "name") setSuccess("Nickname updated!");
      if (field === "password") setSuccess("Password updated!");
      if (field === "name" && profile) setProfile({ ...profile, name: nickname });
      if (field === "password") setPassword('');
    } catch (e: any) {
      setError(e.message || 'Update failed');
    }
    setSaving(false);
  };

  if (loading) return <div>Loading profile...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!profile) return <div>No profile data found.</div>;

  return (
    <div className="container" style={{ maxWidth: 540 }}>
      <h2 className="mb-4">Profile</h2>
      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm mb-4">
        <div className="card-body d-flex align-items-center">
          <img
            src={profile.avatar || "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/icons/person-circle.svg"}
            alt="Avatar"
            width={80}
            height={80}
            className="rounded-circle me-4"
            style={{ objectFit: 'cover', background: "#fff" }}
          />
          <div>
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              accept="image/*"
              onChange={handleAvatarUpload}
            />
            <button
              className="btn btn-outline-secondary btn-sm mt-2 me-2"
              disabled={avatarUploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {avatarUploading ? "Uploading..." : "Change"}
            </button>
            {profile.avatar &&
              <button
                className="btn btn-outline-danger btn-sm mt-2"
                disabled={avatarUploading}
                onClick={handleAvatarDelete}
                title="Delete avatar"
              >
                <i className="fa-solid fa-trash me-1"></i> Delete
              </button>
            }
          </div>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <form
            onSubmit={e => { e.preventDefault(); handleSave("name"); }}
            className="mb-4"
            autoComplete="off"
          >
            <div className="mb-3">
              <label htmlFor="nickname" className="form-label">Nickname</label>
              <input
                id="nickname"
                className="form-control"
                value={nickname}
                onChange={e => setNickname(e.target.value)}
                disabled={saving}
              />
            </div>
            <button className="btn btn-primary btn-sm" type="submit" disabled={saving || !nickname.trim()}>
              Save Nickname
            </button>
          </form>

          <form
            onSubmit={e => { e.preventDefault(); handleSave("password"); }}
            autoComplete="off"
          >
            <div className="mb-3 position-relative">
              <label htmlFor="password" className="form-label">New Password</label>
              <input
                id="password"
                className="form-control"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={saving}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm position-absolute end-0 top-50 translate-middle-y me-2"
                style={{ zIndex: 2 }}
                tabIndex={-1}
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
              <input
                id="password-confirm"
                className="form-control"
                type={showPassword ? "text" : "password"}
                value={passwordConfirm}
                onChange={e => setPasswordConfirm(e.target.value)}
                disabled={saving}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm position-absolute end-0 top-50 translate-middle-y me-2"
                style={{ zIndex: 2 }}
                tabIndex={-1}
                onClick={() => setShowPasswordConfirm(v => !v)}
                aria-label={showPasswordConfirm ? "Hide password" : "Show password"}
              >
                <i className={`fa-solid ${showPasswordConfirm ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
            <button className="btn btn-primary btn-sm" type="submit" disabled={saving || !password}>
              Save Password
            </button>
          </form>

          <hr className="my-4" />

          <div>
            <strong>Email:</strong> {profile.email || "-"}
            {profile.username && <div><strong>Username:</strong> {profile.username}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountProfile;
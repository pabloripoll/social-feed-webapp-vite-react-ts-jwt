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
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null); // <-- using useRef

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_URL}/api/v1/account/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to load profile');
        setProfile(await res.json());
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
    const formData = new FormData();
    formData.append('avatar', e.target.files[0]);
    try {
      const res = await fetch(`${API_URL}/api/v1/account/profile/avatar`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        const updated = await res.json();
        setProfile((p) => p ? { ...p, avatar: updated.avatar } : p);
      }
    } catch {}
    setAvatarUploading(false);
  };

  if (loading) return <div>Loading profile...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!profile) return <div>No profile data found.</div>;

  return (
    <div className="container">
      <h2 className="mb-4">Profile</h2>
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
            <h4 className="mb-1">{profile.name || profile.email || 'User'}</h4>
            <div><strong>Email:</strong> {profile.email || "-"}</div>
            {profile.username && <div><strong>Username:</strong> {profile.username}</div>}
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              accept="image/*"
              onChange={handleAvatarUpload}
            />
            <button
              className="btn btn-outline-secondary btn-sm mt-2"
              disabled={avatarUploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {avatarUploading ? "Uploading..." : "Upload Avatar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountProfile;
import { User, MapPin, Phone, Leaf, Award, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function ProfilePage() {
  const [profile, setProfile] = useState({
    name: 'Kalkidan Farmer',
    phone: '+251 91 234 5678',
    location: 'Jimma, Oromia, Ethiopia',
    farmSize: '3.5 hectares',
    varieties: 'Heirloom Jimma, 74110',
    experience: '12 years',
    euCompliance: true,
  });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);

  return (
    <div className="page-container">
      <div className="profile-header">
        <div className="profile-avatar"><User size={48} color="#fff" /></div>
        <h2>{profile.name}</h2>
        <p className="profile-location"><MapPin size={14} /> {profile.location}</p>
      </div>

      <div className="info-card">
        <h3>Farm Details</h3>
        {editing ? (
          <div className="edit-form">
            {(['name','phone','location','farmSize','varieties','experience'] as const).map(key => (
              <div className="form-row" key={key}>
                <label>{key.replace(/([A-Z])/g,' ').replace(/^./,s=>s.toUpperCase())}</label>
                <input value={draft[key]} onChange={e => setDraft({...draft,[key]:e.target.value})} />
              </div>
            ))}
            <div className="btn-row">
              <button className="btn btn-primary" onClick={() => { setProfile(draft); setEditing(false); }}>Save</button>
              <button className="btn btn-secondary" onClick={() => { setDraft(profile); setEditing(false); }}>Cancel</button>
            </div>
          </div>
        ) : (
          <div className="info-list">
            <div className="info-row"><Phone size={16}/><span>Phone</span><strong>{profile.phone}</strong></div>
            <div className="info-row"><Leaf size={16}/><span>Farm Size</span><strong>{profile.farmSize}</strong></div>
            <div className="info-row"><Leaf size={16}/><span>Varieties</span><strong>{profile.varieties}</strong></div>
            <div className="info-row"><Award size={16}/><span>Experience</span><strong>{profile.experience}</strong></div>
            <button className="btn btn-secondary edit-btn" onClick={() => setEditing(true)}>Edit Profile <ChevronRight size={16}/></button>
          </div>
        )}
      </div>

      <div className={compliance-card }>
        <Award size={24} />
        <div>
          <h4>EU Deforestation Regulation</h4>
          <p>{profile.euCompliance ? 'Your farm meets EU DR compliance standards.' : 'Action needed for EU DR compliance.'}</p>
        </div>
      </div>
    </div>
  );
}

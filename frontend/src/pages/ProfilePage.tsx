import { useState } from "react";

export function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "Kalkidan Farmer",
    phone: "+251 91 234 5678",
    location: "Jimma, Oromia, Ethiopia",
    farmSize: "3.5 hectares",
    varieties: "Heirloom Jimma, 74110",
    experience: "12 years",
    euCompliance: true,
  });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);

  return (
    <div className="page-container">
      <div className="profile-header">
        <div className="profile-avatar">{"👤"}</div>
        <h2>{profile.name}</h2>
        <p className="profile-location">{"📍"} {profile.location}</p>
      </div>
      <div className="info-card">
        <h3>Farm Details</h3>
        {editing ? (
          <div className="edit-form">
            {(["name","phone","location","farmSize","varieties","experience"] as const).map(key => (
              <div className="form-row" key={key}>
                <label>{key.replace(/([A-Z])/g," $1").replace(/^./,s=>s.toUpperCase())}</label>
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
            <div className="info-row"><span>{"📞"}</span><span>Phone</span><strong>{profile.phone}</strong></div>
            <div className="info-row"><span>{"🌿"}</span><span>Farm Size</span><strong>{profile.farmSize}</strong></div>
            <div className="info-row"><span>{"🌿"}</span><span>Varieties</span><strong>{profile.varieties}</strong></div>
            <div className="info-row"><span>{"🏆"}</span><span>Experience</span><strong>{profile.experience}</strong></div>
            <button className="btn btn-secondary edit-btn" onClick={() => setEditing(true)}>Edit Profile</button>
          </div>
        )}
      </div>
      <div className={profile.euCompliance ? "compliance-card compliant" : "compliance-card not-compliant"}>
        <span style={{ fontSize: "1.5rem" }}>{"🏆"}</span>
        <div>
          <h4>EU Deforestation Regulation</h4>
          <p>{profile.euCompliance ? "Your farm meets EU DR compliance standards." : "Action needed for EU DR compliance."}</p>
        </div>
      </div>
    </div>
  );
}
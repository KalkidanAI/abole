import { useState } from "react";

const episodes = [
  { id:1, title:"Understanding Coffee Leaf Rust in Ethiopia", duration:"18 min", date:"Nov 2024", host:"Dr. Tadesse Woldemariam" },
  { id:2, title:"EU Deforestation Regulation: What Farmers Need to Know", duration:"24 min", date:"Oct 2024", host:"Ato Girma Bekele" },
  { id:3, title:"Jimma Research Center: New Disease-Resistant Varieties", duration:"31 min", date:"Oct 2024", host:"Dr. Gemechu Duku" },
  { id:4, title:"Organic Pest Management for Smallholder Farmers", duration:"21 min", date:"Sep 2024", host:"Ato Lemma Hirpa" },
  { id:5, title:"Coffee Price Trends and Export Opportunities 2024", duration:"27 min", date:"Sep 2024", host:"Ato Yonas Tesfaye" },
];

export function PodcastPage() {
  const [playingId, setPlayingId] = useState<number | null>(null);
  return (
    <div className="page-container">
      <div className="page-hero podcast-hero">
        <span style={{ fontSize: "2.5rem" }}>{"🎙️"}</span>
        <h2>Abole Podcast</h2>
        <p>Expert advice for Ethiopian coffee farmers</p>
      </div>
      <div className="episode-list">
        {episodes.map(ep => (
          <div key={ep.id} className="episode-card">
            <div className="episode-play" onClick={() => setPlayingId(playingId === ep.id ? null : ep.id)}>
              <span style={{ fontSize: "1.3rem" }}>{playingId === ep.id ? "⏸" : "▶"}</span>
            </div>
            <div className="episode-info">
              <h4>{ep.title}</h4>
              <p className="episode-meta">{ep.host}</p>
              <div className="episode-tags">
                <span>{"⏱"} {ep.duration}</span>
                <span>{ep.date}</span>
              </div>
              {playingId === ep.id && (
                <div className="playing-bar">
                  <div className="playing-progress" />
                  <span className="playing-label">Now Playing...</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
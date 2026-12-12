import { Store, Tag, MapPin, Phone, Plus } from 'lucide-react';
import { useState } from 'react';

const listings = [
  { id:1, title:'Jimma Heirloom Coffee Cherries', price:'45 ETB/kg', seller:'Ato Bekele A.', location:'Jimma', qty:'500 kg available', category:'Cherries' },
  { id:2, title:'Sun-dried Natural Process Beans', price:'120 ETB/kg', seller:'W/o Tigist M.', location:'Yirgacheffe', qty:'200 kg available', category:'Beans' },
  { id:3, title:'Coffee Seedlings - Variety 74110', price:'18 ETB/seedling', seller:'Ato Girma T.', location:'Limu', qty:'1000 seedlings', category:'Seedlings' },
  { id:4, title:'Organic Compost (Coffee Husk)', price:'8 ETB/kg', seller:'Ato Lemma D.', location:'Kaffa', qty:'2 tons available', category:'Inputs' },
  { id:5, title:'Washed Grade 1 Parchment', price:'95 ETB/kg', seller:'W/o Sara H.', location:'Sidama', qty:'350 kg available', category:'Beans' },
];

const categories = ['All', 'Cherries', 'Beans', 'Seedlings', 'Inputs'];

export function MarketplacePage() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? listings : listings.filter(l => l.category === filter);

  return (
    <div className="page-container">
      <div className="page-hero marketplace-hero">
        <Store size={40} color="#00695c" />
        <h2>Marketplace</h2>
        <p>Buy and sell coffee products directly</p>
      </div>

      <div className="category-tabs">
        {categories.map(cat => (
          <button key={cat} className={cat-tab } onClick={() => setFilter(cat)}>{cat}</button>
        ))}
      </div>

      <div className="listing-list">
        {filtered.map(item => (
          <div key={item.id} className="listing-card">
            <div className="listing-top">
              <h4>{item.title}</h4>
              <span className="listing-price"><Tag size={13}/> {item.price}</span>
            </div>
            <div className="listing-meta">
              <span><MapPin size={13}/> {item.location}</span>
              <span>{item.qty}</span>
            </div>
            <div className="listing-footer">
              <span className="listing-seller">{item.seller}</span>
              <button className="btn btn-primary listing-btn"><Phone size={14}/> Contact</button>
            </div>
          </div>
        ))}
      </div>

      <button className="fab-btn"><Plus size={24}/> Post Listing</button>
    </div>
  );
}

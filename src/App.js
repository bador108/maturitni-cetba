import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MATURITNI_DATA } from './Data';
import { ChevronLeft, Info, Layout, User, History, BookOpen, PenTool } from 'lucide-react';
import './App.css';

const Home = () => (
  <div className="wrapper">
    <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="main-header">
      <h1>Maturitní Knihovna</h1>
      <p style={{color: '#94a3b8', fontSize: '1.2rem'}}>Digitální tahák s kompletním historickým kontextem</p>
    </motion.header>

    <div className="grid">
      {MATURITNI_DATA.map((sekce) => (
        <Link to={`/obdobi/${sekce.id}`} key={sekce.id}>
          <motion.div 
            className="karta-hlavni" 
            whileHover={{ scale: 1.02, translateY: -5 }}
            style={{ borderTop: `6px solid ${sekce.color}` }}
          >
            <div className="card-content">
              <h2 style={{ color: sekce.color }}>{sekce.obdobi}</h2>
              <p>{sekce.popis}</p>
            </div>
            <span className="btn-vstoupit" style={{ color: sekce.color }}>Zobrazit autory →</span>
          </motion.div>
        </Link>
      ))}
    </div>
  </div>
);

const ObdobiDetail = () => {
  const { id } = useParams();
  const [searchTerm, setSearchTerm] = useState("");
  const sekce = MATURITNI_DATA.find(s => s.id === id);

  if (!sekce) return <div className="wrapper"><h1>Nenalezeno</h1><Link to="/">Zpět</Link></div>;

  const filteredBooks = sekce.knihy.filter(k => 
    k.titul.toLowerCase().includes(searchTerm.toLowerCase()) || 
    k.autor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="wrapper">
      <div className="nav-bar">
        <Link to="/" className="back-link"><ChevronLeft /> Zpět na výběr</Link>
        <input 
          className="search-input" 
          placeholder="Hledat knihu..." 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
      </div>

      <h1 style={{ color: sekce.color, fontSize: '3rem', marginBottom: '40px' }}>{sekce.obdobi}</h1>

      <div className="vertical-list">
        <AnimatePresence>
          {filteredBooks.map((kniha) => (
            <motion.div className="karta-rozbor" key={kniha.titul} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="karta-header" style={{ borderLeft: `8px solid ${sekce.color}` }}>
                <h3>{kniha.titul}</h3>
                <p className="autor-sub">{kniha.autor}</p>
              </div>
              
              <div className="rozbor-grid">
                <div className="rozbor-sekce highlight-blue">
                  <h4><BookOpen size={16} /> Klasifikace a Směr</h4>
                  <p><strong>Literární druh:</strong> {kniha.druh}</p>
                  <p style={{marginTop: '12px'}}><strong>Žánr:</strong> {kniha.zanr}</p>
                  <p style={{marginTop: '12px'}}><strong>Směr:</strong> {kniha.smer}</p>
                </div>

                <div className="rozbor-sekce highlight-gold">
                  <h4><History size={16} /> Autor v kontextu doby</h4>
                  <p>{kniha.kontext}</p>
                  <div className="dalsi-dila-box">
                    <p><strong>Další dila autora:</strong> {kniha.dalsi_dila}</p>
                  </div>
                </div>

                <div className="rozbor-sekce bg-darker">
                  <h4><Layout size={16} /> Rozbor díla</h4>
                  <p><strong>Téma:</strong> {kniha.rozbor.tema}</p>
                  <p><strong>Jazyk:</strong> {kniha.rozbor.jazyk}</p>
                  <p><strong>Kompozice:</strong> {kniha.rozbor.kompozice}</p>
                </div>

                <div className="rozbor-sekce">
                  <h4><User size={16} /> Detaily a Okolí</h4>
                  <p><strong>Inspirace:</strong> {kniha.inspirace}</p>
                  <p style={{marginTop: '12px'}}><strong>Současníci:</strong> {kniha.soucasnici}</p>
                  <p style={{marginTop: '12px'}}><strong>Charakteristika:</strong> {kniha.charakteristika}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/obdobi/:id" element={<ObdobiDetail />} />
      </Routes>
    </Router>
  );
}
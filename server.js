/**
 * ════════════════════════════════════════════════════════════
 * BACKEND CONCIERGERIE SAINT-MARTIN
 * ════════════════════════════════════════════════════════════
 * API Node.js pour gérer Supabase et synchroniser les données
 * entre tous les utilisateurs de l'application
 */

const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// ─── CONFIGURATION ───────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Connexion Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// ═══════════════════════════════════════════════════════════
// ROUTES API
// ═══════════════════════════════════════════════════════════

// ─── HEALTH CHECK ────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Backend Conciergerie Saint-Martin opérationnel',
    timestamp: new Date().toISOString()
  });
});

// ═══════════════════════════════════════════════════════════
// PROPRIÉTAIRES
// ═══════════════════════════════════════════════════════════

// GET - Récupérer tous les propriétaires
app.get('/api/proprietaires', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('proprietaires')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error('Erreur GET propriétaires:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST - Ajouter un propriétaire
app.post('/api/proprietaires', async (req, res) => {
  try {
    const { nom, email, tel, adresse } = req.body;
    
    if (!nom || !email) {
      return res.status(400).json({ error: 'Nom et email requis' });
    }

    const { data, error } = await supabase
      .from('proprietaires')
      .insert([{ nom, email, tel, adresse }])
      .select();
    
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    console.error('Erreur POST propriétaire:', error);
    res.status(500).json({ error: error.message });
  }
});

// PUT - Modifier un propriétaire
app.put('/api/proprietaires/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, email, tel, adresse } = req.body;
    
    if (!nom || !email) {
      return res.status(400).json({ error: 'Nom et email requis' });
    }

    const { data, error } = await supabase
      .from('proprietaires')
      .update({ nom, email, tel, adresse })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    console.error('Erreur PUT propriétaire:', error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE - Supprimer un propriétaire
app.delete('/api/proprietaires/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Supprimer d'abord les biens associés
    await supabase.from('biens').delete().eq('proprietaire_id', id);
    
    // Puis supprimer le propriétaire
    const { error } = await supabase
      .from('proprietaires')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    res.json({ success: true, message: 'Propriétaire supprimé' });
  } catch (error) {
    console.error('Erreur DELETE propriétaire:', error);
    res.status(500).json({ error: error.message });
  }
});

// ═══════════════════════════════════════════════════════════
// BIENS
// ═══════════════════════════════════════════════════════════

// GET - Récupérer tous les biens
app.get('/api/biens', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('biens')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error('Erreur GET biens:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST - Ajouter un bien
app.post('/api/biens', async (req, res) => {
  try {
    const { nom, adresse, type, chambres, proprietaire_id, sh_id } = req.body;
    
    if (!nom || !adresse || !proprietaire_id) {
      return res.status(400).json({ error: 'Nom, adresse et propriétaire requis' });
    }

    const { data, error } = await supabase
      .from('biens')
      .insert([{ nom, adresse, type, chambres: parseInt(chambres), proprietaire_id: parseInt(proprietaire_id), sh_id }])
      .select();
    
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    console.error('Erreur POST bien:', error);
    res.status(500).json({ error: error.message });
  }
});

// PUT - Modifier un bien
app.put('/api/biens/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, adresse, type, chambres, proprietaire_id, sh_id } = req.body;
    
    if (!nom || !adresse || !proprietaire_id) {
      return res.status(400).json({ error: 'Nom, adresse et propriétaire requis' });
    }

    const { data, error } = await supabase
      .from('biens')
      .update({ nom, adresse, type, chambres: parseInt(chambres), proprietaire_id: parseInt(proprietaire_id), sh_id })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    console.error('Erreur PUT bien:', error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE - Supprimer un bien
app.delete('/api/biens/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { error } = await supabase
      .from('biens')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    res.json({ success: true, message: 'Bien supprimé' });
  } catch (error) {
    console.error('Erreur DELETE bien:', error);
    res.status(500).json({ error: error.message });
  }
});

// ═══════════════════════════════════════════════════════════
// DÉMARRAGE DU SERVEUR
// ═══════════════════════════════════════════════════════════

app.listen(PORT, () => {
  console.log(`✅ Backend démarré sur le port ${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
});

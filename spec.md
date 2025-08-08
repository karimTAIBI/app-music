
---

## 📑 `spec.md` — Spécifications techniques

```markdown
# 📑 Spécifications du projet – VibeTunes

## 🎯 Objectif

Créer une application web simple de lecture musicale qui utilise l'API Deezer pour rechercher et jouer des extraits de chansons, avec une interface moderne et responsive.

---

## ✅ Fonctionnalités principales

- Lecture, pause et passage à la chanson suivante
- Affichage des informations du morceau : titre, artiste, image de l’album
- Chargement dynamique des chansons via l’API Deezer
- Recherche de morceaux par mots-clés
- Barre de progression animée pendant la lecture
- Design responsive (mobile/tablette/desktop)
- Section des meilleurs titres défilants horizontalement

---

## 🧩 Composants de l’interface (UI)

- `#app-header` → En-tête avec nom de l’appli et champ de recherche
- `#search-bar` → Zone de recherche
- `#current-track` → Zone principale d’affichage de la chanson active
- `#controls` → Boutons : lecture, pause, suivant
- `#progress-bar` → Barre de progression de lecture
- `#top-tracks` → Galerie défilante des morceaux populaires

---

## 🔗 API externe utilisée

- **Deezer Public API**  
  - Endpoint principal : `https://api.deezer.com/search?q=...`  
  - On utilise la propriété `preview` pour lire un extrait de 30 secondes.

---

## 🔧 Fonctions JavaScript clés

- `fetchSongs(query)` → Récupère les données musicales selon la recherche
- `loadSong(index)` → Charge les données d’une chanson sélectionnée
- `playSong()` / `pauseSong()` → Contrôle la lecture audio
- `nextSong()` → Passe à la chanson suivante dans la liste
- `updateProgressBar()` → Met à jour visuellement la progression
- `handleSearch()` → Gère l’événement de recherche utilisateur

---

## ⚠️ Gestion des erreurs

- Affichage d’un message en cas d’échec de l’appel API
- Désactivation des boutons en cas d’erreur audio
- Relance automatique d’un morceau si le chargement échoue

---

## 💡 Améliorations futures possibles

- Ajouter une playlist de favoris
- Intégrer un mode aléatoire ou boucle
- Ajouter un mode clair/sombre
- Contrôles clavier (Espace = lecture/pause, Flèche = suivant)


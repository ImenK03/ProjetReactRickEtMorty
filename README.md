# 🚀 Rick & Morty Explorer (Projet React)

Ce projet est une **application web réalisée avec React (JavaScript, sans TypeScript) et TailwindCSS**.  
Il permet d’afficher et rechercher tous les personnages de l’univers **Rick & Morty** à partir de l’API publique [Rick & Morty API](https://rickandmortyapi.com/).

---

## 🎯 Objectifs pédagogiques
- Apprendre à utiliser **React** avec un projet concret
- Découvrir comment consommer une **API REST**
- Mettre en place des **filtres dynamiques** (nom, statut, espèce, genre)
- Gérer la **pagination** : bouton “Charger plus” et **scroll infini**
- Améliorer l’expérience utilisateur avec **TailwindCSS**

---

## 🛠️ Technologies utilisées
- **React 18** (bibliothèque JS pour les interfaces)
- **Vite** (outil rapide pour le développement React)
- **TailwindCSS** (framework CSS utilitaire)
- **Rick & Morty API** (source des données)

---

## 📂 Structure du projet

├── index.html # Point d'entrée (root div)
├── package.json # Dépendances et scripts
├── vite.config.js # Config de Vite
├── tailwind.config.js # Config de Tailwind
├── postcss.config.cjs # Config PostCSS
├── src
│ ├── main.jsx # Lancement de React
│ ├── App.jsx # Composant principal
│ ├── index.css # Styles globaux (Tailwind)
│ ├── lib
│ │ └── api.js # Fonctions pour appeler l'API
│ └── components
│ ├── CharacterCard.jsx # Affiche un personnage
│ ├── Filters.jsx # Formulaire de recherche
│ └── LoadMoreTrigger.jsx # Scroll infini

---

## ⚙️ Installation et lancement

1. **Cloner le projet** ou le télécharger
   ```bash
   git clone <url-du-repo>
   cd rick-and-morty-explorer

2. Installer les dépendances

npm install

3.Lancer le serveur de développement

npm run dev
L’application sera accessible sur http://localhost:5173

4. Construire la version finale (production)

npm run build
npm run preview


        Fonctionnalités principales:

Affichage de tous les personnages
 Chaque carte affiche nom + image + statut + espèce + genre
Filtres dynamiques
 Recherche par nom (input texte)
 Filtrage par status (Alive, Dead, Unknown)
 Filtrage par species et gender
Pagination
 Bouton « Charger plus »
 Scroll infini (les résultats s’affichent quand on descend)
Expérience utilisateur
 Indicateurs de chargement
 Message d’erreur simple si l’API ne répond pas
 Mise en page responsive grâce à TailwindCSS
                           
        Exemple d’utilisation

1.Lancer l’application
2.Entrer un nom dans la barre de recherche (ex: Rick)
3.Sélectionner un status (Alive par ex.)
4.Faire défiler la page ou cliquer sur Charger plus pour voir la suite

Bilan

Ce projet montre :

 L’utilisation d’une API publique avec React
 La gestion d’un état global simple via useState et useEffect
 La mise en place de filtres interactifs
 L’intégration d’un style moderne avec TailwindCSS
 Une expérience fluide grâce au scroll infini
 
C’est une base claire et évolutive pour des projets plus complexes.
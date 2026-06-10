# Application Météo - React Native (Expo SDK 54)

Une application mobile de météo moderne, rapide et modulaire développée en React Native avec Expo, TypeScript et l'API Open-Meteo.

## 📱 Fonctionnalités

L'application est composée de deux écrans principaux :

### 1. Écran d'Accueil
*   **Géolocalisation en direct** : Récupère automatiquement la position GPS de l'appareil (avec demande de permission native) et affiche la météo locale de la ville détectée.
*   **Barre de recherche dynamique** : Recherche instantanée de villes avec autocomplétion dé-rebondie (debounce de 400ms) pour limiter les appels réseau.
*   **Grille des favoris (2 colonnes)** : Affiche vos villes favorites sous forme de cartes élégantes et arrondies qui chargent leur météo respective en temps réel en arrière-plan.

### 2. Écran de Détails d'une ville
Affiche **14 points de données météorologiques** détaillés :
1.  Nom de la ville
2.  Pays (et région si applicable)
3.  Température actuelle
4.  Température ressentie
5.  Description météo en Français (ex : *Partiellement nuageux*)
6.  Températures minimales et maximales de la journée
7.  Humidité relative (%)
8.  Vitesse du vent (km/h)
9.  Direction du vent (traduite en directions cardinales françaises, ex : *Sud-Ouest (SO)*)
10. Pression atmosphérique (hPa)
11. Quantité de pluie cumulée sur la dernière heure (mm)
12. Horaires de lever du soleil
13. Horaires de coucher du soleil
14. Date et heure précise de la dernière mise à jour de l'API

Un bouton **Favoris (icône cœur)** dans le header de navigation permet d'ajouter ou de retirer la ville de la liste en un clic.

---

## ⚙️ Contraintes Techniques & Outils
*   **Framework** : Expo (SDK 54.0.34)
*   **Moteur de templates** : Expo Router (Stack Navigation racine)
*   **Localisation** : `expo-location`
*   **Persistance locale** : `@react-native-async-storage/async-storage` pour sauvegarder vos villes favorites.
*   **API Météo** : Open-Meteo API (gratuite, open-source et ne nécessitant pas de clés d'activation).

---

## 📁 Structure du Code

```
/
├── app/                      # Fichiers d'écrans (Expo Router)
│   ├── _layout.tsx           # Configuration de la Stack de navigation
│   ├── index.tsx             # Écran d'accueil
│   └── detail.tsx            # Écran de détails d'une ville
├── components/               # Composants graphiques réutilisables
│   ├── CurrentWeatherCard.tsx# Bloc météo locale par GPS
│   ├── SearchBar.tsx         # Barre de recherche de ville
│   ├── FavoritesList.tsx     # Grille de favoris (2 colonnes)
│   └── WeatherDetails.tsx    # Grille de métriques détaillées et prévisions 7 jours
├── hooks/                    # Hooks personnalisés
│   ├── useLocation.ts        # Gestion des coordonnées et géocodage GPS
│   └── useFavorites.ts       # Sauvegarde et mise à jour des favoris
└── services/                 # Services de requêtes API
    └── weatherService.ts     # Client de requêtes Open-Meteo et mappeurs de données
```

---

## 🚀 Installation et Lancement

### Prérequis
Assurez-vous d'avoir installé **Node.js** (v18+) sur votre machine.

### 1. Installer les dépendances
Ouvrez votre terminal dans le dossier du projet et exécutez :
```bash
npm install
```

### 2. Démarrer le serveur Expo
Lancez le serveur de développement :
```bash
npm run start
```
Vous pouvez ensuite scanner le QR Code avec votre téléphone équipé de l'application **Expo Go (compatible v54.0.2)**, ou lancer le simulateur iOS (`i`) ou Android (`a`).

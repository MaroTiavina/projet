# Architecture du Projet - Plateforme Inscription Education

Ce document décrit l'architecture technique du projet, l'organisation des fichiers et les guides pour la maintenance et l'évolution future de l'application.

## 1. Vue d'ensemble

Le projet est une application **Angular** (v16+) suivant une architecture modulaire stricte pour garantir la scalabilité et la maintenabilité. L'application est divisée en trois couches principales : **Core**, **Shared**, et **Features**.

### Technologies Clés
- **Framework** : Angular (Standalone Components & Modular)
- **Langage** : TypeScript
- **Styles** : SCSS (Sass)
- **Gestion d'état** : Services RxJS (BehaviorSubjects/Observables)

## 2. Structure des Dossiers

L'architecture repose sur la séparation des responsabilités :

```
src/app/
├── core/           # Singleton services, modèles globaux, guards (ne jamais importer Module ici)
├── shared/         # Composants UI réutilisables, pipes, directives (importé par les Features)
├── features/       # Modules métiers (pages, logique spécifique)
├── layout/         # Composants de mise en page (Layouts principaux)
└── app.routes.ts   # Configuration du routage principal
```

### 2.1 Core (`src/app/core`)
Ce dossier contient les éléments qui doivent être instanciés une seule fois dans l'application (Singleton).

- **`services/`** : Logique métier et appels API (ex: `AuthService`, `NewsService`, `EstablishmentService`).
- **`models/`** : Interfaces et types TypeScript globaux (ex: `User`, `News`, `Establishment`).
- **`guards/`** : Protection des routes (ex: `AuthGuard` pour vérifier si l'utilisateur est connecté).

> **Règle d'or** : Les services du Core sont injectés à la racine (`providedIn: 'root'`).

### 2.2 Shared (`src/app/shared`)
Contient tout ce qui est partagé entre plusieurs modules de l'application.

- **`components/`** : Composants "dumb" (présentationnels) réutilisables (ex: `Navbar`, `Footer`, `Card`).
- **`pipes/`** : Transformateurs de données (ex: `SafePipe`).
- **`directives/`** : Comportements DOM réutilisables.

> **Règle d'or** : Si un composant est utilisé dans plus d'une Feature, il doit être dans Shared.

### 2.3 Features (`src/app/features`)
C'est le cœur de l'application. Chaque dossier correspond à un domaine métier spécifique.

- **`auth/`** : Connexion, Inscription, Mot de passe oublié.
- **`student-dashboard/`** : Espace privé de l'étudiant (Vue des écoles, actus, candidatures).
- **`admin-dashboard/`** : Espace d'administration.
- **`establishment-dashboard/`** : Espace pour les reponsables d'établissements.
- **`news/`** : Page publique des actualités.
- **`orientation/`** : Module d'aide à l'orientation.
- **`home/`** : Page d'accueil publique.

## 3. Rôles des Fichiers Clés

### Services (Core)
Les services gèrent la "Vérité" de l'application.
- **`news.service.ts`** : Gère la récupération et le filtrage des actualités.
- **`orientation.service.ts`** : Logique du questionnaire et calcul des résultats d'orientation.
- **`auth.service.ts`** : Gestion de la session utilisateur (Login/Logout/Token).

### Composants (Features)
- **`news-list.component.ts`** : Gère l'affichage et le filtrage local des news publiques.
- **`student-layout.component.ts`** : Structure de la page dashboard étudiant (Sidebar + Content).

## 4. Guide de Maintenance et Scalabilité

### Comment ajouter une nouvelle fonctionnalité ?
1.  Créer un nouveau dossier dans `src/app/features/` (ex: `forum`).
2.  Créer les composants nécessaires (ex: `forum-list`, `forum-topic`).
3.  Définir les routes dans `app.routes.ts` (ou un fichier de route enfant).
4.  Si la fonctionnalité a besoin de données, créer un service dans `src/app/core/services/` (ex: `forum.service.ts`).

### Comment ajouter un composant réutilisable (ex: Bouton custom) ?
1.  Créer le composant dans `src/app/shared/components/`.
2.  L'importer dans les `imports: []` des composants Standalone qui en ont besoin.

### Bonnes Pratiques
- **CSS** : Utilisez Flexbox et Grid pour les layouts. Évitez les positions absolues sauf pour les icônes/décorations.
- **Typage** : Toujours définir des interfaces dans `core/models` pour les données API. Ne jamais utiliser `any`.
- **Performance** : Utilisez `OnPush` change detection si possible pour les tableaux et listes volumineuses.

## 5. Flux de Données (Data Flow)
L'application suit un flux unidirectionnel classique :
1.  **Component** appelle une méthode du **Service**.
2.  **Service** effectue l'appel HTTP et retourne un **Observable**.
3.  **Component** souscrit (`.subscribe` ou `| async`) et met à jour la vue.

---
*Document généré le 20/12/2025 pour assistance technique.*

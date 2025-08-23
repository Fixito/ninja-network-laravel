# 🥷 Ninja Network - Projet tutoriel Laravel

Un projet tutoriel complet démontrant l'utilisation de **Laravel 12**, **Inertia.js**, **React** et **shadcn/ui** pour créer une application de gestion de ninjas et de dojos.

## 📋 Table des matières

- [🚀 Installation](#-installation)
- [🎯 Fonctionnalités implémentées](#-fonctionnalités-implémentées)
- [🔧 Configuration](#-configuration)

## 🚀 Installation

### Prérequis

- PHP 8.2 ou supérieur
- Composer
- Node.js 18+ et npm
- SQLite (ou autre base de données)

### Étapes d'installation

1. **Cloner le repository**

    ```bash
    git clone https://github.com/votre-username/ninja-network-laravel.git
    cd ninja-network-laravel
    ```

2. **Installer les dépendances PHP**

    ```bash
    composer install
    ```

3. **Installer les dépendances Node.js**

    ```bash
    npm install
    ```

4. **Configuration de l'environnement**

    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

5. **Configuration de la base de données**

    ```bash
    # Le projet utilise SQLite par défaut
    touch database/database.sqlite
    ```

6. **Migrations et données de test**

    ```bash
    php artisan migrate:fresh --seed
    ```

7. **Lancer le développement**

    ```bash
    # Terminal 1 - Serveur Laravel
    php artisan serve

    # Terminal 2 - Build assets
    npm run dev
    ```

8. **Ouvrir l'application**
    - Naviguer vers `http://localhost:8000`

## 🎯 Fonctionnalités implémentées

### 📝 Gestion des Ninjas

#### ✅ Création de ninja

- Formulaire avec validation React Hook Form + Zod
- Champs : nom, niveau de compétence (0-100), biographie, dojo
- Validation temps réel côté client
- Validation sécurisée côté serveur
- Toast de confirmation

#### 👁️ Affichage des ninjas

- Liste paginée avec cartes attrayantes
- Affichage du niveau sous forme de barre de progression
- Couleurs dynamiques selon le niveau (débutant/intermédiaire/expert)
- Pagination en bas de page
- Responsive design

#### 🔍 Détails d'un ninja

- Page dédiée avec informations complètes
- Affichage du dojo d'appartenance
- Design card moderne
- Boutons d'actions (modifier/supprimer)

#### ❌ Suppression de ninja

- Boîte de dialogue de confirmation
- Protection contre suppression accidentelle
- États de chargement
- Toast de confirmation

### 🏛️ Gestion des Dojos

- Relation belongsTo/hasMany avec les ninjas
- Affichage dans le formulaire de création
- Informations complètes (nom, localisation, description)

## 🔧 Configuration

### 🗄️ Base de données

```php
// Configuration SQLite dans .env
DB_CONNECTION=sqlite
DB_DATABASE=/chemin/absolu/vers/database/database.sqlite
```

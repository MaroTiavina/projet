# 📘 API Integration Guide

## Vue d'ensemble

Le frontend est maintenant **prêt pour l'intégration backend** avec une architecture professionnelle qui permet un basculement facile entre données mock et API réelle.

---

## 🎯 Pour Activer le Backend

### Configuration Simple (1 ligne!)

**Fichier**: `src/environments/environment.ts`

```typescript
export const environment = {
    production: false,
    apiUrl: 'http://localhost:3000/api',  // ← URL de votre backend
    useMockData: false,  // ← Changez à false pour utiliser l'API réelle
    mockDelay: 1500
};
```

C'est tout ! Quand `useMockData = false`, toutes les requêtes vont vers le vrai backend.

---

## 📡 Endpoints Attendus par le Frontend

### 1. Login
**POST** `/api/auth/login`

**Request Body:**
```json
{
    "email": "string",
    "password": "string"
}
```

**Response (Success):**
```json
{
    "success": true,
    "token": "jwt-token-here",
    "user": {
        "id": "uuid",
        "email": "string",
        "name": "string",
        "role": "STUDENT" | "ESTABLISHMENT" | "ADMIN",
        "avatar": "string (url)",
        "createdAt": "ISO date string"
    },
    "stats": {  // OPTIONNEL - Seulement pour role = "ESTABLISHMENT"
        "totalStudents": number,
        "newApplications": number,
        "acceptedApplications": number,
        "totalCourses": number
    }
}
```

**Response (Error):**
```json
{
    "success": false,
    "error": "Invalid credentials",
    "code": "401"
}
```

---

### 2. Inscription Établissement
**POST** `/api/auth/register/establishment`

**Content-Type:** `multipart/form-data` (pour les fichiers)

**Fields:**
- `name`: string
- `type`: string
- `legalStatus`: string
- `registrationNumber`: string
- `foundationDate`: string (ISO date)
- `address`: string
- `city`: string
- `postalCode`: string
- `phone`: string
- `email`: string
- `website`: string (optional)
- `representativeName`: string
- `representativeTitle`: string
- `representativePhone`: string
- `representativeEmail`: string
- `documents.legalDocument`: File
- `documents.accreditation`: File
- `documents.otherDocs`: File[] (optional)
- `accreditationStatus`: string
- `programs`: string[] (JSON array)
- `capacity`: number
- `accountEmail`: string
- `password`: string

**Response:**
```json
{
    "success": true,
    "message": "Inscription envoyée avec succès",
    "userId": "uuid",
    "requiresVerification": true,
    "redirectUrl": "/login" (optional)
}
```

---

### 3. Inscription Étudiant
**POST** `/api/auth/register/student`

**Content-Type:** `multipart/form-data`

**Fields:**
- `firstName`: string
- `lastName`: string
- `birthDate`: string (ISO date)
- `birthPlace`: string
- `gender`: string
- `nationality`: string
- `cin`: string (optional)
- `address`: string
- `city`: string
- `phone`: string
- `email`: string
- `lastDiploma`: string
- `lastSchool`: string
- `graduationYear`: string
- `desiredField`: string
- `desiredLevel`: string
- `preferredEstablishment`: string (optional)
- `parentName`: string (optional, si mineur)
- `parentPhone`: string (optional, si mineur)
- `parentEmail`: string (optional, si mineur)
- `parentAddress`: string (optional, si mineur)
- `accountEmail`: string
- `password`: string
- `documents.birthCertificate`: File
- `documents.diploma`: File
- `documents.photo`: File
- `documents.otherDocs`: File[] (optional)

**Response:** Même format que l'inscription établissement

---

## 🏗️ Structure du Code

### 1. Contracts (DTOs)
**Fichier**: `core/models/api-contracts.ts`

Toutes les interfaces TypeScript pour Request/Response. Type-safe!

### 2. Service API Centralisé
**Fichier**: `core/services/api.service.ts`

Toutes les appels HTTP centralisés. Un seul point de modification.

**Méthodes:**
- `login(credentials: LoginRequest): Observable<LoginResponse>`
- `registerEstablishment(data): Observable<RegisterResponse>`
- `registerStudent(data): Observable<RegisterResponse>`

### 3. Services Adaptés
- `AuthService` utilise `ApiService` si `useMockData = false`
- `RegistrationService` utilise `ApiService` si `useMockData = false`

---

## 🔧 Configuration HttpClient

**IMPORTANT**: Assurez-vous que `HttpClient` est fourni dans votre app.

**Fichier**: `app.config.ts`

```typescript
import { provideHttpClient } from '@angular/common/http';

export const appConfig = {
    providers: [
        provideHttpClient(),
        // ... autres providers
    ]
};
```

---

## 🧪 Testing

### Mode Mock (Développement)
```typescript
// environment.ts
useMockData: true
```
→ Pas besoin de backend, data simulée

### Mode Real API
```typescript
// environment.ts
useMockData: false,
apiUrl: 'http://localhost:3000/api'
```
→ Connecte au vrai backend

---

## 🎨 Gestion des Fichiers

Le `ApiService` convertit automatiquement les objets en **FormData** quand des `File` sont détectés.

**Exemple:**
```typescript
const data = {
    name: 'Université',
    documents: {
        legalDocument: fileObject,  // File
        accreditation: fileObject2   // File
    }
};

// ApiService converts automatically to FormData!
apiService.registerEstablishment(data);
```

---

## ⚠️ Gestion des Erreurs

Toutes les erreurs API sont normalisées en `ApiError`:

```typescript
interface ApiError {
    success: false;
    error: string;
    code?: string;
    details?: any;
}
```

---

## 🚀 Prochaines Étapes (Pour le Backend)

1. Implémenter les 3 endpoints principaux
2. Retourner les structures JSON exactes
3. Gérer l'upload de fichiers (multipart/form-data)
4. Renvoyer le JWT token après login/registration
5. Implémenter la validation côté serveur

---

## 💡 Tips

- **CORS**: Configurez les headers CORS sur le backend
- **JWT**: Stocker le token et l'envoyer dans les futurs requêtes (header `Authorization: Bearer <token>`)
- **File Size**: Limiter la taille des fichiers (ex: 5MB max)
- **Validation**: Le frontend a déjà de la validation, mais toujours valider côté backend!

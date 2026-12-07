# Task Manager – React Frontend

**Frontend of the fullstack project "Task Manager".**
The backend is [Task_Manager_API](https://github.com/Deniska4308/Task_Manager_API) (FastAPI).

Web interface for managing personal tasks: register, log in, create and delete your own tasks, see your profile. Built as a practice project to learn React.

> 🇩🇪 **Kurzfassung:** Web-Oberfläche zur Verwaltung persönlicher Aufgaben (React, Material UI). Frontend des Fullstack-Projekts „Task Manager“ – das Backend (FastAPI) liegt im Repository [Task_Manager_API](https://github.com/Deniska4308/Task_Manager_API). Übungsprojekt. Deutsche Version: [weiter unten](#deutsch).

---

## Tech stack

- **React 19** (Create React App)
- **Material UI** (`@mui/material`, icons)
- `fetch` with `credentials: "include"` for cookie-based JWT authentication against the API

## Features

- Registration and login form (JWT is stored by the API as a cookie)
- Home page with a user card (name, role, default avatar)
- "My tasks": list loaded from the API with `skip`/`limit`, create a new task (title, description, category), delete a task
- Sorting (by title or date) and text search over the loaded tasks, done in the browser
- List of registered users

## Run locally

You need the backend running first: see [Task_Manager_API](https://github.com/Deniska4308/Task_Manager_API) (`uvicorn main:app --reload`, port 8000).

```bash
git clone https://github.com/Deniska4308/task_manager_react.git
cd task_manager_react

npm install
npm start
```

The app opens at <http://localhost:3000>.
The API address (`http://localhost:8000`) is currently hardcoded in the components; the API allows this origin through CORS.

## Project structure

```
src/
  pages/        AuthPage, HomePage
  components/   AuthForm, UserList, UI components (task grid, forms, user card, buttons)
  themes/       Material UI theme
```

## Known limitations (practice project)

- The API URL is hardcoded (no environment configuration yet).
- Editing a task and filtering by status or category are available in the API, but not yet in the interface.
- The interface texts are currently in Ukrainian only.
- No automated tests for the application components yet.

---

## Deutsch

### Task Manager – React-Frontend

**Frontend des Fullstack-Projekts „Task Manager“.** Das Backend ist [Task_Manager_API](https://github.com/Deniska4308/Task_Manager_API) (FastAPI).

Web-Oberfläche zur Verwaltung persönlicher Aufgaben: Registrieren, Anmelden, eigene Aufgaben anlegen und löschen, Profil ansehen. Übungsprojekt, um React zu lernen.

**Technologien:** React 19 (Create React App), Material UI, `fetch` mit Cookies für die JWT-Authentifizierung.

**Funktionen:** Registrierung und Login, Startseite mit Benutzerkarte (Name, Rolle, Standard-Avatar), „Meine Aufgaben“ (laden, anlegen, löschen), Sortieren (nach Titel oder Datum) und Textsuche im Browser, Liste der registrierten Benutzer.

**Starten:** zuerst das Backend starten (Port 8000), dann `npm install` und `npm start` – die App läuft unter <http://localhost:3000>.

**Bekannte Einschränkungen:** Die API-Adresse ist im Code fest eingetragen, Bearbeiten und Filtern von Aufgaben sind in der API vorhanden, aber noch nicht in der Oberfläche, die Texte der Oberfläche sind bisher nur auf Ukrainisch, bisher keine automatisierten Tests für die Komponenten.

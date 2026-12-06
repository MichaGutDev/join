# Join – Kanban Project Management Tool 📋

Join is a Kanban-style project management tool, built as a group project in the Developer Akademie Fullstack course with plain HTML, CSS and JavaScript (no framework, no build tools) and Firebase as backend.

This repository is my portfolio copy of the project. It runs on its own Firebase project with demo data, so the live version stays stable independently of the original team repository ([MichaGutDev/join-3236](https://github.com/MichaGutDev/join-3236)).

## Live Demo

👉 **[Open Join](https://michagutdev.github.io/join/)**: use **Guest Log in** to try it without an account.

## Preview

![Join summary view](assets/imgs/preview.png)

![Join board view](assets/imgs/preview-2.png)

## Features

- **Login and sign up** with Firebase Authentication, including a guest login
- **Summary** with task counts per phase, the next urgent deadline and a time-dependent greeting
- **Board** with four columns (To do, In progress, Await feedback, Done), search, drag and drop and a hint for empty columns
- **Tasks**: add, view, edit and delete tasks with title, description, due date, priority, category, assigned contacts and subtasks
- **Subtasks**: add, edit and delete, with the completion shown as a progress bar on the task card
- **Contacts**: add, edit and delete contacts, each with its own colour and initials; deleting a contact also removes it from all tasks
- **Responsive** layout from 320 px, with a hint to rotate the device on phones in landscape mode
- **Legal notice, privacy policy and help page**

## Project Structure

```
join/
├── index.html    # Login page
├── script.js     # Shared logic (user menu, logout)
├── style.css     # Global styles (reset, layout, sidebar)
├── html/         # All other pages
├── js/           # One module per feature (auth, board, tasks, contacts, summary, ...)
├── styles/       # CSS, one file per area (variables.css holds the colours)
├── seed/         # Demo data for the Realtime Database
└── assets/       # Fonts, icons and images
```

## Tech Stack

- HTML5, CSS3 and vanilla JavaScript (ES modules)
- Multi-page application
- Firebase Authentication and Firebase Realtime Database
- JSDoc for code documentation
- Git and GitHub for version control

## Team

- **Micha Gut**: project setup, login, sign up and guest login with Firebase Authentication, summary page, contacts area (list, details, add, edit and delete), drag and drop and search on the board, legal notice, privacy policy and help page, responsive layout for login, navigation, summary, contacts and the legal pages
- **Robert van den Boom**: board rendering and task dialogs (view, add, edit), add task form with validation, subtasks, assigned-to dropdown with search and keyboard navigation, Firebase connection for tasks, mobile menu for moving tasks, responsive layout for board and add task

## Quick Start

1. Clone the repository:

```bash
git clone https://github.com/MichaGutDev/join.git
cd join
```

2. Start a local web server and open `index.html`, for example with the Live Server extension in VS Code. Opening the files directly from the file system does not work because the scripts are ES modules.
3. The Firebase connection is configured in `js/firebase-config.js`. To use your own Firebase project, follow the steps below.

## Own Firebase Project and Demo Data

1. Create a Firebase project and a **Realtime Database** (for example in `europe-west1`).
2. In **Authentication**, enable the **Email/Password** and **Anonymous** sign-in methods.
3. Register a web app and copy its config into `js/firebase-config.js` (check that `databaseURL` is included).
4. Set the database rules so that only signed-in users (guests included) can read and write:

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "contacts": { ".read": "auth != null", ".write": "auth != null" },
    "tasks": { ".read": "auth != null", ".write": "auth != null" }
  }
}
```

5. Import `seed/demo-data.json` in the Realtime Database (⋮ menu → **Import JSON**) to get ten demo contacts and ten demo tasks. Importing at the root replaces all existing data, so it also works as a reset of the demo.

## How It Works (Overview)

- Almost every page loads `script.js` for the user menu and logout (only the two external legal pages do not). Pages that need a login also load `js/auth-check.js`, which sends visitors without a session back to `index.html` and shows the initials of the user in the header.
- `js/auth.js` handles login, guest login and sign up. A new user also gets an entry in the contact list.
- `js/db.js` reads, saves and deletes tasks and contacts for the board and the task form. The contact list, the summary, the sign up and the login check use the Realtime Database directly in their own files. The board, the summary and the contact list listen to the data and update themselves when it changes.
- `js/board.js` renders the four columns and opens the task dialogs (view, add, edit), `js/move-tasks.js` moves tasks by drag and drop. The task dialog uses the form from `js/task-form.js`, which also runs on the add task page. The subtasks, the assigned contacts and the category are handled in their own modules (`js/subtasks.js`, `js/assigned-to.js`, `js/category-select.js`).
- HTML for tasks, forms, subtasks and contacts is created in the template files (`templates.js`, `subtask-templates.js`, `contact-templates.js`), so the logic files stay mostly free of markup.
- The main colours are defined as variables in `styles/variables.css`. Each area has its own CSS file, loaded on the pages that need it.

## License

> [!NOTE]
> This is a learning project from the Developer Akademie Fullstack course. Assets such as icons, fonts and images may be subject to their own licenses.

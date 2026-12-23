# CodeVisual

Interactive visual debugger for **Java**, **C++**, **C**, **Python**, **HTML**, **CSS**, and **JavaScript**.

## Run

```bash
npm start
```

Open **http://127.0.0.1:3000** in your browser.

### Optional: Real Google OAuth 2.0 Sign-In

Set `GOOGLE_CLIENT_ID` before starting the server:

```powershell
$env:GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"; npm start
```

Without `GOOGLE_CLIENT_ID`, CodeVisual uses local Gmail sign-in saved in `data/auth_store.json`.

## Project Structure

```text
├── package.json
├── README.md
├── .gitignore
├── public/
│   ├── index.html
│   ├── assets/
│   │   ├── knowmigo-logo.png
│   │   ├── symbol.svg
│   │   ├── styles/
│   │   │   └── app.css
│   │   ├── js/
│   │   │   ├── app.js              # Main React app & visual debugger UI
│   │   │   ├── editor.js           # CodeMirror editor bundle
│   │   │   ├── web-preview.js      # Live HTML/CSS/JS preview & JS debugger
│   │   │   ├── auth-client.js      # Gmail / Google OAuth sign-in modal
│   │   │   └── lang/               # Language pack loaders (python, html, css, javascript)
│   │   └── workers/
│   │       ├── python.worker.js
│   │       └── cpp.worker.js
│   └── java/
│       ├── java-runtime.js
│       └── java.worker.js
└── server/
    ├── index.js                    # HTTP server & API router
    ├── auth.js                     # Gmail / Google OAuth & session persistence
    ├── runners.js                  # JDK 17, Python, and MSVC C/C++ runners
    └── tracers/
        ├── java-recorder.java
        ├── python-tracer.py
        └── clang-tracer.js
```

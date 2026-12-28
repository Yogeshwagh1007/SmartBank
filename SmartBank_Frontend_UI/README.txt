SMARTBANK FRONTEND UI - SETUP

1. Extract this ZIP.
2. Copy the contents into your existing C:\SmartBank\frontend folder.
   Allow replacement of files when asked. This package contains the src folder,
   index.html and package.json for the frontend UI.
3. Open VS Code terminal in C:\SmartBank\frontend.
4. Run:
      npm install
      npm run dev
5. Open the local URL printed by Vite (usually http://localhost:5173).

FEATURES
- Login and Signup
- Dashboard
- Transactions search and filter
- Profile
- Settings toggles
- Responsive sidebar navigation
- Demo signup/login using browser localStorage

IMPORTANT
This is a learning/demo frontend only. It stores demo credentials in browser
localStorage and uses sample balances/transactions. Do NOT use real passwords,
real banking details, or real money. Real authentication, database, APIs and
security must be implemented in the Spring Boot backend later.

DEMO FLOW
1. Open /signup and create a demo account.
2. Login using the same email and password.
3. Explore Dashboard, Transactions, Profile and Settings.
4. Logout from the left sidebar.

# InventoryPro — Digital Inventory & Sales Management System

Premium full-stack inventory and sales management platform.

## Current Status (Frontend Ready for Netlify)

✅ Complete premium frontend with demo data  
✅ Landing page, Auth pages, Admin portal, User portal  
✅ Charts, tables, responsive design, animations  
⚠️ Backend (Node/Express/MongoDB) not yet connected — currently using demo data  

**Demo Accounts**
- **Admin**: `admin@inventory.com` / `admin123` → `/admin/login`
- **User**: `user@example.com` / `password123` → `/login`

---

## Deploy Frontend to Netlify (Recommended)

### Option 1 — Drag & Drop (Easiest)

1. On your computer, open terminal in the `frontend` folder:
   ```bash
   cd digital-inventory-system/frontend
   npm install
   npm run build
   ```
2. Go to [https://app.netlify.com](https://app.netlify.com) → **Sites** → **Add new site** → **Deploy manually**
3. Drag the `dist` folder that was created after `npm run build`

### Option 2 — GitHub + Netlify (Recommended for continuous deploy)

1. Push the whole project to GitHub
2. In Netlify:
   - New site from Git
   - Select your repo
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
3. Deploy

The `netlify.toml` and `_redirects` files are already configured for React Router (SPA).

---

## Local Development

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

---

## Project Structure

```
digital-inventory-system/
├── frontend/                 ← Deploy this to Netlify
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/         ← AuthContext (demo mode)
│   │   ├── layouts/          ← Public, Admin, User layouts
│   │   ├── pages/
│   │   │   ├── admin/        ← Dashboard, Products, Sales, etc.
│   │   │   ├── auth/         ← Login, Register, Forgot Password
│   │   │   └── user/         ← User dashboard
│   │   ├── types/
│   │   └── utils/
│   ├── netlify.toml
│   └── package.json
├── backend/                  ← Coming next (Node + Express + MongoDB)
└── README.md
```

---

## Pages Available

| Route | Description |
|-------|-------------|
| `/` | Premium landing page |
| `/features` | Features |
| `/about` | About |
| `/contact` | Contact form |
| `/login` | User login (email + Google demo) |
| `/register` | Registration |
| `/forgot-password` | Password reset |
| `/admin/login` | Separate admin login |
| `/admin/dashboard` | Admin dashboard + charts |
| `/admin/products` | Product management |
| `/admin/sales` | Sales management |
| `/admin/customers` | Customers |
| `/admin/suppliers` | Suppliers |
| `/admin/reports` | Reports & analytics |
| `/dashboard` | User dashboard |

---

## Next Steps (Backend)

Backend with real MongoDB, Google OAuth, JWT, product CRUD, sales with stock deduction, PDF invoices, etc. will be added in the next phase.

For now the frontend is fully navigable and ready to host on Netlify with beautiful demo data.

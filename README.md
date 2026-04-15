# Lankesh Portfolio — Electrical Engineer

A full-stack portfolio website for **Lankesskumar A/L Selvakkumaran**, Charge Man A0 / Electrical & Electronics Technician. Built with Next.js, TypeScript, and MongoDB.

## ✨ Features
- Stunning EE-themed dark UI (circuit board aesthetics, amber/green palette)
- Fully editable via admin panel (no code needed)
- Certificate gallery with image upload + lightbox
- MBOT Juruteknik Bertauliah badge
- Animated hero with typing effect
- Experience timeline
- Resume download
- Mobile responsive

## 🚀 Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Create `.env.local` (copy from example)
```bash
cp .env.local.example .env.local
```
Fill in:
| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `NEXTAUTH_SECRET` | Random secret (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Your full URL e.g. `https://lankesh.vercel.app` |
| `ADMIN_USERNAME` | Admin login username |
| `ADMIN_PASSWORD` | Admin login password |

### 3. Run locally
```bash
npm run dev
# → http://localhost:3000
```

### 4. Deploy to Vercel
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Add all env variables in Vercel Dashboard → Settings → Environment Variables
4. Deploy!

## 📂 Admin Panel
Visit `/admin` → login → edit everything:
- **Profile** — name, bio, photo, resume PDF, MBOT cert details, stats
- **Skills** — add/remove skill categories and items
- **Experience** — work history + education with CGPA
- **Certificates** — upload certificate images (Charge Man cert, etc.) + list professional courses

## 🎨 Design
- **Fonts**: Orbitron (headings) · Share Tech Mono (code) · Exo 2 (body) · Rajdhani (UI)
- **Colors**: Amber `#f59e0b` + Green `#22c55e` on deep dark `#080b0e`
- **Theme**: Industrial circuit-board / electrical engineering

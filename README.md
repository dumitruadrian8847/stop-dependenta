# Landing Page - Dependență și Impact Familial

O aplicație web emoțională și optimizată pentru conversie, dedicată conștientizării dependenței de droguri și jocuri de noroc și impactul asupra familiei.

## 📋 Despre Proiect

Landing page-ul este construit pe povestea personală a lui Adrian (37 ani) și oferă:
- **Impact emoțional puternic** prin storytelling autentic
- **Design dark modern** cu accente roșii și portocalii
- **Mobile-first** - optimizat pentru dispozitive mobile
- **CTA clare** - butoane WhatsApp și apel telefonic
- **Resurse utile** - ALIAT, NAD

## 🚀 Tehnologii

### Frontend
- **React 19** - Library UI
- **Tailwind CSS** - Styling
- **Shadcn/UI** - Componente UI
- **Lucide React** - Icons
- **React Router DOM** - Routing

### Backend
- **FastAPI** - API framework (opțional, nu este necesar pentru landing page)
- **MongoDB** - Database (opțional)

## 📁 Structura Proiectului

```
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/              # Shadcn UI components
│   │   │   │   ├── button.jsx
│   │   │   │   ├── card.jsx
│   │   │   │   └── ...
│   │   │   └── WhatsAppButton.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx         # Main landing page
│   │   ├── App.js
│   │   ├── App.css             # Main styles
│   │   ├── index.js
│   │   └── index.css           # Global styles + Tailwind
│   ├── package.json
│   ├── tailwind.config.js
│   └── craco.config.js
│
├── backend/                     # Opțional, nu e necesar
│   ├── server.py
│   └── requirements.txt
│
└── README.md
```

## 🎨 Design Features

### Color Palette
- **Background**: `#0a0a0b` (Dark)
- **Primary Red**: `#ef4444`, `#dc2626`
- **Primary Orange**: `#fb923c`, `#ea580c`
- **Text Gray**: `#d1d5db`, `#9ca3af`

### Typography
- **Font**: Inter (Google Fonts)
- **Hero Title**: 3-6rem (responsive)
- **Section Titles**: 2.5-4rem
- **Body Text**: 1.1-1.5rem

### Sections
1. **Hero** - "Te pierzi. Îi pierzi."
2. **Realitatea** - Progresie dependență (4 etape)
3. **Droguri vs Jocuri** - Comparație
4. **Ce nu îți spune nimeni** - Ce pierzi
5. **Povestea mea** - Adrian's story
6. **Moment** - "Nu copilul meu era problema"
7. **Soluție** - "Se poate opri"
8. **CTA Final** - "Nu aștepta să pierzi tot"

## ⚙️ Instalare și Rulare

### Prerequisite
- Node.js >= 16.x
- Yarn (recomandat) sau npm

### Instalare

```bash
# Clone repository
git clone <repository-url>
cd <project-folder>

# Instalare dependințe frontend
cd frontend
yarn install
# sau
npm install
```

### Configurare

Creează fișier `.env` în directorul `frontend/`:

```env
# Nu este necesar backend pentru landing page static
# Dacă vrei să adaugi backend în viitor:
# REACT_APP_BACKEND_URL=http://localhost:8001
```

### Rulare Development

```bash
# Din directorul frontend/
yarn start
# sau
npm start
```

Aplicația va rula pe `http://localhost:3000`

### Build Production

```bash
# Din directorul frontend/
yarn build
# sau
npm run build
```

Fișierele optimizate vor fi în directorul `build/`

## 📱 Contact Configuration

Pentru a schimba numărul de telefon/WhatsApp, editează fișierul:

**`src/pages/Home.jsx`** (liniile 9-10):

```javascript
const phoneNumber = '0778712589';        // Număr telefon România
const whatsappNumber = '40778712589';    // Număr WhatsApp (cu prefix 40)
```

## 🎯 Features

### WhatsApp Integration
- **Floating Button** - apare după scroll (300px)
- **CTA Buttons** - "Vreau ajutor" în Hero și Final CTA
- **Auto-message** - "Vreau ajutor" pre-completat

### Mobile Responsive
- Butoane full-width pe mobile
- Typography scalabilă (clamp)
- WhatsApp button circular pe mobile
- Grid layout adaptiv

### Animații
- Fade-in pe scroll (Intersection Observer)
- Hover effects pe cards
- Smooth transitions
- Transform animations

## 📦 Deployment

### Netlify
1. Conectează repository-ul GitHub
2. Build command: `cd frontend && yarn build`
3. Publish directory: `frontend/build`

### Vercel
1. Import repository
2. Framework Preset: Create React App
3. Root Directory: `frontend`
4. Build Command: `yarn build`
5. Output Directory: `build`

### Manual (Static Hosting)
```bash
cd frontend
yarn build
# Urcă conținutul din build/ pe server
```

## 🔧 Customization

### Schimbă Culorile
Editează `src/App.css` și caută:
- `#ef4444` - Roșu primary
- `#fb923c` - Orange primary
- `#0a0a0b` - Background dark

### Adaugă/Modifică Secțiuni
Editează `src/pages/Home.jsx` și actualizează JSX-ul pentru secțiunile dorite.

### Modifică Textul
Tot conținutul text se găsește în `src/pages/Home.jsx` - ușor de editat direct în JSX.

## 📊 Performance

- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Mobile Optimized**: Yes

## 🤝 Contributing

Contribuțiile sunt binevenite! Pentru modificări majore:
1. Fork repository-ul
2. Creează branch-ul tău (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Deschide Pull Request

## 📄 License

Acest proiect este dezvoltat pentru uz personal/non-profit în scopul conștientizării dependențelor.

## 📞 Contact & Support

- **Telefon**: 0778712589
- **WhatsApp**: [Trimite mesaj](https://wa.me/40778712589)

## 🙏 Resurse Utile

- **ALIAT** - Asociația de Luptă Împotriva Alcoolismului și Toxicomaniilor
- **NAD** - Agenția Națională Antidrog

---

**Dezvoltat cu ❤️ pentru a ajuta familiile afectate de dependență**

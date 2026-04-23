# 🌸 Guía de Personalización — Template Floristería

---

## ✅ Requisitos
```bash
npm install && npm run dev
```

---

## 📝 Paso 1 — Datos del negocio
`src/data/content.js` → sección `business`:
```js
name:     "Flores Valentina",
phone:    "+52 55 1234 5678",
whatsapp: "5215512345678",
delivery: "Entrega a domicilio — CDMX y área metropolitana",
```

---

## 🌺 Paso 2 — Catálogo de productos
`content.js` → `catalog`. Por cada producto:
- `name` — Nombre del arreglo
- `category` — Tipo (Rosas, Mix, Cajas, Bodas, Plantas, Eventos)
- `occasion` — Para filtros: Amor & Romance / Cumpleaños / Aniversario / Bodas & Eventos / Regalo
- `price` — Precio con formato `"$650"` o `"Desde $800"`
- `image` — URL de foto real (Cloudinary recomendado)
- `popular: true` — Badge "Popular" en la card

---

## 💬 Paso 3 — Mensaje de WhatsApp
`content.js` → `order.whatsappMessage`:
```js
"Hola, me gustaría hacer un pedido de flores. ¿Me pueden ayudar?"
```

---

## 🖼️ Paso 4 — Galería
`content.js` → `gallery.images`. Reemplaza las URLs de Unsplash por fotos reales de tus arreglos. Usa [Cloudinary](https://cloudinary.com) para hospedar tus imágenes.

---

## 🎨 Paso 5 — Colores
`src/styles/theme.js`:
```js
primary:    "#2d4a3e",  // Verde botánico → tu color principal
blush:      "#f0c4c4",  // Rosa pálido → detalles suaves
cream:      "#faf6f1",  // Crema → fondo base
gold:       "#c9a96e",  // Dorado → ornamentos
```

---

## 🏷️ Paso 6 — Logo
`src/components/ui/PlaceholderLogo.jsx` → reemplaza el SVG floral por tu logo:
```jsx
<img src="/logo.svg" alt="Logo" style={{ height: s.i }} />
```

---

## 🚀 Deploy
```bash
npm run build
```
Conecta en [vercel.com](https://vercel.com).

---

**AlphaDev Studios** · [alphadevstudios.com](https://alphadevstudios.com)

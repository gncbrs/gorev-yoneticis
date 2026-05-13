# 📋 Görev Yöneticisi

React, TypeScript ve Vite ile geliştirilmiş modern bir görev yönetim uygulaması. Kullanıcılar görev ekleyebilir, listeleyebilir, güncelleyebilir ve silebilir. Veriler LocalStorage ile kalıcı olarak saklanır.

## 📸 Ekran Görüntüsü

![Uygulama Ekran Görüntüsü](./ExampleScreenShot.png)

## 🚀 Özellikler

- ✅ **Görev Ekleme** — Başlık ve açıklama ile yeni görev oluşturma
- ✅ **Görev Listeleme** — Tüm görevleri kart görünümünde listeleme
- ✅ **Görev Güncelleme** — Mevcut görevleri düzenleme
- ✅ **Görev Silme** — İstenmeyen görevleri kaldırma
- ✅ **Veri Kalıcılığı** — LocalStorage ile tarayıcı kapatılsa bile verilerin korunması
- ✅ **Form Validasyonu** — Boş başlık girişinin engellenmesi

## 🔧 Kullanılan Teknolojiler

| Teknoloji | Versiyon | Açıklama |
|-----------|----------|----------|
| React | 19.2.6 | UI kütüphanesi |
| TypeScript | 6.0.2 | Tip güvenliği |
| Vite | 8.0.12 | Build tool & dev server |
| Tailwind CSS | 4.3.0 | Utility-first CSS framework |
| ESLint | 10.3.0 | Kod kalitesi kontrolü |

## 📁 Proje Yapısı

```
gorev-yoneticisi/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── Components/
│   │   ├── TaskForm.tsx       # Görev ekleme ve güncelleme formu
│   │   └── TaskItem.tsx       # Tekil görev kartı bileşeni
│   ├── Pages/
│   │   └── Home.tsx           # Ana sayfa (CRUD işlemleri)
│   ├── Interfaces/
│   │   └── ITask.ts           # TypeScript arayüz tanımı
│   ├── App.tsx                # Kök bileşen
│   ├── main.tsx               # Giriş noktası
│   └── index.css              # Global stiller (Tailwind)
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 📦 Kurulum

### Ön Gereksinimler

- [Node.js](https://nodejs.org/) (v18 veya üzeri)
- npm veya yarn

### Adımlar

```bash
# 1. Projeyi klonla
git clone https://github.com/gncbrs/gorev-yoneticis.git

# 2. Proje dizinine gir
cd gorev-yoneticis

# 3. Bağımlılıkları yükle
npm install

# 4. Geliştirme sunucusunu başlat
npm run dev
```

Uygulama varsayılan olarak [http://localhost:5173](http://localhost:5173) adresinde çalışacaktır.

## 🛠️ Kullanılabilir Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Projeyi production için derler |
| `npm run preview` | Production build'i önizler |
| `npm run lint` | ESLint ile kod kontrolü yapar |

## 🌐 Canlı Demo

🔗 [Netlify üzerinde canlı demo](https://gorev-yoneticisi.netlify.app)

## 👨‍💻 Geliştirici

**Gönenç Barış Bezik** — Web Geliştirme JS Projesi

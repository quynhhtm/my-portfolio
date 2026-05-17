# Dev Portfolio — Next.js 15

Portfolio cá nhân dành cho lập trình viên, xây dựng với Next.js 15 App Router, TypeScript và Tailwind CSS.

## Công nghệ sử dụng

- **Next.js 15** — App Router, Server Components
- **TypeScript** — Type-safe toàn bộ project
- **Tailwind CSS** — Styling
- **Google Fonts** — Syne + JetBrains Mono

## Bắt đầu

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Chạy development server

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

### 3. Build production

```bash
npm run build
npm start
```

## Cấu trúc thư mục

```
my-portfolio/
├── app/
│   ├── layout.tsx       ← Root layout + metadata SEO
│   ├── page.tsx         ← Trang chủ
│   └── globals.css      ← Global styles
├── components/
│   ├── Navbar.tsx       ← Navigation responsive
│   ├── Hero.tsx         ← Hero section + animation
│   ├── Skills.tsx       ← Tech stack grid
│   ├── Projects.tsx     ← Danh sách projects
│   ├── ProjectCard.tsx  ← Card component
│   └── Contact.tsx      ← Contact + footer
├── lib/
│   └── projects.ts      ← Dữ liệu (sửa tại đây!)
├── public/
│   └── resume.pdf       ← Thêm CV của bạn vào đây
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## Cách tùy chỉnh

### Thông tin cá nhân
Sửa file `lib/projects.ts`:

```ts
export const personalInfo = {
  name: "Tên của bạn",
  role: "Your Role",
  bio: "Mô tả về bản thân...",
  email: "email@example.com",
  github: "https://github.com/username",
  linkedin: "https://linkedin.com/in/username",
  stats: {
    projects: "10+",
    experience: "1yr",
    openSource: "2",
  },
};
```

### Thêm project mới
Thêm vào mảng `projects` trong `lib/projects.ts`:

```ts
{
  id: "my-project",
  title: "Tên Project",
  description: "Mô tả ngắn gọn...",
  tags: ["Next.js", "TypeScript"],
  github: "https://github.com/...",
  live: "https://...",
  icon: "🚀",
  featured: true,   // true = hiển thị ở featured section
}
```

### Thêm CV
Đặt file `resume.pdf` vào thư mục `public/`.

## Deploy lên Vercel

```bash
# Cài Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Hoặc kết nối GitHub repo với [vercel.com](https://vercel.com) để tự động deploy khi push code.

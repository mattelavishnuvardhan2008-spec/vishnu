# 📚 Class Code - Lab Sharing Platform

A modern, lightweight web application designed to help students share and copy lab code seamlessly. 

This platform features a secure, password-protected Admin Dashboard where the admin can upload PDFs or images of code (which are automatically converted to copyable text via OCR), and a public Visitor interface where classmates can easily view, navigate, and copy the code for their labs.

🌐 **Live Website:** [https://vishnu-alpha.vercel.app](https://vishnu-aplha.vercel.app)

---

## ✨ Features

### 👨‍💻 Admin Dashboard (Secured)
* **Secure Login:** Protected by Supabase Authentication.
* **PDF & Image to Text:** Upload a PDF or an image (PNG/JPG), and the app will automatically extract the code using **Tesseract.js** and **PDF.js**.
* **Line-by-Line Accuracy:** Smart Y-coordinate detection ensures the extracted code retains its original line breaks and formatting.
* **Subject Management:** Upload code categorized by ML, OS, CM, DV, and CN.
* **Publish & Draft:** Save code as a draft or publish it instantly for visitors.
* **Individual Deletion:** Delete specific week codes easily from the admin panel.


### 🎓 Visitor Interface (Public)
* **No Login Required:** Instant access for classmates.
* **Subject Sidebar:** Navigate between Machine Learning, Operating Systems, Compiler Design, Data Visualization, and Computer Networks.
* **AI-Style Copyable Blocks:** Beautiful, syntax-highlighted code blocks with a one-click "Copy" button.
* **Week Navigator:** A right-hand sidebar that acts as a Table of Contents to jump directly to specific weeks.
* **Fully Responsive:** Looks great on desktop, tablet, and mobile.

---

## 🛠️ Tech Stack

* **Framework:** Next.js 14 (App Router)
* **Styling:** Tailwind CSS
* **Database & Auth:** Supabase (PostgreSQL + Row Level Security)
* **File Storage:** Supabase Storage
* **Code Highlighting:** Shiki
* **PDF Parsing:** PDF.js
* **Image OCR:** Tesseract.js
* **Deployment:** Vercel

---

## 🚀 Local Development Setup

Want to run this project locally? Follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/mattelavishnuvardhan2008-spec/vishnu.git
cd vishnu
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Environment Variables
Create a `.env.local` file in the root of your project and add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set up the Database (Supabase)
Run the following SQL in your Supabase SQL Editor to create the necessary table and security policies:

```sql
create table public.snippets (
  id uuid default gen_random_uuid() primary key,
  subject text not null check (subject in ('ML','OS','CM','DV','CN')),
  week integer not null,
  title text not null,
  language text not null default 'plaintext',
  code text not null,
  original_file_url text,
  is_published boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.snippets enable row level security;

-- Allow visitors to read only published code
create policy "anon read published"
  on public.snippets for select
  to anon
  using (is_published = true);

-- Allow admin full access
create policy "admin full access"
  on public.snippets for all
  to authenticated
  using (true)
  with check (true);
```

### 5. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🎨 Design System

The application uses a custom blue color palette designed for optimal readability and a professional developer-tool aesthetic:
* **Darkest Blue (`#0D47A1`):** Used for the top bar, active sidebar states, and primary buttons.
* **Mid Blue (`#42A5F5`):** Used for borders, focus rings, and hover states.
* **Lighter Blue (`#90CAF9`):** Used for icons and subtle accents.
* **Lightest Blue (`#E3F2FD`):** Used as the primary background color.

---

## 👨‍💻 Author

**Vishnu Vardhan**
* Website: [vishnuvardhanportfolio-nine.vercel.app](https://vishnuvardhanportfolio-nine.vercel.app)
* GitHub: [@mattelavishnuvardhan2008-spec](https://github.com/mattelavishnuvardhan2008-spec)

---
*Made with ❤️ for sharing lab code easily.*

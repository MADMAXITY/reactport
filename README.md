# Portfolio Website - Shankar

A modern, premium portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Showcasing AI + Web3 engineering projects with a focus on production systems and end-to-end development.

## 🚀 Features

- **Modern Design**: Dark-first premium aesthetic with glassmorphism and gradient effects
- **Smooth Animations**: Framer Motion-powered transitions and micro-interactions
- **Project Showcase**: MDX-based project pages with full-text content
- **Tag Filtering**: Filter projects by technology and domain tags
- **Contact Form**: Integrated with Resend for email delivery
- **Responsive**: Mobile-first design that works on all devices
- **Performance**: Optimized for speed with Next.js 14 App Router
- **SEO Ready**: Proper metadata and OpenGraph tags

## 📁 Structure

```
reactport/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact form with Resend
│   ├── experience/        # Professional experience
│   ├── projects/          # Projects grid and details
│   ├── skills/            # Tech stack showcase
│   ├── api/               # API routes (contact form)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/                # Base UI components
│   ├── layout/            # Navbar, Footer
│   ├── sections/          # Page sections
│   └── cards/             # Card components
├── content/               # MDX content
│   └── projects/          # Project MDX files
├── lib/                   # Utilities
│   ├── utils.ts           # Helper functions
│   ├── constants.ts       # Site config
│   └── mdx.ts             # MDX processing
└── public/                # Static assets
```

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Content**: MDX (Markdown + JSX)
- **Email**: Resend API
- **UI Components**: Custom + shadcn/ui patterns
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**

```bash
cd reactport
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root:

```env
RESEND_API_KEY=your_resend_api_key
RESEND_TO_EMAIL=your_email@example.com
```

4. **Run the development server**

```bash
npm run dev
```

5. **Open the application**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Site Configuration

Edit `lib/constants.ts` to update:
- Personal information (name, email, location)
- Social links (GitHub, Twitter)
- Navigation links
- Project tags

### Adding Projects

1. Create a new `.mdx` file in `content/projects/`
2. Add front matter with project metadata:

```mdx
---
title: "Project Name"
one_liner: "Brief description"
year: 2025
stack: ["Tech", "Stack"]
status: "In Production"
tags: ["ai", "web3"]
links:
  demo: ""
  repo: ""
  docs: ""
---

## Content here...
```

### Styling

- Colors and theme: `tailwind.config.ts`
- Global styles: `app/globals.css`
- Component styles: Tailwind utility classes

## 📧 Contact Form

The contact form uses Resend for email delivery. Make sure to:

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add it to `.env.local`
4. For production, verify your domain in Resend

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

1. Build the project: `npm run build`
2. Deploy the `.next` folder
3. Ensure environment variables are set

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Resend](https://resend.com/)
- [Lucide Icons](https://lucide.dev/)

---

Built by Shankar | [GitHub](https://github.com/MADMAXITY) | [Twitter](https://x.com/shankarj888)

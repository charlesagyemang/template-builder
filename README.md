# 📧 Email Template Builder

A powerful, drag-and-drop email template builder built with Next.js, featuring real-time preview, S3 image uploads, and HTML export.

## 📋 Planning Documents

This project has been thoroughly planned out. Check out these documents:

1. **[docs/PLAN.md](./docs/PLAN.md)** - Complete project overview, tech stack, features, and architecture
2. **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Visual diagrams, data flows, and component structure
3. **[docs/TECH_STACK_COMPARISON.md](./docs/TECH_STACK_COMPARISON.md)** - Detailed comparison of technology choices
4. **[docs/FEATURES.md](./docs/FEATURES.md)** - Feature breakdown and implementation roadmap

## 🎯 Quick Overview

### Core Features
- ✨ **Drag & Drop Interface** - Intuitive component palette and canvas
- 🎨 **Rich Component Library** - Text, Images, Buttons, Sections, Columns, and more
- 📤 **S3 Image Upload** - Direct browser uploads with presigned URLs
- 🎨 **Advanced Styling** - Typography, colors, spacing, borders, and more
- 👁️ **Real-time Preview** - See changes instantly
- 📱 **Responsive Design** - Mobile and desktop previews
- 💾 **Template Management** - Save, load, and organize templates
- 📄 **HTML Export** - Email-safe HTML with inline CSS

### Recommended Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Drag & Drop**: @dnd-kit
- **Rich Text**: TipTap
- **State**: Zustand
- **Image Upload**: AWS SDK v3 (S3)
- **Forms**: React Hook Form + Zod

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- AWS S3 bucket with credentials

### Installation
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📐 Project Structure (Planned)

```
template-builder/
├── app/                    # Next.js App Router
│   ├── (builder)/         # Builder routes
│   ├── api/               # API routes (upload, templates, export)
│   └── layout.tsx
├── components/
│   ├── builder/           # Builder UI components
│   ├── email/             # Email component library
│   └── ui/                # shadcn/ui components
├── lib/
│   ├── dnd/               # Drag & drop utilities
│   ├── email/             # Email HTML generation
│   └── s3/                # S3 upload helpers
├── stores/                # Zustand stores
└── types/                 # TypeScript definitions
```

## 🎨 Key Design Decisions

### Why @dnd-kit?
- Modern, lightweight, performant
- Excellent accessibility
- Great TypeScript support
- Perfect for this use case

### Why TipTap?
- Built on ProseMirror (mature)
- Headless (full UI control)
- Great extensions
- Modern and actively maintained

### Why Zustand?
- Simple API, tiny bundle (~1KB)
- No providers needed
- Perfect for medium complexity apps
- Excellent TypeScript support

### Why Custom HTML Builder?
- Full control over email-safe HTML
- No external dependencies
- Optimized for our specific needs
- Table-based layouts for email compatibility

## 📧 Email Compatibility

This builder focuses on email-safe HTML:
- ✅ Table-based layouts (no flexbox/grid)
- ✅ Inline CSS only
- ✅ Web-safe fonts with fallbacks
- ✅ Mobile responsive (media queries)
- ✅ Accessible (alt text, semantic HTML)

## 🗺️ Development Roadmap

### MVP (Phase 1) - 6-8 weeks
- [x] Planning & architecture ✅
- [x] Project setup ✅
- [x] Basic drag & drop ✅
- [x] Text, Image, Button components ✅
- [x] S3 image upload ✅
- [x] HTML export ✅
- [x] Basic preview ✅

### Phase 2 - 4-6 weeks
- [ ] Column layouts
- [x] Undo/redo ✅ (Already implemented!)
- [ ] Advanced styling
- [ ] Template save/load
- [ ] Layer panel

### Phase 3 - 4-6 weeks
- [ ] Responsive design
- [ ] Advanced components
- [ ] Template library
- [ ] Email client testing

## 🤔 Questions to Answer

Before starting implementation, consider:
1. **Authentication**: Do we need user accounts?
2. **Backend**: Full Next.js API or separate backend?
3. **Database**: Store templates? (PostgreSQL, MongoDB, or localStorage?)
4. **Hosting**: Vercel, AWS, or self-hosted?

## 📚 Resources

- [dnd-kit Documentation](https://docs.dndkit.com/)
- [TipTap Documentation](https://tiptap.dev/)
- [Can I Email](https://www.caniemail.com/) - CSS support in email
- [AWS S3 Presigned URLs Guide](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/s3-example-photo-album.html)
- [MJML Documentation](https://mjml.io/)

## 💡 Next Steps

1. Review the planning documents
2. Finalize tech stack decisions
3. Set up the Next.js project
4. Start with MVP features
5. Iterate and enhance!

---

**Status**: 📋 Planning Complete - Ready for Implementation


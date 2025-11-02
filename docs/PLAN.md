# Email Template Builder - Architecture & Plan

## Project Overview
A highly customizable, drag-and-drop email template builder with Next.js, featuring real-time preview, S3 image uploads, and HTML export.

---

## Tech Stack Recommendations

### Frontend Framework
- **Next.js 14+** (App Router) - Server components, API routes, SSR
- **TypeScript** - Type safety
- **Tailwind CSS** - Rapid UI development
- **shadcn/ui** - Beautiful, accessible components

### Drag & Drop
- **@dnd-kit/core** - Modern, accessible drag-and-drop (better than react-dnd)
- **@dnd-kit/sortable** - For sortable lists
- **@dnd-kit/utilities** - Helper utilities

### Rich Text Editing
- **TipTap** or **Lexical** - Headless rich text editors (modern, extensible)
- Alternative: **Draft.js** or **Slate**

### State Management
- **Zustand** - Lightweight, simple state management
- Alternative: **Jotai** or **Recoil** for atomic state

### Form Handling & Validation
- **React Hook Form** + **Zod** - Type-safe forms

### Image Upload
- **AWS SDK v3** (`@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`)
- Direct browser uploads with presigned URLs

### Email HTML Generation
- **MJML** or custom HTML builder - Email-safe HTML
- **Inline CSS** processor - For email compatibility

### Additional Libraries
- **react-grid-layout** - For layout positioning (optional)
- **html2canvas** - For screenshot/preview generation
- **js-beautify** - Format exported HTML

---

## Core Features

### 1. Drag-and-Drop Interface
- **Component Palette**: Sidebar with draggable email components
- **Canvas Area**: Main workspace for building templates
- **Property Panel**: Right sidebar for component customization
- **Layer Panel**: Component hierarchy/nesting management

### 2. Email Components Library
- **Sections**: Header, Footer, Body sections
- **Content Blocks**: Text, Image, Button, Spacer, Divider
- **Layout Blocks**: Columns (1-4), Container
- **Interactive**: Links, Social Media Icons
- **Advanced**: Code blocks, HTML snippets

### 3. Image Management
- S3 upload with progress indicator
- Image library/gallery view
- Drag-and-drop image upload
- URL-based image input
- Image optimization/compression

### 4. Styling & Customization
- Visual style editor (colors, fonts, spacing)
- Typography controls (font family, size, weight, line-height)
- Background colors/images
- Border and shadow controls
- Responsive breakpoints (mobile/desktop views)
- Padding/margin controls

### 5. Template Management
- Save/load templates
- Template library/gallery
- Duplicate/clone templates
- Template categories/tags

### 6. Preview & Testing
- Real-time preview
- Desktop/mobile view toggle
- Dark mode preview
- Email client testing (Gmail, Outlook, etc.)

### 7. Export & Deployment
- Export as HTML (inline CSS)
- Export as MJML (for conversion tools)
- Copy HTML to clipboard
- Download as .html file
- Email-friendly HTML validation

---

## Architecture

### Project Structure
```
template-builder/
├── app/                    # Next.js App Router
│   ├── (builder)/         # Builder routes (protected?)
│   │   ├── page.tsx       # Main builder interface
│   │   └── templates/     # Template management
│   ├── api/               # API routes
│   │   ├── upload/        # S3 presigned URL generation
│   │   ├── templates/     # Template CRUD
│   │   └── export/        # HTML export endpoint
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── builder/           # Builder-specific components
│   │   ├── Canvas.tsx     # Main drop zone
│   │   ├── ComponentPalette.tsx
│   │   ├── PropertyPanel.tsx
│   │   ├── LayerPanel.tsx
│   │   └── PreviewPanel.tsx
│   ├── email/             # Email component library
│   │   ├── Text.tsx
│   │   ├── Image.tsx
│   │   ├── Button.tsx
│   │   ├── Section.tsx
│   │   ├── Column.tsx
│   │   └── index.ts
│   └── ui/                # shadcn/ui components
├── lib/
│   ├── dnd/               # Drag & drop utilities
│   ├── email/             # Email HTML generation
│   │   ├── renderer.ts    # Component → HTML
│   │   ├── inline-css.ts  # CSS inlining
│   │   └── mjml.ts        # MJML conversion (optional)
│   ├── s3/                # S3 upload helpers
│   └── utils/
├── stores/                # Zustand stores
│   ├── builder-store.ts   # Main builder state
│   └── template-store.ts
├── types/
│   ├── component.ts       # Component type definitions
│   └── template.ts
└── public/
```

### State Management Structure

**Builder Store (Zustand)**
```typescript
interface BuilderState {
  // Template structure
  template: EmailTemplate;
  
  // UI state
  selectedComponentId: string | null;
  hoveredComponentId: string | null;
  previewMode: 'desktop' | 'mobile';
  
  // Actions
  addComponent: (component: Component) => void;
  updateComponent: (id: string, props: Partial<ComponentProps>) => void;
  deleteComponent: (id: string) => void;
  moveComponent: (id: string, newIndex: number) => void;
  selectComponent: (id: string | null) => void;
}
```

**Component Type System**
```typescript
type ComponentType = 
  | 'section' 
  | 'column' 
  | 'text' 
  | 'image' 
  | 'button' 
  | 'spacer' 
  | 'divider';

interface Component {
  id: string;
  type: ComponentType;
  props: ComponentProps;
  children?: Component[];
  styles?: CSSProperties;
}

interface EmailTemplate {
  id: string;
  name: string;
  components: Component[];
  styles: {
    backgroundColor?: string;
    fontFamily?: string;
    width?: number;
  };
}
```

---

## Key Implementation Details

### Drag & Drop Flow
1. User drags component from palette
2. Drop on canvas → Create component instance
3. Drag existing component → Reorder or move to new parent
4. Visual feedback (drag ghost, drop zones)

### Component Rendering
- **Builder Mode**: Editable components with selection handles, resize controls
- **Preview Mode**: Renders actual HTML representation
- **Export Mode**: Generates email-safe HTML with inline CSS

### Image Upload Flow
1. User clicks image component → Upload dialog
2. Select file → Generate presigned S3 URL
3. Upload directly to S3 from browser
4. Store S3 URL in component props
5. Display in canvas with loading state

### HTML Export
1. Traverse component tree
2. Convert each component to HTML
3. Inline all CSS
4. Add email-safe table-based layouts (for compatibility)
5. Validate HTML
6. Format and return

---

## UI/UX Considerations

### Layout
- **Left Sidebar**: Component palette (collapsible)
- **Center**: Canvas area (zoom controls, rulers/guides?)
- **Right Sidebar**: Property editor (context-aware)
- **Top Bar**: Toolbar (save, export, preview toggle, undo/redo)
- **Bottom**: Status bar (component info, validation warnings)

### Interactions
- Click component → Select & show properties
- Double-click → Inline edit (for text)
- Drag handles → Resize components
- Keyboard shortcuts (Delete, Copy, Paste, Undo/Redo)
- Multi-select (Cmd/Ctrl + click)

### Visual Feedback
- Selected components: Blue border, selection handles
- Hover state: Subtle highlight
- Drag preview: Ghost element
- Drop zones: Highlight valid drop areas
- Loading states: Skeleton/spinner

---

## Email-Specific Requirements

### Compatibility
- Table-based layouts (many email clients don't support flexbox/grid)
- Inline CSS (external stylesheets not supported)
- Limited CSS support (no :hover, no JS)
- Web-safe fonts fallbacks
- Max width ~600px for desktop

### Best Practices
- Alt text for images
- CTA button minimum size (44x44px)
- Accessible color contrast
- Mobile-responsive (media queries)
- Dark mode support (where possible)

---

## MVP Feature Set (Phase 1)

1. ✅ Drag & drop basic components (Text, Image, Button)
2. ✅ S3 image upload
3. ✅ Basic styling (colors, fonts, spacing)
4. ✅ Real-time preview
5. ✅ HTML export
6. ✅ Save/load templates (localStorage or backend)

## Phase 2 Features

1. Multi-column layouts
2. Undo/redo
3. Component library/templates
4. Advanced styling (borders, shadows)
5. Responsive breakpoints

## Phase 3 Features

1. Collaborative editing
2. Version history
3. A/B testing preview
4. Email client testing
5. Analytics integration

---

## Next Steps

1. **Initialize Next.js project** with TypeScript and Tailwind
2. **Set up drag-and-drop** with @dnd-kit
3. **Create base component system** (Component interface, renderer)
4. **Build basic UI** (sidebar, canvas, property panel)
5. **Implement S3 upload** flow
6. **Create email component library** (Text, Image, Button)
7. **Build HTML export** functionality
8. **Add styling controls**
9. **Polish UI/UX**

---

## Questions to Consider

1. **Authentication**: Do we need user accounts? (for saving templates)
2. **Backend**: Full Next.js API routes or separate backend?
3. **Database**: Store templates? (PostgreSQL, MongoDB, or just localStorage?)
4. **Pricing**: Free tier? Premium features?
5. **Hosting**: Vercel? AWS? Self-hosted?

---

## Resources & References

- [MJML Documentation](https://mjml.io/)
- [Email on Acid Testing](https://www.emailonacid.com/)
- [Can I Email](https://www.caniemail.com/) - CSS support in email
- [dnd-kit Documentation](https://docs.dndkit.com/)
- [AWS S3 Presigned URLs](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/s3-example-photo-album.html)


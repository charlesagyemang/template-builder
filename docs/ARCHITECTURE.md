# Architecture Diagrams & Data Flow

## Component Hierarchy

```
┌─────────────────────────────────────────────────────────────────┐
│                         BuilderApp                               │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────────────────────┐  ┌──────────────┐ │
│  │ Palette  │  │        Canvas            │  │   Property   │ │
│  │          │  │                          │  │    Panel     │ │
│  │ [Text]   │  │  ┌────────────────────┐  │  │              │ │
│  │ [Image]  │  │  │   EmailTemplate    │  │  │ Component    │ │
│  │ [Button] │  │  │                    │  │  │ Properties: │ │
│  │ [Section]│  │  │  ┌──────────────┐  │  │  │ - Text      │ │
│  │ [Column] │  │  │  │  Section    │  │  │  │ - Color     │ │
│  │          │  │  │  │             │  │  │  │ - Spacing   │ │
│  │          │  │  │  │  [Column]   │  │  │  │             │ │
│  │          │  │  │  │  [Column]   │  │  │  │             │ │
│  │          │  │  │  │             │  │  │  │             │ │
│  │          │  │  │  └──────────────┘  │  │  │             │ │
│  │          │  │  │                    │  │  │             │ │
│  │          │  │  └────────────────────┘  │  │             │ │
│  └──────────┘  └──────────────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow: Drag & Drop

```
1. User Action: Drag component from Palette
   ↓
2. DnDKit detects drag start
   ↓
3. Over component dropped on Canvas
   ↓
4. BuilderStore.addComponent() creates new component instance
   ↓
5. ComponentRenderer renders in Canvas
   ↓
6. Selected component → PropertyPanel updates
```

## Data Flow: Image Upload

```
1. User clicks Image component → "Upload Image" button
   ↓
2. File picker opens
   ↓
3. User selects image file
   ↓
4. API call: POST /api/upload/presign
   ↓
5. Server generates presigned S3 URL (expires in 5min)
   ↓
6. Client uploads directly to S3 using presigned URL
   ↓
7. Upload progress tracked
   ↓
8. On success: Update component.props.imageUrl
   ↓
9. Component re-renders with new image
```

## Data Flow: HTML Export

```
1. User clicks "Export HTML" button
   ↓
2. BuilderStore.getTemplate() → Full template structure
   ↓
3. EmailRenderer.traverseComponents() → Convert each component
   ↓
4. CSSInliner.process() → Inline all styles
   ↓
5. EmailValidator.validate() → Check email-safe HTML
   ↓
6. HTMLFormatter.format() → Pretty print
   ↓
7. Download file or copy to clipboard
```

## State Management Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    Zustand BuilderStore                      │
├─────────────────────────────────────────────────────────────┤
│  State:                                                      │
│  - template: { id, name, components: [] }                   │
│  - selectedComponentId: string | null                       │
│  - previewMode: 'desktop' | 'mobile'                        │
│                                                              │
│  Actions:                                                    │
│  - addComponent(type, props, parentId?)                      │
│  - updateComponent(id, props)                                │
│  - deleteComponent(id)                                       │
│  - moveComponent(id, newIndex, newParentId?)                 │
│  - selectComponent(id)                                       │
│  - duplicateComponent(id)                                    │
│  - undo() / redo()                                           │
└─────────────────────────────────────────────────────────────┘
         ▲                              │
         │                              ▼
┌─────────────────┐          ┌──────────────────┐
│  UI Components   │          │  Component Tree  │
│  (React)         │◄─────────│  (Nested Data)   │
└─────────────────┘          └──────────────────┘
```

## Email Component Type System

```
Component (base)
├── type: ComponentType
├── id: string (UUID)
├── props: ComponentProps
├── styles: CSSProperties
└── children?: Component[]

Component Types:
├── Section
│   ├── backgroundColor
│   ├── padding
│   └── children: Component[]
│
├── Column (within Section)
│   ├── width (1-12 grid)
│   ├── backgroundColor
│   └── children: Component[]
│
├── Text
│   ├── content (rich text)
│   ├── fontSize
│   ├── color
│   ├── fontFamily
│   └── textAlign
│
├── Image
│   ├── src (S3 URL)
│   ├── alt
│   ├── width
│   ├── height
│   └── linkUrl (optional)
│
├── Button
│   ├── text
│   ├── href
│   ├── backgroundColor
│   ├── textColor
│   └── borderRadius
│
└── Spacer
    └── height
```

## Component Rendering Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    Render Modes                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  BUILD MODE:                                                 │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ Component + Selection Handles + Resize Controls    │    │
│  │ [Border: blue] [Handles: 8 corners]               │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
│  PREVIEW MODE:                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ Clean HTML render (no editing UI)                  │    │
│  │ Actual email appearance                            │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
│  EXPORT MODE:                                                │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ Email-safe HTML with inline CSS                    │    │
│  │ Table-based layouts                                │    │
│  │ No JavaScript                                       │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## S3 Upload Architecture

```
Browser                      Next.js API                 AWS S3
  │                              │                         │
  │── POST /api/upload/presign ──┤                         │
  │                              │                         │
  │                              │── Generate presigned ───┤
  │                              │   URL (PUT permission)  │
  │                              │                         │
  │◄── Return presigned URL ─────┤                         │
  │                              │                         │
  │── PUT image to S3 ───────────┼────────────────────────►│
  │   (direct upload)            │                         │
  │                              │                         │
  │◄── 200 OK ───────────────────┼─────────────────────────┤
  │                              │                         │
  │── Store URL in component     │                         │
  │                              │                         │
```

## Email HTML Output Structure

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
  </xml>
  <![endif]-->
  <style>
    /* Media queries for responsive */
    @media only screen and (max-width: 600px) {
      .container { width: 100% !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
    <tr>
      <td align="center" style="padding:20px 0;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" class="container" style="background-color:#ffffff;">
          <!-- Component HTML here -->
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```


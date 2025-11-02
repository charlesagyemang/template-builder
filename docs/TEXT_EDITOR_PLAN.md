# Text Content Editor - Implementation Plan

## Analysis of Your HTML Template

From your template, I identified these editable text elements:

1. **Paragraphs with text content:**
   - `<p>Dear <strong>{{name}}</strong>,</p>` - Greeting with variable
   - `<p>Please kindly download from the link below...</p>` - Main content
   - `<p>We are delighted to celebrate with you...</p>` - Additional content

2. **Text with variables:**
   - `{{name}}` - Placeholder that users might want to change

3. **Text in table cells:**
   - Footer text: `<p><b>Forty under 40 Team</b></p>`
   - Contact info with links

4. **Rich text elements:**
   - `<strong>`, `<b>` tags
   - Links within text (`<a>` tags)

## Proposed Solution

### Approach 1: Text Content Editor Dialog (Recommended)
**Similar to the URL editor, but for text content**

#### How it works:
1. **Parse HTML** to find text containers:
   - `<p>` tags with content
   - `<td>` elements with text (not empty)
   - `<h1>`, `<h2>`, `<h3>` headings
   - `<div>` elements with text content
   - Skip elements that are only structural (tables, wrappers)

2. **Create a dialog** showing:
   - List of all text blocks found
   - Preview of the text (stripped of HTML for readability)
   - "Edit" button for each block

3. **Edit interface:**
   - When clicked, show a rich text editor (or simple textarea for plain text)
   - Allow editing the inner HTML/text
   - Preserve the outer tag and all attributes
   - Only update the content between opening/closing tags

4. **Features:**
   - Detect and highlight variables like `{{name}}`, `{{email}}`
   - Show character count
   - Preview with HTML rendering
   - Support for basic HTML (strong, em, links, etc.)

#### Example Flow:
```
User clicks "Edit Text" button
→ Dialog opens showing:
   [1] Paragraph: "Dear {{name}},"
   [2] Paragraph: "Please kindly download from the link below..."
   [3] Paragraph: "We are delighted to celebrate..."
   [4] Footer: "Forty under 40 Team"
   
User clicks "Edit" on item 1
→ Opens editor with: "Dear {{name}},"
→ User edits to: "Hello {{firstName}},"
→ Updates HTML: <p>Hello <strong>{{firstName}}</strong>,</p>
→ All other attributes preserved
```

### Approach 2: Inline Editing (Alternative)
- Click text directly in preview
- Edit in place with a popover
- More direct but harder to manage with complex HTML

## Implementation Details

### Text Content Parser
```typescript
interface TextBlock {
  index: number;
  type: 'paragraph' | 'heading' | 'cell' | 'div';
  preview: string; // Plain text preview
  fullHTML: string; // Complete tag with content
  innerHTML: string; // Just the content inside
  outerTag: string; // Opening tag with attributes
  position: number;
}

function parseTextBlocks(html: string): TextBlock[] {
  // Find <p>, <h1-6>, <td> with text, etc.
  // Extract content while preserving structure
}
```

### Text Editor Component
- Rich text editor (like TipTap) for formatting
- OR simple textarea with HTML preview
- Variable detection: `{{variable}}` highlighting
- Preserve HTML structure when updating

### Update Logic
```typescript
function updateTextBlock(html: string, index: number, newContent: string): string {
  // Find the text block by index
  // Replace innerHTML with newContent
  // Keep outerTag and attributes intact
  // Return updated HTML
}
```

## UI Mockup

```
┌─────────────────────────────────────────┐
│ Edit Text Content                        │
│ Customize text blocks in your template  │
├─────────────────────────────────────────┤
│                                         │
│ [📝] Paragraph 1                        │
│     "Dear {{name}},"                    │
│     [Edit]                              │
│                                         │
│ [📝] Paragraph 2                        │
│     "Please kindly download from..."    │
│     [Edit]                              │
│                                         │
│ [📝] Footer                              │
│     "Forty under 40 Team"              │
│     [Edit]                              │
│                                         │
│                    [Done]               │
└─────────────────────────────────────────┘
```

## Benefits
✅ Non-destructive - preserves all HTML structure
✅ Easy to find and edit specific text blocks
✅ Clear overview of all content
✅ Handles variables like `{{name}}`
✅ Similar UX to URL editor (familiar)

## What do you think?
Should I proceed with Approach 1 (Dialog-based editor)? Or would you prefer inline editing or a different approach?


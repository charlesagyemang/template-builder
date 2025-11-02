import { NextRequest, NextResponse } from 'next/server';
import { EmailTemplate } from '@/types/component';
import { v4 as uuidv4 } from 'uuid';

// In-memory storage (replace with database in production)
let templates: EmailTemplate[] = [];

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ templates });
  } catch (error) {
    console.error('Error fetching templates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch templates' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const template = body.template as EmailTemplate;

    if (!template) {
      return NextResponse.json(
        { error: 'Template is required' },
        { status: 400 }
      );
    }

    // Create or update template
    const existingIndex = templates.findIndex((t) => t.id === template.id);
    
    if (existingIndex >= 0) {
      // Update existing
      templates[existingIndex] = {
        ...template,
        updatedAt: new Date().toISOString(),
      };
      return NextResponse.json({ template: templates[existingIndex] });
    } else {
      // Create new
      const newTemplate: EmailTemplate = {
        ...template,
        id: template.id || uuidv4(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      templates.push(newTemplate);
      return NextResponse.json({ template: newTemplate }, { status: 201 });
    }
  } catch (error) {
    console.error('Error saving template:', error);
    return NextResponse.json(
      { error: 'Failed to save template' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Template ID is required' },
        { status: 400 }
      );
    }

    templates = templates.filter((t) => t.id !== id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting template:', error);
    return NextResponse.json(
      { error: 'Failed to delete template' },
      { status: 500 }
    );
  }
}


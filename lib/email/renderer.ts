import { Component, EmailTemplate } from '@/types/component';

function renderComponent(component: Component, isPreview = false): string {
  switch (component.type) {
    case 'text':
      const textProps = component.props as any;
      return `
        <div style="
          font-size: ${textProps.fontSize || 16}px;
          color: ${textProps.color || '#000000'};
          font-family: ${textProps.fontFamily || 'Arial, sans-serif'};
          text-align: ${textProps.textAlign || 'left'};
          font-weight: ${textProps.fontWeight || 'normal'};
          line-height: ${textProps.lineHeight || 1.5};
          padding: ${textProps.padding ? `${textProps.padding.top || 0}px ${textProps.padding.right || 0}px ${textProps.padding.bottom || 0}px ${textProps.padding.left || 0}px` : '0'};
        ">
          ${textProps.content || ''}
        </div>
      `;

    case 'image':
      const imageProps = component.props as any;
      const marginStyle = imageProps.margin ? `
        ${imageProps.margin.left !== undefined ? `margin-left: ${imageProps.margin.left}%;` : ''}
        ${imageProps.margin.right !== undefined ? `margin-right: ${imageProps.margin.right}%;` : ''}
        ${imageProps.margin.top !== undefined ? `margin-top: ${imageProps.margin.top}%;` : ''}
        ${imageProps.margin.bottom !== undefined ? `margin-bottom: ${imageProps.margin.bottom}%;` : ''}
      ` : '';
      const imgTag = `<img src="${imageProps.src || ''}" alt="${imageProps.alt || ''}" style="max-width: 100%; height: auto; display: block; width: ${imageProps.width ? `${imageProps.width}px` : '100%'}; height: ${imageProps.height ? `${imageProps.height}px` : 'auto'};" />`;
      
      if (imageProps.linkUrl) {
        return `<div style="text-align: ${imageProps.align || 'left'}; ${marginStyle}"><a href="${imageProps.linkUrl}" target="_blank" rel="noopener noreferrer">${imgTag}</a></div>`;
      }
      return `<div style="text-align: ${imageProps.align || 'left'}; ${marginStyle}">${imgTag}</div>`;

    case 'button':
      const buttonProps = component.props as any;
      return `
        <div style="text-align: center; padding: 10px 0;">
          <a href="${buttonProps.href || '#'}" style="
            background-color: ${buttonProps.backgroundColor || '#007bff'};
            color: ${buttonProps.textColor || '#ffffff'};
            border-radius: ${buttonProps.borderRadius || 4}px;
            font-size: ${buttonProps.fontSize || 16}px;
            font-weight: ${buttonProps.fontWeight || 'bold'};
            padding: ${buttonProps.padding ? `${buttonProps.padding.top || 12}px ${buttonProps.padding.right || 24}px ${buttonProps.padding.bottom || 12}px ${buttonProps.padding.left || 24}px` : '12px 24px'};
            display: inline-block;
            text-decoration: none;
            text-align: center;
          ">
            ${buttonProps.text || 'Button'}
          </a>
        </div>
      `;

    case 'section':
      const sectionProps = component.props as any;
      const childrenHtml = component.children
        ? component.children.map((child) => renderComponent(child, isPreview)).join('')
        : '';
      
      // Check if section contains columns - use table layout for email compatibility
      const hasColumns = component.children?.some(c => c.type === 'column') ?? false;
      
      if (hasColumns) {
        const columnComponents = component.children?.filter(c => c.type === 'column') || [];
        const columnHtml = columnComponents.map(col => renderComponent(col, isPreview)).join('');
        
        return `
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${sectionProps.backgroundColor || '#ffffff'};">
            <tr>
              ${columnHtml}
            </tr>
          </table>
        `;
      }
      
      return `
        <div style="
          background-color: ${sectionProps.backgroundColor || '#ffffff'};
          padding: ${sectionProps.padding ? `${sectionProps.padding.top || 0}px ${sectionProps.padding.right || 0}px ${sectionProps.padding.bottom || 0}px ${sectionProps.padding.left || 0}px` : '20px'};
          width: 100%;
        ">
          ${childrenHtml}
        </div>
      `;

    case 'spacer':
      const spacerProps = component.props as any;
      return `<div style="height: ${spacerProps.height || 20}px;"></div>`;

    case 'divider':
      const dividerProps = component.props as any;
      return `
        <div style="text-align: ${dividerProps.align || 'center'}; padding: 10px 0;">
          <hr style="
            border: none;
            border-top: ${dividerProps.width || 1}px ${dividerProps.style || 'solid'} ${dividerProps.color || '#cccccc'};
            width: 100%;
          " />
        </div>
      `;

    case 'column':
      const columnProps = component.props as any;
      const columnChildrenHtml = component.children
        ? component.children.map((child) => renderComponent(child, isPreview)).join('')
        : '';
      
      const columnWidth = columnProps.width ? (columnProps.width / 12) * 100 : 100;
      const columnPadding = columnProps.padding || { top: 10, right: 10, bottom: 10, left: 10 };
      const columnMargin = columnProps.margin || { top: 0, right: 0, bottom: 0, left: 0 };
      const columnBorder = columnProps.border || { width: 0, style: 'solid', color: '#cccccc', radius: 0 };
      
      const borderStyle = columnBorder.width > 0 
        ? `border: ${columnBorder.width}px ${columnBorder.style} ${columnBorder.color}; border-radius: ${columnBorder.radius || 0}px;`
        : '';
      
      return `
        <td style="
          background-color: ${columnProps.backgroundColor || 'transparent'};
          padding: ${columnPadding.top || 0}px ${columnPadding.right || 0}px ${columnPadding.bottom || 0}px ${columnPadding.left || 0}px;
          margin: ${columnMargin.top || 0}px ${columnMargin.right || 0}px ${columnMargin.bottom || 0}px ${columnMargin.left || 0}px;
          width: ${columnWidth}%;
          vertical-align: ${columnProps.verticalAlign || 'top'};
          text-align: ${columnProps.textAlign || 'left'};
          ${columnProps.minHeight ? `min-height: ${columnProps.minHeight}px;` : ''}
          ${columnProps.maxHeight ? `max-height: ${columnProps.maxHeight}px;` : ''}
          ${borderStyle}
        ">
          ${columnChildrenHtml}
        </td>
      `;

    default:
      return '';
  }
}

export function renderTemplateToHTML(template: EmailTemplate): string {
  const componentsHTML = template.components
    .map((component) => renderComponent(component))
    .join('');

  const width = template.styles.width || 600;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${template.name || 'Email Template'}</title>
  <!--[if mso]>
  <xml>
    <o:OfficeDocumentSettings>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
  </xml>
  <![endif]-->
  <style type="text/css">
    body {
      margin: 0;
      padding: 0;
      background-color: #f4f4f4;
      font-family: ${template.styles.fontFamily || 'Arial, sans-serif'};
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    table {
      border-collapse: collapse;
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }
    img {
      border: 0;
      height: auto;
      line-height: 100%;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
    }
    @media only screen and (max-width: 600px) {
      .container {
        width: 100% !important;
        max-width: 100% !important;
      }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="${width}" class="container" style="background-color: ${template.styles.backgroundColor || '#ffffff'}; max-width: 100%;">
          <tr>
            <td>
              ${componentsHTML}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}


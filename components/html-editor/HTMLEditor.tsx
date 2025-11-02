'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Copy, Download, Link as LinkIcon, FileText } from 'lucide-react';
import { ImageInsertDialog } from './ImageInsertDialog';
import { URLEditorDialog } from './URLEditorDialog';
import { TextEditorDialog } from './TextEditorDialog';

// Dynamically import Monaco Editor to avoid SSR issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-full text-gray-500">Loading editor...</div>,
});

interface HTMLEditorProps {
  initialHtml?: string;
  onHtmlChange?: (html: string) => void;
}

function parseImagesFromHTML(html: string): Array<{ index: number; fullTag: string; position: number }> {
  const images: Array<{ index: number; fullTag: string; position: number }> = [];
  const imgRegex = /<img[^>]*>/gi;
  let match;
  let index = 0;

  while ((match = imgRegex.exec(html)) !== null) {
    images.push({
      index,
      fullTag: match[0],
      position: match.index || 0,
    });
    index++;
  }

  return images;
}

const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FORTY UNDER 40 UK - Category Videos</title>
    <style type="text/css">
        /* Scoped Email Styles - Forty Under 40 Email Template */
        .forty-under-40-email {
            margin: 0 !important;
            padding: 0 !important;
            font-family: Arial, Helvetica, sans-serif !important;
            background-color: #f4f4f4 !important;
        }
        
        .forty-under-40-email * {
            box-sizing: border-box !important;
        }
        
        .forty-under-40-email .email-container {
            width: 100% !important;
            max-width: 680px !important;
            margin: 0 auto !important;
            border-collapse: collapse !important;
            background-color: #ffffff !important;
            border-radius: 8px !important;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;
            overflow: hidden !important;
        }
        
        .forty-under-40-email .content-section {
            padding: 20px !important;
        }
        
        .forty-under-40-email .header-image {
            display: block !important;
            margin: 0 auto !important;
        }
        
        .forty-under-40-email .banner-image {
            display: block !important;
            width: 100% !important;
            max-width: 640px !important;
            margin: 0 auto !important;
        }
        
        .forty-under-40-email .social-icons {
            padding: 0 10px !important;
        }
        
        .forty-under-40-email .social-icons img {
            display: block !important;
        }
        
        .forty-under-40-email .cta-button {
            font-family: 'Merriweather', serif !important;
            background-color: #ffc107 !important;
            border-radius: 4px !important;
            color: #ffffff !important;
            display: inline-block !important;
            font-size: 14px !important;
            line-height: 20px !important;
            padding: 6px 0 !important;
            text-align: center !important;
            text-decoration: none !important;
            width: 200px !important;
            font-weight: bold !important;
            font-style: normal !important;
            border-left: 0px solid #666666 !important;
            border-right: 0px solid #666666 !important;
        }
        
        .forty-under-40-email .table-reservation-button {
            font-family: 'Merriweather', serif !important;
            background-color: #28a745 !important;
            border-radius: 4px !important;
            color: #ffffff !important;
            display: inline-block !important;
            font-size: 14px !important;
            line-height: 20px !important;
            padding: 6px 0 !important;
            text-align: center !important;
            text-decoration: none !important;
            width: 200px !important;
            font-weight: bold !important;
            font-style: normal !important;
            margin-left: 10px !important;
        }
        
        .forty-under-40-email p {
            font-family: Arial, Helvetica, sans-serif !important;
            color: #000000 !important;
            font-size: 14px !important;
            line-height: 125% !important;
            margin: 0 0 20px 0 !important;
        }
        
        .forty-under-40-email a {
            color: #000000 !important;
            text-decoration: none !important;
        }
        
        .forty-under-40-email strong {
            font-weight: bold !important;
        }
        
        .forty-under-40-email u {
            text-decoration: underline !important;
        }
        
        .forty-under-40-email .award-highlight {
            background-color: #fff3cd !important;
            border: 2px solid #ffc107 !important;
            padding: 20px !important;
            margin: 20px 0 !important;
            border-radius: 8px !important;
        }
        
        .forty-under-40-email .confidential-note {
            background-color: #f8d7da !important;
            border: 2px solid #dc3545 !important;
            padding: 20px !important;
            margin: 20px 0 !important;
            border-radius: 8px !important;
        }
        
        /* Mobile Responsive Styles */
        @media only screen and (max-width: 680px) {
            .forty-under-40-email {
                padding: 0 !important;
                margin: 0 !important;
                width: 100% !important;
                max-width: 100% !important;
                overflow-x: hidden !important;
            }
            .forty-under-40-email .email-container {
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 !important;
                border-radius: 0 !important;
                table-layout: fixed !important;
            }
            .forty-under-40-email .content-section {
                padding: 15px !important;
                width: 100% !important;
                max-width: 100% !important;
            }
            .forty-under-40-email .header-image {
                width: 150px !important;
                height: auto !important;
                max-width: 100% !important;
            }
            .forty-under-40-email .banner-image {
                width: 100% !important;
                max-width: 100% !important;
                height: auto !important;
            }
            .forty-under-40-email .social-icons {
                padding: 0 5px !important;
            }
            .forty-under-40-email .social-icons img {
                width: 28px !important;
                height: 28px !important;
            }
            .forty-under-40-email .cta-button {
                width: 180px !important;
                font-size: 13px !important;
                padding: 8px 0 !important;
                display: block !important;
                margin: 0 auto 10px auto !important;
            }
            .forty-under-40-email .table-reservation-button {
                width: 180px !important;
                font-size: 13px !important;
                padding: 8px 0 !important;
                display: block !important;
                margin: 0 auto !important;
            }
            .forty-under-40-email p {
                font-size: 13px !important;
                line-height: 1.4 !important;
                word-wrap: break-word !important;
                overflow-wrap: break-word !important;
            }
            .forty-under-40-email table {
                width: 100% !important;
                max-width: 100% !important;
                table-layout: fixed !important;
            }
            .forty-under-40-email td {
                word-wrap: break-word !important;
                overflow-wrap: break-word !important;
            }
            .forty-under-40-email table[width="640"] {
                width: 100% !important;
                min-width: 100% !important;
                max-width: 100% !important;
            }
            .forty-under-40-email table[width="100%"] {
                width: 100% !important;
                max-width: 100% !important;
            }
        }
        
        /* Extra Small Mobile Devices */
        @media only screen and (max-width: 480px) {
            .forty-under-40-email .content-section {
                padding: 10px !important;
            }
            .forty-under-40-email .header-image {
                width: 120px !important;
            }
            .forty-under-40-email .cta-button {
                width: 160px !important;
                font-size: 12px !important;
                padding: 6px 0 !important;
            }
            .forty-under-40-email .table-reservation-button {
                width: 160px !important;
                font-size: 12px !important;
                padding: 6px 0 !important;
            }
            .forty-under-40-email p {
                font-size: 12px !important;
            }
            .forty-under-40-email .social-icons {
                padding: 0 3px !important;
            }
            .forty-under-40-email .social-icons img {
                width: 24px !important;
                height: 24px !important;
            }
        }
        
        /* Landscape Mobile */
        @media only screen and (max-width: 680px) and (orientation: landscape) {
            .forty-under-40-email .content-section {
                padding: 10px 15px !important;
            }
        }
    </style>
</head>
<body class="forty-under-40-email" style="margin: 0; padding: 0; width: 100%; overflow-x: hidden;">
    <div class="forty-under-40-email" style="width: 100%; max-width: 100%; margin: 0; padding: 0;">
        <table role="presentation" class="email-container" style="width: 100%; max-width: 680px; margin: 0 auto; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); overflow: hidden;">
            <!-- Header with Logo -->
            <tr>
                <td class="content-section" style="padding: 20px 20px 0px 20px; text-align: center;">
                    <img src="https://positive-switch-assets.s3.eu-north-1.amazonaws.com/uploads/254f033d-16e6-498a-afbb-737d60f659ff.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIAR7BOBBVJEHRSIZEG%2F20251102%2Feu-north-1%2Fs3%2Faws4_request&X-Amz-Date=20251102T204815Z&X-Amz-Expires=604800&X-Amz-Signature=4c6c8a8216a12c0619e7d81a9226d0c6af5c6277b25ebc7d3a861ecea7dd6857&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject" alt="Uploaded image" style="max-width: 20%; height: auto;" />
                </td>
            </tr>
            <!-- Hero Banner Image -->
            <tr>
                <td class="content-section" style="padding: 20px 20px 0px 20px; text-align: center;">
                    <img src="https://positive-switch-assets.s3.eu-north-1.amazonaws.com/uploads/d9cfedae-3ce0-4b39-8527-8cbdfca32ecb.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIAR7BOBBVJEHRSIZEG%2F20251102%2Feu-north-1%2Fs3%2Faws4_request&X-Amz-Date=20251102T204851Z&X-Amz-Expires=604800&X-Amz-Signature=2292211cbb7b75ef4ef9af1d323c51a0fa98ab85068c80123653b115e401c88f&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject" alt="FORTY UNDER 40 UK AWARD WINNER" class="banner-image" width="640">
                </td>
            </tr>
            <!-- Main Content -->
            <tr>
                <td class="content-section" style="padding: 20px;">
                    <div>
                        <p>Dear <strong>{{name}}</strong>,</p>
                    </div>
                    <div>
                        <p>Please kindly download from the link below your category videos for your socials. Post with the #spottedunder40. Emails coming from possitech is still from us. The Forty under 40 created its own emailing system through its sister company Possitech (www.possitech.com)</p>
                    </div>
                    <div>
                        <p>We are delighted to celebrate with you at the Forty Under 40 United Kingdom Champions Summit and Awards Gala, taking place on <strong>16th November 2025 at 116 Pall Mall, London, 4pm</strong>.</p>
                    </div>
                    <!-- CTA Button -->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="width: 100%; min-width: 100%; margin: 20px 0;">
                        <tbody>
                            <tr>
                                <td align="center" style="padding: 0 0 20px 0; font-family: 'Merriweather', serif;">
                                    <a href="https://drive.google.com/drive/folders/125c1lmPEY7ePOVqdIhIlQFC01_StT5Op?usp=drive_link" class="cta-button" target="_blank">Nominee Category Videos</a>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <!-- Social Media Icons -->
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" width="100%" style="width: 100%; max-width: 100%; margin: 20px auto;">
                        <tbody>
                            <tr>
                                <td align="center" style="padding: 0 0 20px 0;">
                                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="width: auto; margin: 0 auto;">
                                        <tbody>
                                            <tr>
                                                <td align="center" class="social-icons" style="padding: 0 10px;">
                                                    <a href="https://www.instagram.com/fortyu40uk/" target="_blank">
                                                        <img width="32" alt="instagram" src="https://assets.mlcdn.com/ml/images/icons/default/round/black/instagram.png" border="0" style="display: block;">
                                                    </a>
                                                </td>
                                                <td align="center" class="social-icons" style="padding: 0 10px;">
                                                    <a href="https://uk.linkedin.com/company/forty-under-40-uk" target="_blank">
                                                        <img width="32" alt="linkedin" src="https://assets.mlcdn.com/ml/images/icons/default/round/black/linkedin.png" border="0" style="display: block;">
                                                    </a>
                                                </td>
                                                <td align="center" class="social-icons" style="padding: 0 10px;">
                                                    <a href="https://x.com/fortyu40uk?s=09" target="_blank">
                                                        <img width="32" alt="x" src="https://assets.mlcdn.com/ml/images/icons/default/round/black/x.png" border="0" style="display: block;">
                                                    </a>
                                                </td>
                                                <td align="center" class="social-icons" style="padding: 0 10px;">
                                                    <a href="https://youtu.be/ovqFRLIIdgg" target="_blank">
                                                        <img width="32" alt="youtube" src="https://assets.mlcdn.com/ml/images/icons/default/round/black/youtube.png" border="0" style="display: block;">
                                                    </a>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <!-- Divider -->
                    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-top: 1px solid #d1d3d3; width: 100%; border-collapse: initial; margin: 20px 0;"></table>
                    <!-- Footer -->
                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                        <tbody>
                            <tr>
                                <td style="font-family: Arial, Helvetica, sans-serif; font-size: 12px; line-height: 125%; color: #000000; padding-top: 15px;" align="left">
                                    <p><b>Forty under 40 Team</b></p>
                                    <p>
                                        <span>
                                            <a href="https://wa.me/message/UAA2OA7QIBIZC1" target="_blank">
                                                <u><strong>+447506955560</strong></u>
                                            </a>
                                        </span>
                                    </p>
                                    <p>
                                        <a href="mailto:info@fortyunder40.co.uk" target="_blank">info@fortyunder40.co.uk</a>
                                    </p>
                                </td>
                            </tr>
                            <tr>
                                <td height="20"></td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </table>
    </div>
</body>
</html>`;

export function HTMLEditor({ initialHtml = '', onHtmlChange }: HTMLEditorProps) {
  const [html, setHtml] = useState(initialHtml || DEFAULT_HTML);
  
  const [copied, setCopied] = useState(false);
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [showURLEditor, setShowURLEditor] = useState(false);
  const [showTextEditor, setShowTextEditor] = useState(false);
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (onHtmlChange) {
      onHtmlChange(html);
    }
  }, [html, onHtmlChange]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([html], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'email-template.html';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const replaceImageSrc = (imgTag: string, newSrc: string): string => {
    // Replace or add src attribute, keeping all other attributes intact
    // Match src="..." or src='...' and replace it, or add src if it doesn't exist
    const srcRegex = /\ssrc=["']([^"']*)["']/i;
    
    if (srcRegex.test(imgTag)) {
      // Replace existing src
      return imgTag.replace(srcRegex, ` src="${newSrc}"`);
    } else {
      // Add src attribute (insert after <img)
      return imgTag.replace(/<img/i, `<img src="${newSrc}"`);
    }
  };

  const replaceLinkHref = (linkTag: string, newHref: string): string => {
    // Replace or add href attribute, keeping all other attributes intact
    const hrefRegex = /\shref=["']([^"']*)["']/i;
    
    if (hrefRegex.test(linkTag)) {
      // Replace existing href
      return linkTag.replace(hrefRegex, ` href="${newHref}"`);
    } else {
      // Add href attribute (insert after <a)
      return linkTag.replace(/<a/i, `<a href="${newHref}"`);
    }
  };

  const replaceButtonAction = (buttonTag: string, newUrl: string, isOnClick: boolean = false): string => {
    if (isOnClick) {
      // For onclick, we'll replace the onclick attribute
      const onclickRegex = /\sonclick=["']([^"']*)["']/i;
      if (onclickRegex.test(buttonTag)) {
        return buttonTag.replace(onclickRegex, ` onclick="${newUrl}"`);
      } else {
        return buttonTag.replace(/<button/i, `<button onclick="${newUrl}"`);
      }
    } else {
      // For href (button styled as link)
      return replaceLinkHref(buttonTag, newUrl);
    }
  };

  const findAndUpdateTextBlock = (index: number, newContent: string) => {
    let htmlCopy = html;
    let currentIndex = 0;

    // Find paragraphs
    const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
    let match;
    let found = false;

    while ((match = pRegex.exec(htmlCopy)) !== null) {
      if (currentIndex === index) {
        const outerTag = match[0].substring(0, match[0].indexOf('>') + 1);
        const before = htmlCopy.substring(0, match.index);
        const after = htmlCopy.substring(match.index + match[0].length);
        htmlCopy = before + outerTag + newContent + '</p>' + after;
        found = true;
        break;
      }
      currentIndex++;
    }

    // If not found in paragraphs, check headings
    if (!found) {
      currentIndex = 0;
      const headingRegex = /<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi;
      while ((match = headingRegex.exec(htmlCopy)) !== null) {
        if (currentIndex === index) {
          const tagName = match[1];
          const outerTag = match[0].substring(0, match[0].indexOf('>') + 1);
          const before = htmlCopy.substring(0, match.index);
          const after = htmlCopy.substring(match.index + match[0].length);
          htmlCopy = before + outerTag + newContent + `</${tagName}>` + after;
          found = true;
          break;
        }
        currentIndex++;
      }
    }

    // If not found, check table cells
    if (!found) {
      currentIndex = 0;
      const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
      while ((match = tdRegex.exec(htmlCopy)) !== null) {
        const textContent = match[1].replace(/<[^>]*>/g, '').trim();
        if (textContent.length > 0 && !/^<img[\s\S]*?<\/img>$/i.test(match[1].trim())) {
          if (currentIndex === index) {
            const outerTag = match[0].substring(0, match[0].indexOf('>') + 1);
            const before = htmlCopy.substring(0, match.index);
            const after = htmlCopy.substring(match.index + match[0].length);
            htmlCopy = before + outerTag + newContent + '</td>' + after;
            found = true;
            break;
          }
          currentIndex++;
        }
      }
    }

    // If not found, check divs
    if (!found) {
      currentIndex = 0;
      const divRegex = /<div[^>]*>([\s\S]*?)<\/div>/gi;
      while ((match = divRegex.exec(htmlCopy)) !== null) {
        const textContent = match[1].replace(/<[^>]*>/g, '').trim();
        if (textContent.length > 10 && !/^(table|tr|td|img|a)/i.test(match[1].trim().substring(0, 10))) {
          if (currentIndex === index) {
            const outerTag = match[0].substring(0, match[0].indexOf('>') + 1);
            const before = htmlCopy.substring(0, match.index);
            const after = htmlCopy.substring(match.index + match[0].length);
            htmlCopy = before + outerTag + newContent + '</div>' + after;
            break;
          }
          currentIndex++;
        }
      }
    }

    setHtml(htmlCopy);
  };

  const findAndUpdateURL = (type: 'link' | 'button', index: number, newUrl: string) => {
    let htmlCopy = html;
    let currentIndex = 0;

    if (type === 'link') {
      const linkRegex = /<a[^>]*>.*?<\/a>/gi;
      let match;
      while ((match = linkRegex.exec(htmlCopy)) !== null) {
        if (currentIndex === index) {
          const updatedTag = replaceLinkHref(match[0], newUrl);
          const before = htmlCopy.substring(0, match.index);
          const after = htmlCopy.substring(match.index + match[0].length);
          htmlCopy = before + updatedTag + after;
          break;
        }
        currentIndex++;
      }
    } else if (type === 'button') {
      // Try button tag first
      const buttonRegex = /<button[^>]*>.*?<\/button>/gi;
      let match;
      let found = false;
      
      while ((match = buttonRegex.exec(htmlCopy)) !== null) {
        if (currentIndex === index) {
          const hasOnclick = /onclick=["']/i.test(match[0]);
          const updatedTag = replaceButtonAction(match[0], newUrl, hasOnclick);
          const before = htmlCopy.substring(0, match.index);
          const after = htmlCopy.substring(match.index + match[0].length);
          htmlCopy = before + updatedTag + after;
          found = true;
          break;
        }
        currentIndex++;
      }

      // If not found in button tags, try styled button links
      if (!found) {
        currentIndex = 0;
        const styledButtonRegex = /<a[^>]*(?:class=["'][^"']*button[^"']*["']|style=["'][^"']*background[^"']*["'])[^>]*>.*?<\/a>/gi;
        while ((match = styledButtonRegex.exec(htmlCopy)) !== null) {
          if (currentIndex === index) {
            const updatedTag = replaceLinkHref(match[0], newUrl);
            const before = htmlCopy.substring(0, match.index);
            const after = htmlCopy.substring(match.index + match[0].length);
            htmlCopy = before + updatedTag + after;
            break;
          }
          currentIndex++;
        }
      }
    }

    setHtml(htmlCopy);
  };

  const handleImageInsert = (url: string, replaceIndex?: number) => {
    if (replaceIndex !== undefined) {
      // Replace existing image - only update src, keep all other attributes
      const images = parseImagesFromHTML(html);
      if (images[replaceIndex]) {
        const img = images[replaceIndex];
        const updatedTag = replaceImageSrc(img.fullTag, url);
        const before = html.substring(0, img.position);
        const after = html.substring(img.position + img.fullTag.length);
        setHtml(before + updatedTag + after);
      }
    } else {
      // Insert new image
      const imgTag = `<img src="${url}" alt="Uploaded image" style="max-width: 100%; height: auto;" />`;
      
      // Insert new image - try to get cursor position from Monaco
      if (editorRef.current?.getEditor) {
        try {
          const editor = editorRef.current.getEditor();
          const position = editor.getPosition();
          const model = editor.getModel();
          const offset = model.getOffsetAt(position);
          const before = html.substring(0, offset);
          const after = html.substring(offset);
          setHtml(before + '\n' + imgTag + '\n' + after);
        } catch (e) {
          // Fallback: append to end
          setHtml(prev => prev + '\n' + imgTag);
        }
      } else {
        // Fallback: append to end
        setHtml(prev => prev + '\n' + imgTag);
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-gray-50">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-1.5 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
            <h2 className="font-bold text-base bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              HTML Editor
            </h2>
          </div>
          <div className="w-px h-6 bg-slate-200"></div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowImageDialog(true)}
              type="button"
              className="transition-all hover:scale-105 hover:shadow-md border-slate-200 hover:border-blue-400 hover:bg-blue-50/50"
            >
              <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Upload Image
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowURLEditor(true)}
              type="button"
              className="transition-all hover:scale-105 hover:shadow-md border-slate-200 hover:border-green-400 hover:bg-green-50/50"
            >
              <LinkIcon className="h-4 w-4 mr-1.5" />
              Edit URLs
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowTextEditor(true)}
              type="button"
              className="transition-all hover:scale-105 hover:shadow-md border-slate-200 hover:border-purple-400 hover:bg-purple-50/50"
            >
              <FileText className="h-4 w-4 mr-1.5" />
              Edit Text
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            type="button"
            className="transition-all hover:scale-105 hover:shadow-md border-slate-200 hover:bg-slate-50"
          >
            <Copy className="h-4 w-4 mr-1.5" />
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleDownload}
            type="button"
            className="transition-all hover:scale-105 hover:shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
          >
            <Download className="h-4 w-4 mr-1.5" />
            Download
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden bg-white rounded-tl-lg shadow-inner">
        <MonacoEditor
          onMount={(editor, monaco) => {
            editorRef.current = { getEditor: () => editor, getMonaco: () => monaco };
          }}
          height="100%"
          language="html"
          theme="vs-dark"
          value={html}
          onChange={(value) => setHtml(value || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            wordWrap: 'on',
            automaticLayout: true,
            tabSize: 2,
            formatOnPaste: true,
            formatOnType: true,
            fontFamily: 'JetBrains Mono, Fira Code, Consolas, monospace',
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            scrollBeyondLastLine: false,
            smoothScrolling: true,
          }}
        />
      </div>
      {showImageDialog && (
        <ImageInsertDialog
          html={html}
          onInsert={handleImageInsert}
          onClose={() => setShowImageDialog(false)}
        />
      )}
      {showURLEditor && (
        <URLEditorDialog
          html={html}
          onUpdate={findAndUpdateURL}
          onClose={() => setShowURLEditor(false)}
        />
      )}
      {showTextEditor && (
        <TextEditorDialog
          html={html}
          onUpdate={findAndUpdateTextBlock}
          onClose={() => setShowTextEditor(false)}
        />
      )}
    </div>
  );
}


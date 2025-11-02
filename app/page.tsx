'use client';

import { useState } from 'react';
import { HTMLEditor } from '@/components/html-editor/HTMLEditor';
import { HTMLPreview } from '@/components/html-editor/HTMLPreview';

const DEFAULT_TEMPLATE = `<!DOCTYPE html>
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

export default function BuilderPage() {
  const [html, setHtml] = useState(DEFAULT_TEMPLATE);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-100 via-gray-50 to-slate-100">
      {/* Header */}
      <div className="h-18 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-sm flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-10 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full shadow-lg"></div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                HTML Email Template Editor
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">Paste your HTML, upload images, and preview in real-time</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Split View */}
      <div className="flex-1 flex overflow-hidden">
        {/* HTML Editor */}
        <div className="w-1/2 border-r border-slate-200/80 bg-transparent">
          <HTMLEditor initialHtml={html} onHtmlChange={setHtml} />
        </div>

        {/* Preview */}
        <div className="w-1/2 bg-transparent">
          <HTMLPreview html={html} />
        </div>
      </div>
    </div>
  );
}

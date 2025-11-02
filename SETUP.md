# Setup Instructions

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- AWS S3 bucket with credentials

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

3. Fill in your AWS S3 credentials in `.env.local`:
```
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
AWS_REGION=us-east-1
AWS_S3_BUCKET_NAME=your-bucket-name

NEXT_PUBLIC_S3_BUCKET_NAME=your-bucket-name
NEXT_PUBLIC_AWS_REGION=us-east-1
```

## AWS S3 Setup

1. **Create an S3 bucket** (if you haven't already)
2. **Configure bucket permissions** for public read access on uploaded images:
   - Go to your bucket → Permissions → Bucket Policy
   - Add a policy that allows public read access (adjust as needed):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::your-bucket-name/uploads/*"
       }
     ]
   }
   ```
3. **Create an IAM user** with the following permissions:
   - `s3:PutObject` - to upload images
   - `s3:GetObject` - to read objects (if needed)
4. **Get access keys** from IAM user → Security credentials

## Running the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

✅ Drag and drop components from palette to canvas
✅ Rich text editing with TipTap
✅ Image upload to S3
✅ Component property editing
✅ Desktop/Mobile preview toggle
✅ HTML export
✅ Undo/Redo functionality

## Project Structure

```
template-builder/
├── app/
│   ├── api/
│   │   ├── upload/         # S3 presigned URL generation
│   │   └── export/         # HTML export endpoint
│   └── page.tsx            # Main builder page
├── components/
│   ├── builder/            # Builder UI components
│   ├── email/              # Email component library
│   └── ui/                 # shadcn/ui components
├── lib/
│   └── email/              # Email HTML generation
├── stores/                 # Zustand state management
└── types/                  # TypeScript definitions
```

## Next Steps

1. Configure your AWS S3 bucket and credentials
2. Start the development server
3. Begin building your email templates!

## Troubleshooting

### Image upload fails
- Check that your AWS credentials are correct
- Verify S3 bucket name and region match your configuration
- Ensure IAM user has `s3:PutObject` permission
- Check that the bucket allows public reads (or adjust URL construction)

### Export doesn't work
- Check browser console for errors
- Verify the template has components
- Check network tab for API errors


# Soul Style Barbecue: Catering Inquiry Site

A one-page catering inquiry website built with Next.js (App Router), TypeScript and Tailwind CSS.
The inquiry form posts JSON straight to an n8n webhook. There is no backend or database.

## Requirements

- Node.js 20.9 or newer
- An n8n workflow with a **Webhook** node that accepts `POST` requests

## Run locally

```bash
npm install
cp .env.example .env.local      # Windows PowerShell: Copy-Item .env.example .env.local
# open .env.local and paste your n8n webhook URL
npm run dev
```

Then open http://localhost:3000.

To test a production build locally:

```bash
npm run build
npm start
```

## Environment variable

| Name | Description |
|---|---|
| `NEXT_PUBLIC_WEBHOOK_URL` | Full URL of the n8n webhook that receives inquiries |

This value is built into the browser code when the app is built. After changing it, restart
`npm run dev`, or redeploy on Vercel.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab or Bitbucket.
2. In Vercel, click **Add New → Project** and import the repository. The defaults are correct.
3. Under **Environment Variables**, add `NEXT_PUBLIC_WEBHOOK_URL` with your webhook URL
   (enable it for Production, and for Preview if you want preview deployments to send inquiries).
4. Click **Deploy**.

If you add or change the variable after the first deploy, go to **Deployments**, open the latest one
and choose **Redeploy** so the new value is built in.

## Webhook payload

The form sends `POST` with `Content-Type: application/json` and this body:

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "(555) 123-4567",
  "eventDate": "2027-06-14",
  "guests": 120,
  "eventType": "Wedding",
  "message": ""
}
```

`eventType` is one of `Wedding`, `Birthday`, `Corporate` or `Other`. `message` is an empty string
when the visitor leaves it blank. The type is defined in `lib/inquiry.ts`.

### n8n notes

- Use the **Production URL** of the Webhook node, and make sure the workflow is **active**.
  The test URL only works while you are listening in the editor.
- The browser calls the webhook from your site's domain, so the webhook has to allow cross-origin
  requests. In the Webhook node, open **Options → Allowed Origins (CORS)** and enter your site's
  domain (for example `https://your-site.vercel.app`, plus `http://localhost:3000` for local testing),
  or `*` to allow any origin.
- The form shows the success message for any 2xx response and the error message otherwise.

## Project structure

```
app/layout.tsx            Fonts, page metadata
app/page.tsx              The page: header, hero, highlights, form section, footer
app/globals.css           Tailwind import and brand colors
components/InquiryForm.tsx  The form: validation, submit, success and error states
lib/inquiry.ts            Payload type and event type options
```

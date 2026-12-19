# PRO 360 Events — Independent Website Concept

A responsive Next.js concept website for presenting an event-planning business online.

## Important before presenting

This is an independent, speculative redesign concept. It is not an official PRO 360 Events website and does not imply that PRO 360 commissioned or approved it.

- Confirm the business's current details before presenting.
- Replace stock photographs with approved photographs.
- Confirm all service descriptions, contact details and social links with the business.
- Do not present the sample gallery as the company's actual completed work.
- The enquiry form opens WhatsApp with the submitted details. It does not store enquiries.

## Tech stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS v4 (available for extension; the current design uses custom CSS)
- Framer Motion
- Lucide React

## Run locally

Requires Node.js 20.9 or later.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

You can also use npm:

```bash
npm install
npm run dev
```

## Before deployment

1. Confirm the correct phone number and email.
2. Replace the stock images.
3. Verify every business claim and service.
4. Update the WhatsApp destination in `app/page.tsx`.
5. Test the enquiry form on mobile.
6. Deploy to Vercel.

## Customising the WhatsApp number

In `app/page.tsx`, find:

```ts
window.open(`https://wa.me/2348034592741?text=${message}`, "_blank");
```

Replace the number with the verified business WhatsApp number, using country code without `+`.

## Suggested pitch

Present this as a visual direction or homepage concept. Ask for permission before using the business's name, logo, photographs or content in a public portfolio.

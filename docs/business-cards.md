# Business cards

Every team member can have a digital business card: a public page, a QR code and an entry for the phone's address book. Open
**Business cards** in the menu; showing your code and scanning a card are quick actions too.

## Your card

- **Make my card** creates it in one click from your name, email and, when you have a staff record, your job title and phone. Edit it any time.
- You can have up to 10 cards, for example one per brand. A new card starts as a copy of the first one.
- **Meeting link** in **Edit card**: pick one of your booking pages or paste any link. It is used by **Meet** on the card and **Book a meeting** in the signature.
- **Delete card** (under the card, in **Edit card**, and for owners and admins in the **Team** list) asks first and names the card. Its link and code stop working;
  contacts and their history stay. The record is kept in the database, so an administrator can bring a card back.
- The link is `/card/<name>`. Visitors can call, text, email, book a meeting, share the card, save it to their contacts (vCard, no app)
  and send their own details back.

## Sharing

Share, copy link, show code, text it, email it, email signature, call background (1920 × 1080), code as a picture and the link for an NFC tag.
Text and email open your own app with a ready message: the portal sends nothing. Each way has its own `?s=` ending, so the numbers of the last 30 days
show where visitors came from. Opening your own card from the portal (`?preview=1`) is not counted, and neither are link previews and crawlers.

## What happens to details people send

- They become **one contact**, owned by the cardholder, with the tag `business-card` and, when *Meeting people at* is filled in, `met: <place>`.
- Somebody who is already in the CRM is found by email or phone. Only empty fields are filled in; name, number and owner stay as they are.
- The cardholder gets a push notification when it is turned on.
- Against spam: a hidden trap field, a signed time stamp in the form, no links in the name fields, and limits per address and per card.

## Scanning a paper card

Take a photo and the portal's own AI fills in name, company, job title, phone, email and website. Nothing is saved before you check it. It uses the
connection chosen for pictures under *Settings → AI providers*; the model must be able to read pictures. Without one the form says so and you can
type the details in. The photo is not stored.

## Team and company look

Owners and admins (everyone who may change the settings) see the **Team** tab. There they create and edit the cards of the team and set the color,
style, logo, banner, address and text for every card. What somebody enters on their own card wins. Use a PNG or JPG logo: email programs do not show SVG.

## Language

The card page and the email signature follow the customer-page language of the sub-account (German, English or Hungarian), like the booking page.

## API

All routes are under `/api/cards` and need no area permission: everybody works with their own cards. `/api/cards/team`, `/api/cards/look` and other
people's cards need the *Settings* permission. Scanned cards are saved as contacts, also by members who cannot open the contact list.

| Route | What it does |
| --- | --- |
| `GET`, `POST /api/cards` | own cards, company look and new contacts; create a card (`user_id` for somebody on the team) |
| `PUT`, `DELETE /api/cards/:id` | change or delete a card |
| `GET /api/cards/:id/code.svg`, `/signature`, `/stats` | QR code, HTML signature, numbers of the last 30 days |
| `GET /api/cards/team`, `PUT /api/cards/look` | cards of the team, company look |
| `POST /api/cards/image`, `/scan`, `/scan/save` | upload a picture, read a paper card, save it as a contact |
| `GET /card/:slug`, `/card/:slug/contact.vcf` | public page and vCard |

## Not included yet

Apple Wallet needs an Apple Developer account and a pass certificate, Google Wallet an issuer account.

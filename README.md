# ProductScout — Charlotte Tilbury Product Parser

A premium React + TypeScript frontend that parses Charlotte Tilbury product pages by URL and displays structured product data in a beautiful UI.

## Features

- Paste a `charlottetilbury.com` product URL → instantly get structured product data
- Displays: title, brand, price, availability, rating, variants, description, tags, source link
- Domain validation (only charlottetilbury.com accepted)
- URL format validation
- Loading state with animated steps
- Responsive layout (mobile + desktop)
- Powered by Claude AI (Anthropic API) for product data extraction

---

## Prerequisites

- **Node.js** v16 or higher → [https://nodejs.org](https://nodejs.org)
- **npm** v7 or higher (comes with Node.js)

---

## Setup & Run

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm start
```

The app will open automatically at **http://localhost:3000**

---

## Usage

1. Open **http://localhost:3000**
2. Paste a Charlotte Tilbury product URL into the search box

   Example:
   ```
   https://www.charlottetilbury.com/us/product/charlottes-magic-cream-30ml-duo
   ```

3. Click **Fetch Product** (or press Enter)
4. View the parsed product page

---

## Project Structure

```
product-parser/
├── public/
│   └── index.html
├── src/
│   ├── index.tsx          # App entry point
│   ├── App.tsx            # Root component
│   └── ProductParser.tsx  # Main parser UI + logic
├── package.json
├── tsconfig.json
└── README.md
```

---

## Error Handling

| Scenario | Behaviour |
|---|---|
| Empty input | "Please enter a product URL" |
| Invalid URL format | "Please enter a valid URL" |
| Non-charlottetilbury.com URL | "Unsupported site" error |
| API / parse failure | "Could not parse this page" |

---

## Tech Stack

- React 18 + TypeScript
- Anthropic Claude API (claude-sonnet-4) for AI-powered data extraction
- CSS-in-JS (inline `<style>` tag) — no external CSS files needed
- Google Fonts: Cormorant Garamond + DM Sans

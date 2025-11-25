# Quote of the Day Website

A simple and modern **Quote of the Day** web app built with **Next.js** and **TypeScript**.  
It fetches random quotes from the [Advice Slip API](https://api.adviceslip.com/) and displays them to the user. Users can also refresh the quote with a button.

---

## Features

- Fetch a random quote automatically on page load
- Refresh quotes with a single button click
- Responsive and modern UI
- Loading state while fetching the quote
- Error handling for API failures

---

## Tech Stack

- **Framework:** Next.js 13 (App Router)
- **Language:** TypeScript
- **Styling:** CSS Modules
- **Icons:** React Icons (`FiRotateCcw` for refresh)
- **API:** [Advice Slip API](https://api.adviceslip.com/)

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/quote-of-the-day.git
cd quote-of-the-day
Install dependencies:

bash
Copy code
npm install
# or
yarn
Create a .env.local file in the root:

env
Copy code
NEXT_PUBLIC_KEY_QQ=https://api.adviceslip.com/advice
Start the development server:

bash
Copy code
npm run dev
# or
yarn dev
Open http://localhost:3000 in your browser.

Project Structure
ruby
Copy code
.
├─ app/
│  └─ page.tsx           # Main page (optional)
├─ components/
│  └─ Center.tsx         # Quote display component
├─ routes/
│  └─ queots.ts          # API loader function
├─ styles/
│  └─ Center.module.css  # Component CSS
├─ .env.local            # Environment variables
└─ package.json
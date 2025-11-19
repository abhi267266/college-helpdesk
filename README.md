# College Helpdesk Chatbot

A Next.js application that answers questions about college courses, fees, and departments using a SQLite database and Google's Gemini API.

## Features

- **AI-Powered**: Uses Gemini 1.5 Flash to answer natural language queries.
- **Data-Driven**: Fetches real-time data from a local SQLite database.
- **Modern UI**: Clean, responsive chat interface built with Tailwind CSS.

## Setup

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Seed the database**:
    ```bash
    npx tsx scripts/seed.ts
    ```

3.  **Configure Environment**:
    Create a `.env.local` file in the root directory:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: SQLite (better-sqlite3)
- **AI**: Google Gemini API
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

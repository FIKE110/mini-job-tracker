# 🚀 Mini Job Tracker

A premium, full-stack job application tracker built with Next.js 14. Designed to help you organize your job search and leverage AI to optimize your applications.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## ✨ Features

- **🎨 Premium UI**: A modern, glassmorphism-inspired interface with dark mode, smooth animations, and a responsive design.
- **📊 Job Dashboard**: View all your applications in a clean, organized table.
- **📝 Application Management**: Easily add, edit, and delete job entries.
- **🤖 AI-Powered Insights**: Paste a job description to instantly get a summary and tailored skill recommendations (powered by OpenAI).
- **💾 Local Persistence**: Data is saved locally to `jobs.json`, so you never lose your progress.
- **⚡ Fast & Responsive**: Built on the latest Next.js App Router for optimal performance.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Vanilla CSS (Modules & Global Variables) with a custom design system
- **Backend**: Next.js API Routes (Serverless functions)
- **Database**: Local JSON file system (No external DB required)
- **AI Integration**: OpenAI API

---

## 🚀 Getting Started

Follow these steps to get the application running on your local machine.

### Prerequisites

- **Node.js**: Version 18.17.0 or higher is required.
- **npm** or **pnpm**: Package manager.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd assessment
```

### 2. Install Dependencies

Install the necessary packages using npm:

```bash
npm install
```

### 3. Configure Environment Variables

To use the AI features, you need an OpenAI API key.

1.  Create a file named `.env.local` in the root directory.
2.  Add your API key:

```env
OPENAI_API_KEY=sk-your-openai-api-key-here
```

> **Note**: If you don't have an API key, the app will automatically use a **Mock Mode**, returning simulated AI responses so you can still test the UI.

### 4. Run the Development Server

Start the app in development mode:

```bash
npm run dev
```

The server will start on `http://localhost:3000` (or `3001` if 3000 is busy).

### 5. Open the App

Visit [http://localhost:3000](http://localhost:3000) in your browser to start tracking your jobs!

---

## 📖 How to Use

### Adding a Job
1.  Fill out the **"Add Application"** form on the left.
2.  Enter the Job Title, Company, and Link.
3.  Select the current status (Applied, Interviewing, etc.).
4.  Click **"Add Job"**.

### Using AI Analysis
1.  In the form, paste the full job description into the text area.
2.  Click the **"Analyze with AI"** button.
3.  Wait for the insights to appear below the form. You'll see a summary and key skills to highlight on your resume.

### Managing Jobs
- **Edit**: Click the "Edit" button on any row in the table to populate the form with that job's data. Update the fields and click "Update Job".
- **Delete**: Click the "Delete" button to remove an application permanently.

---

## 📂 Project Structure

```
├── src/
│   ├── app/                 # Next.js App Router pages & API
│   │   ├── api/             # Backend API routes
│   │   ├── globals.css      # Global styles & design system
│   │   ├── layout.tsx       # Root layout & font configuration
│   │   └── page.tsx         # Main dashboard page
│   ├── components/          # Reusable UI components
│   │   ├── JobForm.tsx      # Form for adding/editing jobs
│   │   ├── JobList.tsx      # Data table for jobs
│   │   └── AIAnalyzer.tsx   # AI feature component
│   ├── lib/                 # Utilities (DB helper)
│   └── types.ts             # TypeScript interfaces
├── jobs.json                # Local database file
├── public/                  # Static assets
└── package.json             # Project dependencies
```

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

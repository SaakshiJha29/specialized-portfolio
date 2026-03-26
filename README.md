# Developer Portfolio 🚀

A modern, responsive, and highly interactive developer portfolio built with React to showcase skills, projects, certifications, and achievements.

## ✨ Main Features

- **Dynamic Theme Switching**: Seamless Light/Dark mode toggling with persisted state.
- **Interactive UI/UX**:
  - Custom dynamic cursor that transforms and glows when hovering over interactive elements.
  - Smooth scroll progress bar at the top of the viewport.
  - Reveal animations on scroll using Framer Motion.
- **Sectioned Architecture**:
  - **Hero**: Engaging introduction with floating design elements and quick action buttons.
  - **About & Skills**: Detailed breakdown of frontend, backend, tools, and language proficiencies.
  - **Projects**: Interactive project cards showcasing screenshots, tech stacks, and quick links to live demos and GitHub repositories.
  - **Certifications & Training**: Dedicated sections to highlight completed courses, degrees, and professional certifications.
  - **Achievements**: A grid of milestones (Hackathons, LeetCode, GitHub open source).
- **Fully Responsive**: Optimized for seamless viewing on mobile, tablet, and desktop screens using Tailwind CSS.
- **Centralized Data Management**: All portfolio content (projects, skills, links) is managed from a single `portfolioData.js` file, making it incredibly easy to update without touching the UI components.

## 🛠 Tech Stack

- **Frontend Framework**: React.js (via Vite)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons (Fa, Si, Hi icon sets)
- **Deployment**: Ready for Vercel / Netlify

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation & Local Development
1. Clone the repository.
2. Navigate into the project directory.
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173/` (or the port provided in the terminal).

## 📝 How to Update Content
To update any information on the portfolio (add a new project, update your resume link, change your bio), simple edit the `src/data/portfolioData.js` file. The UI will automatically populate with the new data!

## 🚢 Deployment (Vercel)
This project is configured out-of-the-box for deployment on Vercel.
1. Push your code to a GitHub repository.
2. Log into your Vercel account and click **Add New Project**.
3. Import the GitHub repository.
4. Leave all build settings as default (Framework Preset: Vite, Build Command: `npm run build`).
5. Click **Deploy**.

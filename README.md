<div align="center">

# 🌐 Athira Rajagopalan — Personal Portfolio

**A modern, responsive personal portfolio website built with Angular**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Portfolio-4F46E5?style=for-the-badge&logo=vercel)](https://athira-portfolio-site.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/athira-16/athira-portfolio-site)
[![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)

</div>

---

## 📌 Overview

This is my **personal portfolio website**, built from scratch using **Angular** and **TypeScript**. It serves as a central hub for my professional identity — showcasing who I am, what I've built, the skills I bring, and how to get in touch.

The portfolio is designed to be clean, fast, and easy to navigate, with a fully responsive layout that works across all devices.

> 🔗 **Live:** [athira-portfolio-site.vercel.app](https://athira-portfolio-site.vercel.app) &nbsp;|&nbsp; 📂 **Repo:** [github.com/athira-16/athira-portfolio-site](https://github.com/athira-16/athira-portfolio-site)

---

## ✨ Sections

### 👋 Hero / About
- A welcoming introduction with my name, role, and a brief personal bio
- Clear call-to-action links to my resume, GitHub, and LinkedIn

### 🛠️ Skills
- A visual overview of my technical skill set across frontend, backend, databases, and DevOps
- Organised by category for quick scanning

### 💼 Projects
- Showcase of key personal and professional projects with descriptions, tech stack tags, and links to live demos and source code
- Highlights include **TaskFlow** (MERN stack) and **Home Baker** (HTML/CSS/JS)

### 📅 Experience
- Timeline of my professional journey — full-stack development roles and prior experience as an Assistant Professor in Computer Science
- Key achievements and contributions highlighted for each role

### 📬 Contact
- Simple contact section with links to email, LinkedIn, and GitHub
- Encourages collaboration and open to new opportunities

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Angular** | SPA framework — component architecture, routing, modules |
| **TypeScript** | Strongly typed JavaScript for reliable, maintainable code |
| **HTML5** | Semantic page structure and templates |
| **CSS3** | Styling, responsive layout, animations |
| **Vercel** | Deployment and hosting |

---

## 📁 Project Structure

```
athira-portfolio-site/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── hero/             # Hero / About section
│   │   │   ├── skills/           # Skills section
│   │   │   ├── projects/         # Projects showcase
│   │   │   ├── experience/       # Experience timeline
│   │   │   └── contact/          # Contact section
│   │   ├── app.component.ts      # Root component
│   │   ├── app.component.html
│   │   ├── app.module.ts         # App module declarations
│   │   └── app-routing.module.ts # Route configuration
│   ├── assets/                   # Images, icons, resume PDF
│   ├── environments/             # Environment config (dev/prod)
│   └── styles.css                # Global styles
├── angular.json                  # Angular CLI configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16+
- [Angular CLI](https://angular.io/cli) v15+

```bash
npm install -g @angular/cli
```

### 1. Clone the Repository

```bash
git clone https://github.com/athira-16/athira-portfolio-site.git
cd athira-portfolio-site
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Locally

```bash
ng serve
```

Open your browser at `http://localhost:4200`

### 4. Build for Production

```bash
ng build --configuration production
```

Output will be in the `dist/` folder, ready for deployment.

---

## 🌐 Deployment

This portfolio is deployed on **Vercel** with automatic deployments triggered on every push to the `main` branch.

To deploy your own fork:

1. Import the repository into [Vercel](https://vercel.com/)
2. Set the **Framework Preset** to `Angular`
3. Set the **Build Command** to `ng build --configuration production`
4. Set the **Output Directory** to `dist/athira-portfolio-site`
5. Click **Deploy**

---

## 🎯 Key Highlights

- Built as a **Single Page Application (SPA)** with Angular's component-based architecture
- Fully **responsive design** — optimised for mobile, tablet, and desktop
- Clean separation of concerns — each portfolio section is an independent Angular component
- Deployed via **Vercel CI/CD** — live updates on every push to `main`
- Written in **TypeScript** throughout for type safety and maintainability

---

## 🧑‍💻 Author

**Athira Rajagopalan**  
Full Stack Developer | Perth, WA, Australia

[![Portfolio](https://img.shields.io/badge/Portfolio-athira--portfolio--site.vercel.app-4F46E5?style=flat-square)](https://athira-portfolio-site.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com/in/athirarajagopalan)
[![GitHub](https://img.shields.io/badge/GitHub-athira--16-181717?style=flat-square&logo=github)](https://github.com/athira-16)

---

## 📄 License

This project is open source and available under the [MIT License](./LICENSE).

---

<div align="center">

⭐ If you like this portfolio, feel free to star the repo!

</div>

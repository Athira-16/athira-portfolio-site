import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
})
export class ProjectsComponent implements OnInit {
  projects = [
    {
      title: 'TaskFlow – Full-Stack Project Management Application',
      desc: 'Developed a full-stack project management platform that enables users to create, manage, and track projects and tasks efficiently. Built using React.js, Node.js, Express.js, and MongoDB, the application features secure JWT-based authentication, project and task CRUD operations, drag-and-drop Kanban boards for task status management, responsive UI design, and RESTful APIs. Deployed the frontend on Vercel and backend on Render with MongoDB Atlas for cloud database management, ensuring high availability and scalability. This project demonstrates proficiency in full-stack development, modern web technologies, and best practices in software engineering.',
      link: 'https://taskflow-rho-three.vercel.app/',
      github: 'https://github.com/Athira-16/taskflow',
    },
    {
      title: 'Sweet Delights – Home Baking Business Website',
      desc: 'Designed and developed a responsive landing page for a home baking business, showcasing products, services, and contact information through a clean and user-friendly interface. Implemented modern UI/UX principles, interactive features, and mobile responsiveness to enhance customer engagement. Deployed the application on Vercel for fast, reliable, and scalable hosting.',
      link: 'https://home-baker-site.vercel.app/',
      github: 'https://github.com/Athira-16/home-baker-site',
    },

    {
      title: 'Personal Portfolio Website',
      desc: 'Designed and developed a modern, responsive portfolio website using Angular to showcase my professional experience, technical skills, projects, and achievements. Implemented a clean and intuitive user interface with a focus on performance, accessibility, and user experience. Deployed the application on Vercel for reliable hosting and seamless access across devices.',
      link: 'https://athira-portfolio-site.vercel.app/',
      github: 'https://github.com/Athira-16/athira_portfolio_site',
    },
  ];

  constructor() {}

  ngOnInit(): void {}
}

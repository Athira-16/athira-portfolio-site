import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
     projects = [
    { title: 'Project One', desc: 'A CRUD app with authentication using MERN stack.' },
    { title: 'Project Two', desc: 'A daily tracking web app built with Angular + Node.js.' },
    { title: 'Project Three', desc: 'Portfolio website built with HTML, CSS, and JavaScript.' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}

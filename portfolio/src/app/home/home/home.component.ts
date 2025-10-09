import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <div class="container">
      <app-header></app-header>
      <app-hero></app-hero>
    </div>
    <main>
      <app-about id="about"></app-about>
      <app-skills id="skills"></app-skills>
      <app-projects id="projects"></app-projects>
      <app-experience id="experience"></app-experience>
      <app-contact id="contact"></app-contact>
    </main>
    <app-footer></app-footer>
  `,

  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}

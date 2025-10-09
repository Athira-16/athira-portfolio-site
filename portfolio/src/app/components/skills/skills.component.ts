import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {
   skills = ['HTML','CSS','Bootstrap','JavaScript/Typescript','React','Node.js','MongoDB','My Sql','Git'];

  constructor() { }

  ngOnInit(): void {
  }

}

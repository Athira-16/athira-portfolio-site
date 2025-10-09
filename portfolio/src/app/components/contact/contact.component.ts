import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required]
  });
  toastVisible = false;

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    if (this.form.valid) {
      this.toastVisible = true;
      setTimeout(() => this.toastVisible = false, 3000);
      this.form.reset();
    } else {
      this.form.markAllAsTouched();
    }
  }
}


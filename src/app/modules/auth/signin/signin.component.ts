import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '@services/auth.service';

@Component({
  selector: 'app-signin',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.scss'
})
export class SigninComponent {
  dataForm!: UntypedFormGroup;
  submitted: boolean = false;

  public authService = inject(AuthService);
  public fb = inject(UntypedFormBuilder);

  ngOnInit(): void {
    console.log(this.authService);

    this.dataForm = this.fb.group({
      username: ['Admin', [Validators.required]],
      password: ['Admin', [Validators.required]]
    })
  }

  get formControls() {
    return this.dataForm.controls;
  }

  login() {
    this.submitted = true;
    if (this.dataForm.valid) { this.authService.login(this.dataForm.value); }
  }
}

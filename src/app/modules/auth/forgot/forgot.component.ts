import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { DataService } from '@services/data.service';
import { FixedRoutes, Modules } from '../../../app.url';


@Component({
  selector: 'app-forgot',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './forgot.component.html',
  styleUrl: './forgot.component.scss'
})
export class ForgotComponent {
  logInForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private auth: AuthService, private ds: DataService) {
    this.logInForm = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]]
    });
  }

  onSubmit() {
    if(this.logInForm.valid){
      this.ds.post(Modules.forgetPassword, this.logInForm.value).then((response:any) => {
      console.log(response);
    });
    }
  }
}

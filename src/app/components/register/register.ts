import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../service/user-auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  submittedData: any = null;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [
        Validators.required,
        Validators.email,
        Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')
      ]],
      mobileNumbers: this.fb.array([this.createMobileControl()]),
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  private createMobileControl() {
    return this.fb.control('', [Validators.required, Validators.pattern('^01[0125][0-9]{8}$')]);
  }

  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  get mobileNumbers() {
    return this.registerForm.get('mobileNumbers') as FormArray;
  }

  addMobile() {
    this.mobileNumbers.push(this.createMobileControl());
  }

  removeMobile(index: number) {
    if (this.mobileNumbers.length > 1) {
      this.mobileNumbers.removeAt(index);
    }
  }

  onSubmit() {
  if (this.registerForm.valid) {
    this.isLoading = true;

    const payload = {
      name: this.registerForm.value.fullName,
      email: this.registerForm.value.email,
      password: this.registerForm.value.password,
    };

    this.authService.register(payload).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.submittedData = { ...this.registerForm.value };

        alert('Account Created Successfully! 🌸');

        this.registerForm.reset();
        this.clearMobileArray();
        this.router.navigate(['/Login']);
      },
      error: (err: any) => {
        this.isLoading = false;
        console.error('API Error Details:', err.error.message);
        alert('Registration failed: ' + (err.error.message || 'Check your data'));
      }
    });
  } else {
    this.registerForm.markAllAsTouched();
  }
}

  resetForm() {
    this.registerForm.reset();
    this.submittedData = null;
    this.clearMobileArray();
  }

  private clearMobileArray() {
    while (this.mobileNumbers.length > 1) {
      this.mobileNumbers.removeAt(0);
    }
  }
}

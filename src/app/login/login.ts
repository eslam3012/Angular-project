import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule // مهم جداً للفورم والـ validation
  ],
  templateUrl: './login.html', // تأكد إن الامتداد .component.html لو لسه بيجيب خطأ
  styleUrls: ['./login.css']    // تأكد إن الامتداد .component.css لو لسه بيجيب خطأ
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    // تحديد الحقول المطلوبة عشان الزرار يشتغل ذكي
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      rememberMe: [false]
    });
  }

  onLogin() {
    if (this.loginForm.valid) {
      console.log('البيانات الجاهزة:', this.loginForm.value);

      // التعديل هنا: التوجيه المباشر للوحة تحكم المدير الجديدة
      this.router.navigate(['/dashboard/admin']);
    }
  }
}

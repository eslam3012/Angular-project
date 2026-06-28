import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})
export class StudentComponent implements OnInit {
  activeTab: string = 'grades'; // التبويب الحالي (grades أو complaint)
  studentName: string = 'اسم الطالب الحالي';
  
  gradesList: any[] = [];
  
  // لنموذج الشكوى الجديدة
  complaintSubject: string = '';
  complaintDescription: string = '';

  private apiUrl = 'https://api.your-backend-domain.com/api';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.loadMyGrades();
  }

  loadMyGrades(): void {
    this.http.get<any[]>(`${this.apiUrl}/student/my-grades`).subscribe({
      next: (data) => this.gradesList = data,
      error: (err) => console.error('خطأ في جلب الدرجات:', err)
    });
  }

  switchTab(tab: string) {
    this.activeTab = tab;
  }

  submitComplaint() {
    if (!this.complaintSubject.trim() || !this.complaintDescription.trim()) {
      alert('برجاء ملء جميع حقول الشكوى');
      return;
    }

    const payload = {
      subject: this.complaintSubject,
      description: this.complaintDescription,
      status: 'قيد الانتظار',
      dateCreated: new Date().toISOString().split('T')[0]
    };

    this.http.post(`${this.apiUrl}/complaints`, payload).subscribe({
      next: () => {
        alert('تم تقديم الشكوى بنجاح وهي قيد المراجعة الآن!');
        this.complaintSubject = '';
        this.complaintDescription = '';
        this.switchTab('grades');
      },
      error: (err) => console.error('خطأ في إرسال الشكوى:', err)
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
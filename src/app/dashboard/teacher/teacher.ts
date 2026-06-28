import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-teacher',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './teacher.html',
  styleUrls: ['./teacher.css']
})
export class TeacherComponent implements OnInit {
  selectedLevel: string = '1';
  selectedSubject: string = 'الرياضيات';
  
  studentsList: any[] = [];
  enteredGrades: { [studentId: string]: number } = {};
  
  teacherName: string = 'أستاذ المادة';
  private apiUrl = 'https://api.your-backend-domain.com/api';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    const params = new HttpParams().set('level', this.selectedLevel);
    this.http.get<any[]>(`${this.apiUrl}/students`, { params }).subscribe({
      next: (data) => {
        this.studentsList = data;
        this.studentsList.forEach(student => {
          this.enteredGrades[student.id || student.studentId] = student.currentGrade || null;
        });
      },
      error: (err) => console.error('خطأ في تحميل الطلاب:', err)
    });
  }

  onLevelChange(): void {
    this.loadStudents();
  }

  saveGrade(studentId: string): void {
    const gradeValue = this.enteredGrades[studentId];
    if (gradeValue === null || gradeValue === undefined || gradeValue < 0 || gradeValue > 100) {
      alert('الرجاء إدخال درجة صحيحة بين 0 و 100');
      return;
    }

    const payload = {
      studentId: studentId,
      subject: this.selectedSubject,
      grade: gradeValue,
      date: new Date().toISOString().split('T')[0]
    };

    this.http.post(`${this.apiUrl}/grades`, payload).subscribe({
      next: () => alert('تم حفظ وتثبيت الدرجة بنجاح!'),
      error: (err) => console.error('حدث خطأ أثناء حفظ الدرجة:', err)
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
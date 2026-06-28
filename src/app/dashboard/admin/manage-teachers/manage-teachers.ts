import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-teachers',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './manage-teachers.html',
  styleUrls: ['./manage-teachers.css']
})
export class ManageTeachersComponent implements OnInit {
  teachersList: any[] = [];
  private apiUrl = 'https://api.your-backend-domain.com/api/teachers'; // رابط الباك اند الفعلي

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadTeachers();
  }

  loadTeachers(): void {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.teachersList = data;
      },
      error: (err) => {
        console.error('خطأ في جلب بيانات المدرسين:', err);
      }
    });
  }
}
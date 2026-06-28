import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-admin-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './admin-reports.html',
  styleUrls: ['./admin-reports.css']
})
export class AdminReportsComponent implements OnInit {
  selectedSubject: string = 'الرياضيات';
  reportsList: any[] = [];
  
  private apiUrl = 'https://api.your-backend-domain.com/api/admin/reports';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadSubjectReport();
  }

  loadSubjectReport(): void {
    const params = new HttpParams().set('subject', this.selectedSubject);
    this.http.get<any[]>(this.apiUrl, { params }).subscribe({
      next: (data) => {
        this.reportsList = data;
      },
      error: (err) => console.error('خطأ في جلب تقرير المادة:', err)
    });
  }

  onSubjectChange(): void {
    this.loadSubjectReport();
  }
}
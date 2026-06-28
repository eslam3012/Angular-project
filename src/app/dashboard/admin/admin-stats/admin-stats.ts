import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-admin-stats',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './admin-stats.html',
  styleUrls: ['./admin-stats.css']
})
export class AdminStatsComponent implements OnInit {
  statsData: any = {
    totalStudents: 0,
    totalTeachers: 0,
    averageGrade: 0,
    passingRate: 0,
    highestGrade: 0
  };

  private apiUrl = 'https://api.your-backend-domain.com/api/admin/statistics';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.http.get<any>(this.apiUrl).subscribe({
      next: (data) => {
        this.statsData = data;
      },
      error: (err) => console.error('خطأ في جلب الإحصائيات:', err)
    });
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-complaints',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './manage-complaints.html',
  styleUrls: ['./manage-complaints.css']
})
export class ManageComplaintsComponent implements OnInit {
  complaintsList: any[] = [];
  isModalOpen: boolean = false;
  selectedComplaint: any = null;
  adminResponse: string = ''; // نص الرد

  private apiUrl = 'https://api.your-backend-domain.com/api/complaints';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadComplaints();
  }

  loadComplaints(): void {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => this.complaintsList = data,
      error: (err) => console.error('خطأ في تحميل الشكاوى:', err)
    });
  }

  openModal(complaint: any): void {
    this.selectedComplaint = complaint;
    this.adminResponse = complaint.response || '';
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedComplaint = null;
  }

  // إرسال الرد وتحديث الحالة (UC-07)
  submitResponse(): void {
    if (!this.adminResponse.trim()) {
      alert('برجاء كتابة الرد أولاً');
      return;
    }

    const payload = {
      response: this.adminResponse,
      status: 'تم الرد'
    };

    this.http.put(`${this.apiUrl}/${this.selectedComplaint.complaintId || this.selectedComplaint.id}`, payload)
      .subscribe({
        next: () => {
          alert('تم إرسال الرد وتحديث حالة الشكوى بنجاح!');
          this.loadComplaints(); // إعادة تحميل الجدول
          this.closeModal();
        },
        error: (err) => console.error('خطأ في إرسال الرد:', err)
      });
  }
}
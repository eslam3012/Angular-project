import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main-dashboard.html',
  styleUrls: ['./main-dashboard.css']
})
export class MainDashboardComponent {
  // بيانات البطاقات العلوية
  stats = {
    totalStudents: 35,
    totalTeachers: 6,
    totalCourses: 8,
    newComplaints: 3
  };

  // جدول أحدث الدرجات (اليمين)
  latestGrades = [
    { studentName: 'أحمد محمد علي', avatar: 'bi-person-circle', course: 'الرياضيات', grade: 85, date: '2025-06-05', teacher: 'محمد علي' },
    { studentName: 'سارة خالد أحمد', avatar: 'bi-person-circle', course: 'الفيزياء', grade: 100, date: '2025-06-05', teacher: 'أحمد حمدي' },
    { studentName: 'محمد عصام الدين', avatar: 'bi-person-circle', course: 'الكيمياء', grade: 92, date: '2025-06-04', teacher: 'عمر حسن' },
    { studentName: 'لبنى أحمد حسن', avatar: 'bi-person-circle', course: 'اللغة الإنجليزية', grade: 100, date: '2025-06-04', teacher: 'نهى إبراهيم' },
    { studentName: 'عمر فاروق', avatar: 'bi-person-circle', course: 'علوم الحاسب', grade: 95, date: '2025-06-03', teacher: 'أحمد حمدي' }
  ];

  // جدول المدرسين (الشمال)
  teachersList = [
    { name: 'أحمد محمد علي', course: 'الرياضيات', email: 'ahmed.m@school.com', phone: '01012345678' },
    { name: 'أحمد حمدي', course: 'الفيزياء', email: 'ahmed.h@school.com', phone: '01023456789' },
    { name: 'عمر حسن', course: 'الكيمياء', email: 'omar.h@school.com', phone: '01034567890' },
    { name: 'نهى إبراهيم', course: 'اللغة الإنجليزية', email: 'noha.i@school.com', phone: '01045678901' },
    { name: 'كريم سعيد', course: 'علوم الحاسب', email: 'kareem.s@school.com', phone: '01056789012' }
  ];

  // جدول أحدث الشكاوى (الأسفل)
  latestComplaints = [
    { id: 'COM1001', student: 'أحمد محمد علي', subject: 'شكوى بخصوص الدرجة في امتحان الرياضيات', date: '2025-06-05', status: 'قيد المراجعة', statusClass: 'warning' },
    { id: 'COM1002', student: 'سارة خالد أحمد', subject: 'طلب إعادة تصحيح ورقة الامتحان', date: '2025-06-04', status: 'قيد الانتظار', statusClass: 'secondary' },
    { id: 'COM1003', student: 'محمد عصام الدين', subject: 'الدرجة لا تتطابق مع التوقعات', date: '2025-06-03', status: 'تم الرد', statusClass: 'success' }
  ];
}

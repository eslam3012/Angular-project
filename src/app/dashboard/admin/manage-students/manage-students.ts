import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-students',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-students.html',
  styleUrls: ['./manage-students.css']
})
export class ManageStudentsComponent {
  // حالة المودال (مخفي في البداية)
  isModalOpen: boolean = false;

  // دوال التحكم في فتح وغلق المودال
  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }
}

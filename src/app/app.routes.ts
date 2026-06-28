import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { AdminComponent } from './dashboard/admin/admin';
import { MainDashboardComponent } from './dashboard/admin/main-dashboard/main-dashboard';
import { ManageStudentsComponent } from './dashboard/admin/manage-students/manage-students';
import { ManageTeachersComponent } from './dashboard/admin/manage-teachers/manage-teachers';
import { ManageComplaintsComponent } from './dashboard/admin/manage-complaints/manage-complaints';
import { AdminStatsComponent } from './dashboard/admin/admin-stats/admin-stats';
import { AdminReportsComponent } from './dashboard/admin/admin-reports/admin-reports';

import { TeacherComponent } from './dashboard/teacher/teacher';
import { StudentComponent } from './dashboard/student/student';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  {
    path: 'dashboard/admin',
    component: AdminComponent,
    children: [
      { path: '', redirectTo: 'main', pathMatch: 'full' }, // الافتراضي يفتح اللوحة الرئيسية
      { path: 'main', component: MainDashboardComponent },
      { path: 'students', component: ManageStudentsComponent },
      { path: 'teachers', component: ManageTeachersComponent },
      { path: 'complaints', component: ManageComplaintsComponent },
      { path: 'stats', component: AdminStatsComponent },
      { path: 'reports', component: AdminReportsComponent }
    ]
  },

  { path: 'dashboard/teacher', component: TeacherComponent },
  { path: 'dashboard/student', component: StudentComponent },
  { path: '**', redirectTo: 'login' }
];


/*import { ManageTeachersComponent } from './manage-teachers/manage-teachers.component';
import { ManageComplaintsComponent } from './manage-complaints/manage-complaints.component';
import { StatsComponent } from './stats/stats.component';

// داخل مصفوفة الـ children الخاصة بـ dashboard/admin:
{ path: 'teachers', component: ManageTeachersComponent },
{ path: 'complaints', component: ManageComplaintsComponent },
{ path: 'stats', component: StatsComponent },
{ path: 'reports', component: StatsComponent }*/
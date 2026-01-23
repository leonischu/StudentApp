import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StudentsService } from '../services/students';
import { Student } from '../types/student';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [AsyncPipe,CommonModule,RouterLink,RouterOutlet ],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {
  
 
  students$!:Observable<Student[]>
 studentService = inject(StudentsService)
ngOnInit(): void {
    this.getStudents();
    
  }

  private getStudents(): void {
    this.students$ = this.studentService.getStudents()
  }


}

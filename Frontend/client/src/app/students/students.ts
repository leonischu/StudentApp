import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StudentsService } from '../services/students';
import { Student } from '../types/student';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [AsyncPipe,CommonModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {
  
 
  students$!:Observable<Student[]>
 studentService = inject(StudentsService)
ngOnInit(): void {
   this.students$= this.studentService.getStudents()
    
  }


}

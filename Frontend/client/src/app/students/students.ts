import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StudentsService } from '../services/students';
import { Student } from '../types/student';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {
  
 
  students!:Observable<Student[]>
 studentService = inject(StudentsService)
ngOnInit(): void {
    this.studentService.getStudents()
    .subscribe(
      {
        next:(response: any)=>{
          console.log(response);
        },
        error:(err: any)=>{
          console.log(err)
        }
      }
    )
  }


}

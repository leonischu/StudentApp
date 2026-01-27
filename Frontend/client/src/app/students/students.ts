import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StudentsService } from '../services/students';
import { Student } from '../types/student';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [AsyncPipe,CommonModule,RouterLink,RouterOutlet ],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {
  toasterService!:ToastrService;
 
  students$!:Observable<Student[]>
 studentService = inject(StudentsService)
    ngOnInit(): void {
    this.getStudents();
    
  }

  private getStudents(): void {
    this.students$ = this.studentService.getStudents()
  }


  
   delete(id: number) {
    console.log(id);
    
    this.studentService.deleteStudent(id).subscribe({
      next: (response) => {
        this.getStudents();
        this.toasterService.success("Sucessfully Deleted");
      },
      error: err => {
        console.log(err);
        this.toasterService.success("Sucessfully Deleted");

      }
    })
  }

}



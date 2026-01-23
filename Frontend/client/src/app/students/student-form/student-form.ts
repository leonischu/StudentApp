import { JsonPipe } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentsService } from '../../services/students';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule,JsonPipe,RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm implements OnInit ,OnDestroy{
  form!:FormGroup;
  studentformSubscription!:Subscription;
  studentService = inject(StudentsService);
  isEdit= false;

  constructor(private fb:FormBuilder, private activatedRouter:ActivatedRoute){

  }
  ngOnDestroy(): void {
    this.studentformSubscription.unsubscribe();
  }
  onSubmit(){
   this.studentformSubscription= this.studentService.addStudent(this.form.value).subscribe({
      next:(response) =>{
        console.log(response);
      },
      error:err =>{
        console.log(err);
      }
    })
  }
  ngOnInit(): void {

    this.activatedRouter.params.subscribe(
      {
        next:(response) =>{
          console.log(response ['id']);
          this.studentService.getStudents(response['id']).subscribe({
            next:(response: any) =>{
              this.form.patchValue(response);
            }, error:(err: any) =>{
              console.log(err);
             this.isEdit = true;
            }
          })
        },

      error:err =>{
        console.log(err);

      }
      }
    )







    this.form = this.fb.group({
     
      name:['',Validators.required],
      address:[],
      phoneNumber:[],
      email:['',Validators.email]
    });
  
  }

}

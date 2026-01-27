import { JsonPipe } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentsService } from '../../services/students';
import { Subscription } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule,JsonPipe,RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm implements OnInit ,OnDestroy{
  form!:FormGroup;
  studentformSubscription!:Subscription;
  paramSubscription!:Subscription;
  studentService = inject(StudentsService);
  isEdit= false;
    id=0;

  constructor(private fb:FormBuilder, private activatedRouter:ActivatedRoute,private router:Router,private toasterService:ToastrService ){

  }
  ngOnDestroy(): void {

    if(this.studentformSubscription){
    this.studentformSubscription.unsubscribe();
    }
    if(this.paramSubscription){
      this.paramSubscription.unsubscribe();
    }




  }
  onSubmit(){

        if(!this.isEdit){
   this.studentformSubscription= this.studentService.addStudent(this.form.value).subscribe({
      next:(response) =>{
        console.log(response);
        this.toasterService.success("Student sucessfully added")
        this.router.navigateByUrl('/students');
      },
      error:err =>{
        console.log(err);
      }
    })}else{
    this.studentService.editStudent(this.id,this.form.value).subscribe(
      {next:value=>{
        this.toasterService.success("Edited sucessfully");
        this.router.navigateByUrl('/students')
      },error:err=>{
        this.toasterService.error('Unable to edit');
      }}
    )
  }
  }
  ngOnInit(): void {

   this.paramSubscription = this.activatedRouter.params.subscribe(
      {
        next:(response) =>{
          console.log(response ['id']);
          let id = response['id'];
          if(!id) return;
          this.studentService.getStudentMethod(id).subscribe({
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

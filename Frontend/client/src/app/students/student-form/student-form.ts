import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm implements OnInit {
  form!:FormGroup;
  constructor(private fb:FormBuilder){

  }
  ngOnInit(): void {
    this.form = this.fb.group({
     
      name:[],
      address:[],
      phoneNumber:[],
      email:[]
    });
  
  }

}

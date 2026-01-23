import { Routes } from '@angular/router';
import { Students } from './students/students';
import { StudentForm } from './students/student-form/student-form';

export const routes: Routes = [
    {
        path:'students',
        component:Students
    
    }
    {
        path:'students/:id',
        component:StudentForm
    
    }
];

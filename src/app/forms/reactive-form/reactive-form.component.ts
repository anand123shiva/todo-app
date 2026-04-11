import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";


@Component({
  selector: 'app-reactive-form',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {
  userForm:FormGroup=new FormGroup({
    fName:new FormControl("",[Validators.required,Validators.minLength(5)]),
    lName:new FormControl("",[Validators.required,Validators.minLength(3)]),
    userName:new FormControl(""),
    city:new FormControl(""),
    state:new FormControl("Noida"),
    zipCode:new FormControl(""),
    isAgreeTerms:new FormControl(false)
  })

  constructor(){
    this.userForm.controls['state'].disable();
    setTimeout(() => {
      this.userForm.controls['state'].enable(); 
    }, 5000);
  }
formValue:any;
  saveUserForm(){
    debugger;
    this.formValue=this.userForm.value;
    console.log(this.formValue);
  }
}

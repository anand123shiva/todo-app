import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule, NgIf } from "@angular/common";

@Component({
  selector: 'app-todolist',
  standalone:true,
  imports: [FormsModule, CommonModule,NgIf],
  templateUrl: './todolist.component.html',
  styleUrl: './todolist.component.css'
})
export class TodolistComponent {

taskArray: any[] = [];
  OnsubmitTsk(form:NgForm){
    console.log(form);
    this.taskArray.push({
      taskName:form.controls['task'].value,
      isCompleted:false
    });
    console.log(this.taskArray);
    form.reset();
  }

  OnDeleteTask(index:number){
    console.log(index);
    this.taskArray.splice(index,1);
  }

  taskCompleted(index:number){
    console.log(index);
    this.taskArray[index].isCompleted=!this.taskArray[index].isCompleted;
    console.log(this.taskArray);
  }

  OnSaaveTask(index:number){

  }

  OnEditTask(index:number){

  }
}

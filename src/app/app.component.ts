import { Component } from '@angular/core';
import { TodolistComponent } from "./todolist/todolist.component";
import { ReactiveFormComponent } from "./forms/reactive-form/reactive-form.component";

@Component({
  selector: 'app-root',
  imports: [ReactiveFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'todo-app';
}

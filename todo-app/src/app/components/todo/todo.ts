import { Component, input, output } from '@angular/core';
import { TodoItem } from '../../services/todo.service';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.scss',
})
export class Todo {
  data = input.required<TodoItem>();
  toggleComplete = output<void>();
  delete = output<void>();

  toggleTodo() {
    this.toggleComplete.emit();
  }

  deleteTodo() {
    this.delete.emit();
  }
}

import { Component, model, signal, OnInit, inject } from '@angular/core';
import { Btn } from '../btn/btn';
import { Todo } from '../todo/todo';
import { Input } from '../input/input';
import { TodoService, TodoItem } from '../../services/todo.service';

@Component({
  selector: 'app-list',
  imports: [Input, Btn, Todo],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List implements OnInit {
  private todoService = inject(TodoService);

  newTodo = model('');
  todos = signal<TodoItem[]>([]);

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe({
      next: (todos) => {
        this.todos.set(todos);
        console.log(todos);
      },
      error: (error) => console.error('Error loading todos:', error),
    });
  }

  addTodo() {
    const todoText = this.newTodo().trim();
    if (todoText === '' || todoText.length < 2) return;

    const newTodoItem = {
      Title: todoText,
      IsDone: false,
    };

    this.todoService.createTodo(newTodoItem).subscribe({
      next: (response) => {
        console.log('Todo created:', response);
        // Reload todos to get the updated list from server
        this.loadTodos();
        this.newTodo.set('');
      },
      error: (error) => console.error('Error creating todo:', error),
    });
  }

  toggleTodo(index: number) {
    const todo = this.todos()[index];
    if (!todo.Id) return;

    this.todoService.updateTodo(todo.Id, { IsDone: !todo.IsDone }).subscribe({
      next: (response) => {
        console.log('Todo updated:', response);
        // Update the local todo state
        this.todos.update((todos) =>
          todos.map((t, i) => (i === index ? { ...t, IsDone: !t.IsDone } : t))
        );
      },
      error: (error) => console.error('Error updating todo:', error),
    });
  }

  deleteTodo(index: number) {
    const todo = this.todos()[index];
    if (!todo.Id) return;

    this.todoService.deleteTodo(todo.Id).subscribe({
      next: () => {
        this.todos.update((todos) => todos.filter((_, i) => i !== index));
      },
      error: (error) => console.error('Error deleting todo:', error),
    });
  }
}

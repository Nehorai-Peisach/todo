import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TodoItem {
  Id?: number;
  Title: string;
  IsDone: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly apiUrl = 'http://localhost:3001/api/todos';

  constructor(private http: HttpClient) {}

  // GET - Get all todos
  getTodos(): Observable<TodoItem[]> {
    return this.http.get<TodoItem[]>(this.apiUrl);
  }

  // GET - Get a single todo by ID
  getTodo(id: number): Observable<TodoItem> {
    return this.http.get<TodoItem>(`${this.apiUrl}/${id}`);
  }

  // POST - Create a new todo
  createTodo(todo: Omit<TodoItem, 'Id'>): Observable<string> {
    return this.http.post(this.apiUrl, todo, { responseType: 'text' });
  }

  // PUT - Update an existing todo
  updateTodo(id: number, todo: Partial<TodoItem>): Observable<string> {
    return this.http.put(`${this.apiUrl}/${id}`, todo, { responseType: 'text' });
  }

  // DELETE - Delete a todo
  deleteTodo(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}

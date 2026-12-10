import './App.scss';
import { TodoList } from './components/TodoList';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import { useState } from 'react';
import { Todo } from './types/Todo';
import { NewTodoForm } from './components/NewTodoForm/NewTodoForm';
import { User } from './types/User';

function prepareTodos(): Todo[] {
  return todosFromServer.map(todo => ({
    ...todo,
    user: { ...usersFromServer.find(user => user.id === todo.userId) } as User,
  }));
}

function getUsers(): User[] {
  return usersFromServer.map(user => ({ ...user }));
}

function getUser(id: number): User {
  return getUsers().find(user => user.id === id) as User;
}

export const App = () => {
  const [currentTodos, setCurrentTodos] = useState(prepareTodos());

  const newId = +Math.max(...currentTodos.map(todo => todo.id)) + 1;

  const addTodo = (newTodo: {
    id: number;
    title: string;
    completed: boolean;
    userId: number;
  }) => {
    const enrichedToDo = { ...newTodo, user: getUser(newTodo.userId) } as Todo;

    setCurrentTodos(current => [...current, enrichedToDo]);
  };

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <NewTodoForm users={getUsers()} addTodo={addTodo} newId={newId} />

      <TodoList todos={currentTodos} />
    </div>
  );
};

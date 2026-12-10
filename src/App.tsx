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
    user: usersFromServer.find(user => user.id === todo.userId),
  }));
}

function getUsers(): User[] {
  return usersFromServer.map(user => ({ ...user }));
}

export const App = () => {
  const [currentTodos, setCurrentTodos] = useState(prepareTodos());

  const newId = +Math.max(...currentTodos.map(todo => todo.id)) + 1;

  const addTodo = (newTodo: Todo) => {
    setCurrentTodos(current => [...current, newTodo]);
  };

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <NewTodoForm users={getUsers()} addTodo={addTodo} newId={newId} />

      <TodoList todos={currentTodos} />
    </div>
  );
};

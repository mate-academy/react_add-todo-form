import './App.scss';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';

import { Form } from './components/Form';
import { TodoList } from './components/TodoList';
import { useState } from 'react';

function getUserById(userId: number) {
  return usersFromServer.find(user => user.id === userId) || null;
}

export const todos = todosFromServer.map(todo => ({
  ...todo,
  user: getUserById(todo.userId),
}));

export const App = () => {
  const [todosList, setTodosList] = useState(todos);

  return (
    <div className="App">
      <Form
        onAdd={todo =>
          setTodosList(currentTodosList => [
            ...currentTodosList,
            { ...todo, user: getUserById(todo.userId) },
          ])
        }
      />
      <TodoList todos={todosList} />
    </div>
  );
};

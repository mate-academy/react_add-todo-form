import './App.scss';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';

import { Form } from './components/Form';
import { TodoList } from './components/TodoList';
import { useState } from 'react';
import { ITodo } from './types/Todo';

function getUserById(userId: number) {
  return usersFromServer.find(user => user.id === userId)!;
}

export const todos: ITodo[] = todosFromServer.map(todo => ({
  ...todo,
  user: getUserById(todo.userId),
}));

export const App = () => {
  const [todosList, setTodosList] = useState(todos);

  return (
    <div className="App">
      <Form
        users={usersFromServer}
        onAdd={todo =>
          setTodosList(currentTodosList => {
            const nextId =
              currentTodosList.reduce(
                (maxId, currentTodo) => Math.max(maxId, currentTodo.id),
                0,
              ) + 1;

            return [...currentTodosList, { ...todo, id: nextId }];
          })
        }
      />
      <TodoList todos={todosList} />
    </div>
  );
};

import { useState } from 'react';
import './App.scss';

import todosFromServer from './api/todos';
import userFromServer from './api/users';
import { Form } from './components/Form/Form';
import { TodoList } from './components/TodoList';
import { Todo } from './types/todo';

const todosWithUsers: Todo[] = todosFromServer.map(todo => {
  const findedUser = userFromServer.find(user => user.id == todo.userId);

  return {
    ...todo,
    user: findedUser!,
  };
});

export const App = () => {
  const [todos, setTodos] = useState(todosWithUsers);

  const addTodo = (newTodo: Todo) => {
    const maxId = Math.max(...todos.map(todo => todo.id));

    setTodos(currentTodos => [
      ...currentTodos,
      {
        ...newTodo,
        id: maxId + 1,
      },
    ]);
  };

  return (
    <div className="App section">
      <h1 className="title">Add todo form</h1>

      <Form users={userFromServer} onSubmit={addTodo} />

      <TodoList todos={todos} />
    </div>
  );
};

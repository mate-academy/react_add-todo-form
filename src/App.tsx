import { FormEvent, useState } from 'react';
import { Todo, User } from './types';
import './App.scss';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import { TodoList } from './components/TodoList/TodoList';

function getUserById(userId: number): User {
  const findUser = usersFromServer.find(user => user.id === userId);

  if (!findUser) {
    throw new Error(`User with id ${userId} not found`);
  }

  return findUser;
}

export const todos: Todo[] = todosFromServer.map(todo => ({
  ...todo,
  user: getUserById(todo.userId),
}));

export const App = () => {
  const [todoList, setTodoList] = useState(todos);
  const [title, setTitle] = useState('');
  const [userId, setUserId] = useState('');
  const [hasTitleError, setHasTitleError] = useState(false);
  const [hasUserError, setHasUserError] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const hasNoUser = !userId;
    const hasNoTitle = !title.trim();

    setHasUserError(hasNoUser);
    setHasTitleError(hasNoTitle);

    if (hasNoUser || hasNoTitle) {
      return;
    }

    const newTodo: Todo = {
      id: Math.max(...todoList.map(todo => todo.id)) + 1,
      title,
      userId: Number(userId),
      completed: false,
      user: getUserById(Number(userId)),
    };

    setTodoList(current => [...current, newTodo]);

    setTitle('');
    setUserId('');
  };

  return (
    <div className="App">
      <h1 className="App__title">Add todo form</h1>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Title</label>

          <input
            id="title"
            type="text"
            data-cy="titleInput"
            value={title}
            placeholder="Enter a title"
            onChange={event => {
              setTitle(event.target.value);
              setHasTitleError(false);
            }}
          />

          {hasTitleError && <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <label htmlFor="user">User</label>
          <select
            id="user"
            data-cy="userSelect"
            value={userId}
            onChange={event => {
              setUserId(event.target.value);
              setHasUserError(false);
            }}
          >
            <option value="" disabled>
              Choose a user
            </option>

            {usersFromServer.map(user => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>

          {hasUserError && <span className="error">Please choose a user</span>}
        </div>

        <button type="submit" data-cy="submitButton">
          Add
        </button>
      </form>

      <section className="TodoList">
        <TodoList todos={todoList} />
      </section>
    </div>
  );
};

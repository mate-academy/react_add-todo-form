import './App.scss';

import { useState } from 'react';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';

import { TodoList } from './components/TodoList';

import type { Todo, User } from './types';

export const App = () => {
  const users: User[] = usersFromServer;

  // Dodajemy użytkowników do początkowych TODO
  const initialTodos: Todo[] = todosFromServer.map(todo => ({
    ...todo,
    user: users.find(user => user.id === todo.userId)!,
  }));

  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const [title, setTitle] = useState('');
  const [userId, setUserId] = useState('0');

  const [titleError, setTitleError] = useState(false);
  const [userError, setUserError] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    const isTitleValid = trimmedTitle.length > 0;
    const isUserValid = userId !== '0';

    setTitleError(!isTitleValid);
    setUserError(!isUserValid);

    if (!isTitleValid || !isUserValid) {
      return;
    }

    const selectedUser = users.find(
      user => user.id === Number(userId),
    );

    if (!selectedUser) {
      return;
    }

    const maxId = Math.max(
      ...todos.map(todo => todo.id),
    );

    const newTodo: Todo = {
      id: maxId + 1,
      title: trimmedTitle,
      userId: selectedUser.id,
      completed: false,
      user: {
        id: selectedUser.id,
        name: selectedUser.name,
        username: selectedUser.username,
        email: selectedUser.email,
      },
    };

    setTodos(currentTodos => [...currentTodos, newTodo]);

    // Czyszczenie formularza
    setTitle('');
    setUserId('0');

    setTitleError(false);
    setUserError(false);
  };

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Title</label>

          <input
            id="title"
            type="text"
            data-cy="titleInput"
            placeholder="Enter a title"
            value={title}
            onChange={event => {
              const cleanTitle = event.target.value.replace(
                /[^a-zA-Zа-яА-ЯіІїЇєЄґҐ0-9 ]/g,
                '',
              );

              setTitle(cleanTitle);
              setTitleError(false);
            }}
          />

          {titleError && (
            <span className="error">
              Please enter a title
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="user">User</label>

          <select
            id="user"
            data-cy="userSelect"
            value={userId}
            onChange={event => {
              setUserId(event.target.value);
              setUserError(false);
            }}
          >
            <option value="0">
              Choose a user
            </option>

            {users.map(user => (
              <option value={user.id} key={user.id}>
                {user.name}
              </option>
            ))}
          </select>

          {userError && (
            <span className="error">
              Please choose a user
            </span>
          )}
        </div>

        <button type="submit" data-cy="submitButton">
          Add
        </button>
      </form>

      <TodoList todos={todos} />
    </div>
  );
};

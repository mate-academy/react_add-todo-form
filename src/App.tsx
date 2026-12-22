import './App.scss';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import { FormEventHandler, useState } from 'react';
import { TodoList } from './components/TodoList';

export const App = () => {
  const todosWithUser = todosFromServer.map(todo => ({
    ...todo,
    user: usersFromServer.find(user => user.id === todo.userId)!,
  }));

  const [users, setUsers] = useState('');

  const [title, setTitle] = useState('');

  const [titleError, setTitleError] = useState(false);

  const [userError, setUserError] = useState(false);

  const [todos, setTodos] = useState(todosWithUser);

  const handleSubmit: FormEventHandler = event => {
    event.preventDefault();

    if (users === '') {
      setUserError(true);
    } else {
      setUserError(false);
    }

    if (title.trim() === '') {
      setTitleError(true);
    } else {
      setTitleError(false);
    }

    const isTitleInvalid = title.trim() === '';

    setTitleError(isTitleInvalid);

    const isUserInvalid = users === '';

    setUserError(isUserInvalid);

    if (isTitleInvalid) {
      return;
    }

    if (isUserInvalid) {
      return;
    }

    const largestId = todos.reduce(
      (largest, record) => Math.max(largest, record.id),
      0,
    );

    const userTodo = usersFromServer.find(user => user.id === Number(users));

    if (!userTodo) {
      return;
    }

    const newTodo = {
      id: largestId + 1,
      title: title,
      completed: false,
      userId: Number(users),
      user: userTodo,
    };

    setTodos(prev => [...prev, newTodo]);

    setTitle('');
    setUsers('');
  };

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form action="/api/todos" method="POST" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Title: </label>
          <input
            id="title"
            value={title}
            onChange={event => {
              setTitle(event.target.value);
              setTitleError(false);
            }}
            type="text"
            data-cy="titleInput"
            placeholder="Enter a title"
          />
          {titleError && <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <label htmlFor="user">User: </label>
          <select
            id="user"
            onChange={event => {
              setUsers(event.target.value);
              setUserError(false);
            }}
            data-cy="userSelect"
            value={users}
          >
            <option value="" disabled>
              Choose a user
            </option>

            {usersFromServer.map(user => {
              return (
                <option value={user.id} key={user.id}>
                  {user.name}
                </option>
              );
            })}
          </select>

          {userError && <span className="error">Please choose a user</span>}
        </div>

        <button type="submit" data-cy="submitButton">
          Add
        </button>
      </form>

      <TodoList todos={todos} />
    </div>
  );
};

import './App.scss';
import { TodoList } from './components/TodoList';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import { useState } from 'react';
import { Todo } from './types';

export const App = () => {
  function findUser(li: Todo) {
    const user = usersFromServer.find(
      userFromServer => userFromServer.id === li.userId,
    );

    if (!user) {
      throw new Error(`User not found`);
    }

    return {
      ...li,
      user,
    };
  }

  const firstTodo = todosFromServer.map(todo => findUser(todo));
  const [todos, setTodos] = useState(firstTodo);
  const [inputTitle, setInputTitle] = useState('');
  const [checkedValue, setCheckedValue] = useState('');

  const [hasUser, setHasUser] = useState(true);
  const [hasTitle, setHasTitle] = useState(true);

  function handleButton(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const title = formData.get('title');
    const user = formData.get('user');

    const titleText = typeof title === 'string' ? title.trim() : '';

    const isTitleValid = titleText !== '';
    const isUserValid = user !== null && user !== '';

    setHasTitle(isTitleValid);
    setHasUser(isUserValid);

    if (!isTitleValid || !isUserValid) {
      return;
    }

    const biggestId = Math.max(...todos.map(todo => todo.id));

    const newTodo: Todo = {
      id: biggestId + 1,
      title: titleText,
      completed: false,
      userId: +user,
    };

    setTodos([...todos, findUser(newTodo)]);
    setCheckedValue('');
    setInputTitle('');
  }

  function handleChangeInput(event: React.FormEvent<HTMLInputElement>) {
    const title = event.currentTarget.value;
    const titleText = typeof title === 'string' ? title : '';

    const regex = /^([a-z]|[A-Z]|[0-9]|[а-я]|[А-Я]|[ЯіІїЇєЄґ]|[\s]){1,}$/;

    if (!regex.test(titleText)) {
      setInputTitle(titleText.replace(/[^a-zA-Z0-9а-яА-ЯіІїЇєЄґ\s]/g, ''));
    } else {
      setInputTitle(titleText);
    }

    if (hasTitle) {
      return;
    }

    setHasTitle(true);
  }

  function handleChangeSelect(event: React.ChangeEvent<HTMLSelectElement>) {
    const user = event.currentTarget.value;

    setCheckedValue(user);

    if (hasUser) {
      return;
    }

    const isUserValid = user !== null && user !== '';

    setHasUser(isUserValid);
  }

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form onSubmit={handleButton} action="/api/todos" method="POST">
        <div className="field">
          <label htmlFor="title">Enter title of todo task </label>
          <input
            type="text"
            data-cy="titleInput"
            name="title"
            placeholder="Enter title"
            value={inputTitle}
            onChange={handleChangeInput}
            id="title"
          />
          {hasTitle || <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <label htmlFor="user">Choose person of todo task </label>
          <select
            data-cy="userSelect"
            value={checkedValue}
            onChange={handleChangeSelect}
            name="user"
            id="user"
          >
            <option value="" disabled>
              Choose a user
            </option>
            {usersFromServer.map(user => (
              <option value={user.id} key={user.id}>
                {user.name}
              </option>
            ))}
          </select>
          {hasUser || <span className="error">Please choose a user</span>}
        </div>

        <button type="submit" data-cy="submitButton">
          Add
        </button>
      </form>

      <TodoList todos={todos} />
    </div>
  );
};

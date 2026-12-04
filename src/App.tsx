import './App.scss';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import classNames from 'classnames';
import { useState } from 'react';
import { TodoList } from './components/TodoList';

export const App = () => {
  const [userSelectError, setUserSelectError] = useState(false);
  const [titleError, setTitleError] = useState(false);

  const [titleValue, setTitleValue] = useState('');
  const [userSelectId, setUserSelectId] = useState(0);

  const [todos, setTodos] = useState(todosFromServer);
  const [todoId, setTodoId] = useState(
    Math.max(...todos.map(todo => todo.id)) + 1,
  );

  function formSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const user = usersFromServer.find(currUser => currUser.id === userSelectId);
    const newTodo = {
      id: todoId,
      title: titleValue,
      userId: userSelectId,
      completed: false,
      user: user,
    };

    if (titleValue && userSelectId > 0) {
      setTodos(currentTodos => [...currentTodos, newTodo]);
      setTitleValue('');
      setUserSelectId(0);
      setTodoId(todoId + 1);
    } else {
      setTitleError(!titleValue);
      setUserSelectError(!(userSelectId > 0));
    }

    return;
  }

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form action="/api/todos" method="POST" onSubmit={formSubmit}>
        <div className="field">
          <label htmlFor="titleInput">Title: </label>
          <input
            id="titleInput"
            type="text"
            data-cy="titleInput"
            placeholder="Enter a title"
            value={titleValue}
            onChange={event => {
              setTitleValue(event.target.value);
              setTitleError(false);
            }}
          />
          <span
            className={classNames('error', {
              disabled: !titleError,
            })}
          >
            Please enter a title
          </span>
        </div>

        <div className="field">
          <label htmlFor="userSelect">Selected user: </label>
          <select
            id="userSelect"
            data-cy="userSelect"
            value={userSelectId}
            onChange={event => {
              setUserSelectId(+event.target.value);
              setUserSelectError(false);
            }}
          >
            <option value="0" disabled>
              Choose a user
            </option>
            {usersFromServer.map(user => (
              <option value={user.id} key={user.id}>
                {user.name}
              </option>
            ))}
          </select>

          <span
            className={classNames('error', {
              disabled: !userSelectError,
            })}
          >
            Please choose a user
          </span>
        </div>

        <button type="submit" data-cy="submitButton">
          Add
        </button>
      </form>

      <TodoList todos={todos} />
    </div>
  );
};

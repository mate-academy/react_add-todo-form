import './App.scss';
import React, { useState } from 'react';
import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import { TodoList } from './components/TodoList';

export const App = () => {
  const [hasTitleError, setHasTitleError] = useState(false);
  const [hasUserError, setHasUserError] = useState(false);
  const [userId, setUserId] = useState('');
  const [title, setTitle] = useState('');
  const [todos, setTodos] = useState(() => {
    return todosFromServer.map(todo => {
      const user = usersFromServer.find(
        candidate => candidate.id === todo.userId,
      );

      if (!user) {
        throw new Error(`User not found for TODO ${todo.id}`);
      }

      return {
        ...todo,
        user,
      };
    });
  });

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form
        onSubmit={submitEvent => {
          submitEvent.preventDefault();

          setHasTitleError(!title.trim());
          setHasUserError(userId === '');

          if (!title.trim() || userId === '') {
            return;
          }

          const user = usersFromServer.find(
            candidate => candidate.id === Number(userId),
          );

          if (!user) {
            return;
          }

          const ids = todos.map(todo => {
            return todo.id;
          });
          const newID = Math.max(0, ...ids) + 1;
          const newTodo = {
            id: newID,
            title: title.trim(),
            userId: user.id,
            completed: false,
            user: user,
          };

          setTodos(currentTodos => [...currentTodos, newTodo]);
          setTitle('');
          setUserId('');
        }}
      >
        <div className="field">
          <label htmlFor="todo-title">Title</label>
          <input
            placeholder="Enter a title"
            id="todo-title"
            type="text"
            data-cy="titleInput"
            value={title}
            onChange={changeEvent => {
              const enteredTitle = changeEvent.target.value;
              const cleanedTitle = enteredTitle.replace(
                /[^a-zа-щьюяіїєґ0-9 ]/gi,
                '',
              );

              setTitle(cleanedTitle);
              setHasTitleError(false);
            }}
          />
          {hasTitleError && <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <label htmlFor="todo-user">User</label>
          <select
            id="todo-user"
            value={userId}
            data-cy="userSelect"
            onChange={changeEvent => {
              setUserId(changeEvent.target.value);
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

      <TodoList todos={todos} />
    </div>
  );
};

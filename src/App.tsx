import { useState } from 'react';
import './App.scss';
import { TodoList } from './components/TodoList';
import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import { User } from './components/UserInfo/UserInfo';
type Todo = {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
  user: User;
};

export const App = () => {
  const [todos, setTodos] = useState<Todo[]>(
    todosFromServer.map(todo => {
      const user = usersFromServer.find(
        currentUser => currentUser.id === todo.userId,
      );

      return {
        ...todo,
        user: user,
      };
    }),
  );
  const [hasTitleError, setHasTitleError] = useState(false);
  const [hasUserError, setHasUserError] = useState(false);
  const [title, setTitle] = useState('');
  const [userId, setUserId] = useState('');
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (title.trim() === '') {
      setHasTitleError(true);
    } else {
      setHasTitleError(false);
    }

    if (userId === '') {
      setHasUserError(true);
    } else {
      setHasUserError(false);
    }

    if (title.trim() !== '' && userId !== '') {
      const newTodo: Todo = {
        id: Math.max(0, ...todos.map(todo => todo.id)) + 1,
        title: title,
        completed: false,
        userId: Number(userId),
        user: usersFromServer.find(
          currentUser => currentUser.id === Number(userId),
        )!,
      };

      setTodos([...todos, newTodo]);
      setTitle('');
      setUserId('');
    }
  };

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form action="/api/todos" method="POST" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="titleInput">Title: </label>
          <input
            type="text"
            id="titleInput"
            data-cy="titleInput"
            value={title}
            onChange={event => {
              setTitle(event.target.value);

              setHasTitleError(false);
            }}
            placeholder="Enter a title"
          />

          {hasTitleError && <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <label htmlFor="userSelect">User: </label>
          <select
            data-cy="userSelect"
            id="userSelect"
            value={userId}
            onChange={event => {
              setUserId(event.target.value);
              setHasUserError(false);
            }}
          >
            <option value="" disabled>
              Choose a user
            </option>
            {usersFromServer.map(currentUser => (
              <option key={currentUser.id} value={currentUser.id}>
                {currentUser.name}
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

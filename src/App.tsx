import { useState } from 'react';
import './App.scss';
import { TodoList } from './components/TodoList';
import usersFromServer from './api/users';
import todosFromServer from './api/todos';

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
      const user = usersFromServer.find(user => user.id === todo.userId);
      return {
        ...todo,
        user: user,
      };
    }),
  );
  const [hasTitleError, setHasTitleError] = useState(false);
  const [hasUserError, setHasUserError] = useState(false);
  const [title, setTitle] = useState('');
  const [userId, setUserId] = useState(0);
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    title.trim() === '' ? setHasTitleError(true) : setHasTitleError(false);
    userId === 0 ? setHasUserError(true) : setHasUserError(false);

    if (title.trim() !== '' && userId !== 0) {
      const newTodo: Todo = {
        id: Math.max(0, ...todos.map(t => t.id)) + 1,
        title: title,
        completed: false,
        userId: userId,
        user: usersFromServer.find(user => user.id === userId)!,
      };
      setTodos([...todos, newTodo]);
      setTitle('');
      setUserId(0);
    }
  };

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form action="/api/todos" method="POST" onSubmit={handleSubmit}>
        <div className="field">
          <input
            type="text"
            data-cy="titleInput"
            value={title}
            onChange={e => {
              setTitle(e.target.value);

              if (e.target.value.trim() !== '') {
                setHasTitleError(false);
              }
            }}
            placeholder="Enter a title"
          />

          {hasTitleError && <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <select
            data-cy="userSelect"
            value={userId}
            onChange={e => {
              setUserId(Number(e.target.value));

              if (Number(e.target.value) !== 0) {
                setHasUserError(false);
              }
            }}
          >
            <option value={0} disabled>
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

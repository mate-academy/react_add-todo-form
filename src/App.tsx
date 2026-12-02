import './App.scss';

import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import { useState } from 'react';
import { TodoList } from './components/TodoList/TodoList';
import { Todo, User } from './type/Todo';

export const App = () => {
  function getUserById(userId: number): User {
    return usersFromServer.find(user => user.id === userId)!;
  }

  const initialTodos: Todo[] = todosFromServer.map(todo => ({
    ...todo,
    user: getUserById(todo.userId),
  }));

  const [text, setText] = useState('');
  const [texterror, setTextError] = useState(false);
  const [opt, setOpt] = useState('0');
  const [opterror, setOptError] = useState(false);

  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (text === '' && opt === '0') {
      setTextError(true);
      setOptError(true);

      return;
    }

    if (text === '') {
      setTextError(true);

      return;
    }

    if (opt === '0') {
      setOptError(true);

      return;
    }

    const idmax = todos.length > 0 ? Math.max(...todos.map(e => +e.id)) : 0;

    const add: Todo = {
      id: idmax + 1,
      title: text,
      completed: false,
      userId: +opt,
      user: getUserById(+opt),
    };

    setTodos([...todos, add]);

    setText('');
    setOpt('0');
  }

  return (
    <div className="App">
      <h1>Add todo form</h1>
      <form action="/api/todos" method="POST" onSubmit={handleSubmit}>
        <div className="field">
          <input
            type="text"
            value={text}
            data-cy="titleInput"
            placeholder="Enter a title"
            onChange={e => {
              setText(e.target.value);
              setTextError(false);
            }}
          />
          {texterror && <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <select
            data-cy="userSelect"
            value={opt}
            onChange={e => {
              setOpt(e.target.value);
              setOptError(false);
            }}
          >
            <option value="0" disabled>
              Choose a user
            </option>
            {usersFromServer.map((e: User) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
          {opterror && <span className="error">Please choose a user</span>}
        </div>

        <button type="submit" data-cy="submitButton">
          Add
        </button>
      </form>

      <TodoList todos={todos} />
    </div>
  );
};

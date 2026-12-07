import './App.scss';
import { useState } from 'react';
import { TodoList } from './components/TodoList';
import usersFromServer from './api/users';
import todosFromServer from './api/todos';
import { SelectTable } from './components/SelectTable/SelectTable';
import type { Todo } from './types/Todo';

const matchTasks = todosFromServer.map(todo => {
  return {
    ...todo,
    user: usersFromServer.find(user => user.id === todo.userId)!,
  };
});

const getMaxId = (items: Todo[]) => {
  const ids = items.map(item => item.id);
  const max = Math.max(...ids) + 1;

  return max;
};

export const App = () => {
  const [todos, setTodos] = useState(() => matchTasks);
  const [titleError, setTitleError] = useState(false);
  const [userError, setUserError] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(0);
  const [title, setTitle] = useState('');

  function findUser(selectedId: number) {
    const neededUser = usersFromServer.find(user => user.id === selectedId)!;

    return {
      id: getMaxId(todos),
      title: title,
      userId: selectedUserId,
      completed: false,
      user: neededUser,
    };
  }

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form
        action="/api/todos"
        method="POST"
        onSubmit={event => {
          event.preventDefault();

          const titleErrorValue = !title.trim();
          const userErrorValue = selectedUserId.toString() === '0';

          setTitleError(titleErrorValue);
          setUserError(userErrorValue);

          if (titleErrorValue || userErrorValue) {
            return;
          }

          const newUser = findUser(selectedUserId);

          setTodos(prevTodos => [...prevTodos, newUser]);
          setUserError(false);
          setTitleError(false);
          setTitle('');
          setSelectedUserId(0);
        }}
      >
        <div className="field">
          <label htmlFor="titleInput">
            Title
            <input
              type="text"
              data-cy="titleInput"
              id="titleInput"
              placeholder="Enter a title"
              value={title}
              onChange={event => {
                setTitle(event.target.value);
                setTitleError(false);
              }}
            />
          </label>

          {titleError && <span className="error">Please enter a title</span>}
        </div>
        <SelectTable
          users={usersFromServer}
          onChange={userId => {
            setSelectedUserId(userId);
            setUserError(false);
          }}
          value={selectedUserId}
        />

        {userError && <span className="error">Please choose a user</span>}

        <button type="submit" data-cy="submitButton">
          Add
        </button>
      </form>

      <TodoList todos={todos} />
    </div>
  );
};

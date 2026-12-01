import './App.scss';
import { TodoInfo } from './components/TodoInfo';
import todosFromServer from './api/todos';
import usersFromServer from './api/users';
import { useState } from 'react';
import { Todo } from './types/todo';

const preparedTodos = todosFromServer.map(todo => ({
  ...todo,
  user: usersFromServer.find(user => todo.userId === user.id)!,
}));

type TodoListProps = {
  todos: Todo[];
};

export const TodoList: React.FC<TodoListProps> = ({ todos }) => {
  return (
    <section className="TodoList">
      {todos.map(todo => (
        <TodoInfo key={todo.id} todo={todo} />
      ))}
    </section>
  );
};

export const App = () => {
  const [todos, setTodos] = useState<Todo[]>(preparedTodos);
  const [title, setTitle] = useState('');
  const [titleError, setTitleError] = useState(false);
  const [user, setUser] = useState(0);
  const [userError, setUserError] = useState(false);

  function handleSubmit(submitEvent: React.FormEvent<HTMLFormElement>) {
    submitEvent.preventDefault();

    if (!title.trim()) {
      setTitleError(true);
    }

    if (user === 0) {
      setUserError(true);
    }

    if (!title.trim() || user === 0) {
      return;
    }

    setTodos(prevTodos => [
      ...prevTodos,
      {
        id: Math.max(0, ...prevTodos.map(todo => todo.id)) + 1,
        title: title,
        completed: false,
        userId: user,
        user: usersFromServer.find(allUsers => user === allUsers.id)!,
      },
    ]);

    setTitle('');
    setUser(0);
  }

  return (
    <div className="App">
      <h1>Add todo form</h1>

      <form action="/api/todos" method="POST" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Title </label>
          <input
            type="text"
            value={title}
            data-cy="titleInput"
            id="title"
            placeholder="Enter a title"
            onChange={changeEvent => {
              const normalizedValue = changeEvent.target.value.replace(
                /[^a-zабвгґдеєжзиіїйклмнопрстуфхцчшщьюя0-9 ]/gi,
                '',
              );

              setTitle(normalizedValue);
              setTitleError(false);
            }}
          />
          {titleError && <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <label htmlFor="user">User </label>
          <select
            data-cy="userSelect"
            id="user"
            value={user}
            onChange={changeEvent => {
              setUser(Number(changeEvent.target.value));
              setUserError(false);
            }}
          >
            <option value="0" disabled>
              Choose a user
            </option>

            {usersFromServer.map(availableUser => (
              <option key={availableUser.id} value={availableUser.id}>
                {availableUser.name}
              </option>
            ))}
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

import { useState } from "react";
import type { FormEvent } from "react";
import "./App.scss";

import usersFromServer, { type User } from "./api/users";
import todosFromServer from "./api/todos";
import type { Todo } from "./Types/Todos";
import { TodoList } from "./components/TodoList";

export const App = () => {
  const [title, setTitle] = useState("");
  const [titleError, setTitleError] = useState(false);
  const [userError, setUserError] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(0);

  const [todos, setTodos] = useState<Todo[]>(
    todosFromServer.map((todo) => {
      const user = usersFromServer.find(
        (candidateUser) => candidateUser.id === todo.userId,
      ) as User;

      return {
        ...todo,
        user,
      };
    }),
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setTitleError(true);
    }

    if (!selectedUserId) {
      setUserError(true);
    }

    if (!title.trim() || !selectedUserId) {
      return;
    }

    const selectedUser = usersFromServer.find(
      (user) => user.id === selectedUserId,
    ) as User;

    const newId = Math.max(...todos.map((todo) => todo.id)) + 1;

    const newTodo: Todo = {
      id: newId,
      title: title,
      completed: false,
      userId: selectedUserId,
      user: selectedUser,
    };

    setTodos([...todos, newTodo]);
    setTitle("");
    setSelectedUserId(0);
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
            placeholder="Write your TODO here"
            data-cy="titleInput"
            value={title}
            onChange={(event) => {
              setTitle(
                event.target.value.replace(/[^a-zA-Zа-яА-ЯіїєґІЇЄҐ0-9 ]/g, ""),
              );
              setTitleError(false);
            }}
          />

          {titleError && <span className="error">Please enter a title</span>}
        </div>

        <div className="field">
          <label htmlFor="user">User</label>

          <select
            id="user"
            data-cy="userSelect"
            value={selectedUserId}
            onChange={(event) => {
              setSelectedUserId(+event.target.value);
              setUserError(false);
            }}
          >
            <option value="0" disabled>
              Choose a user
            </option>

            {usersFromServer.map((user) => (
              <option value={user.id} key={user.id}>
                {user.name}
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

import { Todo } from '../../types/Todo';
import { User } from '../../types/User';
import { useState } from 'react';

type Props = {
  users: User[];
  newId: number;
  addTodo: (todo: Todo) => void;
};

export const NewTodoForm: React.FC<Props> = ({ users, newId, addTodo }) => {
  function getUser(id: number): User {
    return users.find(user => user.id === id) as User;
  }

  const [hasTitleError, setHasTitleError] = useState(false);
  const [hasUserError, setHasUserError] = useState(false);

  const [title, setTitle] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');

  const onAdd = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    setHasUserError(!selectedUserId);
    setHasTitleError(!trimmedTitle);

    if (!trimmedTitle || !selectedUserId) {
      return;
    }

    const userId = Number(selectedUserId);

    addTodo({
      id: newId,
      title: title,
      completed: false,
      userId: userId,
      user: getUser(userId),
    });

    setTitle('');
    setHasTitleError(false);
    setSelectedUserId('');
    setHasUserError(false);
  };

  const onChangeTitle = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    setTitle(value);
    if (value.trim()) {
      setHasTitleError(false);
    }
  };

  const onChangeUserSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;

    setSelectedUserId(value);
    if (value) {
      setHasUserError(false);
    }
  };

  return (
    <form action="/api/todos" method="POST" onSubmit={onAdd}>
      <div className="field">
        <label htmlFor="titleInput">Title</label>
        <input
          id="titleInput"
          type="text"
          data-cy="titleInput"
          value={title}
          onChange={onChangeTitle}
          placeholder="Type the title here"
        />
        {hasTitleError && <span className="error">Please enter a title</span>}
      </div>

      <div className="field">
        <label htmlFor="userSelect">Title</label>
        <select
          id="userSelect"
          data-cy="userSelect"
          onChange={onChangeUserSelect}
          value={selectedUserId}
          required
        >
          <option value="">Choose a user</option>
          {users.map(user => (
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
  );
};

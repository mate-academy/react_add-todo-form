import { useState } from 'react';
import { Todo } from '../../types/todo';
import { User } from '../../types/user';
import { Checkbox } from '../Checkbox/Checkbox';
import { TextField } from '../TextField/TextField';
import { UserSelect } from '../UserSelect/UserSelect';

interface Props {
  users: User[];
  onSubmit: (todo: Todo) => void;
}

export const Form: React.FC<Props> = ({ users, onSubmit }) => {
  const [count, setCount] = useState(0);
  const [userId, setUserId] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [title, setTitle] = useState('');

  const [titleError, setTitleError] = useState(false);
  const [userError, setUserError] = useState(false);

  const getUserById = (id: number) => {
    return users.find(user => user.id === id);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const hasTitle = !!title.trim();
    const hasUser = !!userId;

    setTitleError(!hasTitle);
    setUserError(!hasUser);

    if (!hasTitle || !hasUser) {
      return;
    }

    onSubmit({
      id: 0,
      title: title,
      completed: completed,
      userId: userId,
      user: getUserById(userId)!,
    });

    setCompleted(false);
    setTitle('');
    setUserId(0);

    setCount(count + 1);
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);

    if (value.trim()) {
      setTitleError(false);
    }
  };

  const handleUserIdChange = (id: number) => {
    setUserId(id);

    if (id) {
      setUserError(false);
    }
  };

  return (
    <form key={count} onSubmit={handleSubmit}>
      <TextField
        onChange={value => handleTitleChange(value)}
        title={title}
        hasError={titleError}
      />

      <Checkbox
        completed={completed}
        onChange={isCheck => setCompleted(isCheck)}
      />

      <UserSelect
        users={users}
        userId={userId}
        onChange={id => handleUserIdChange(id)}
        hasError={userError}
      />

      <button
        type="submit"
        data-cy="submitButton"
        className="button is-primary"
      >
        Add
      </button>
    </form>
  );
};

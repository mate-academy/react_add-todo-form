import { InputField } from '../Fields/InputField';
import { SelectField } from '../Fields/SelectField';
import { Button } from '../Fields/Button';

import { ITodo } from '../../types/Todo';
import { useState } from 'react';
import { IUser } from '../../types/User';

type Props = {
  users: IUser[];
  onAdd: (todo: ITodo) => void;
};

export const Form = ({ users, onAdd }: Props) => {
  const [title, setTitle] = useState('');
  const [userId, setUserId] = useState(0);

  const [submitted, setSubmitted] = useState(false);

  const titleIsInvalid = title.trim() === '';

  const selectedUser = users.find(user => user.id === userId);
  const userIsInvalid = !selectedUser;

  function submitHandler(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (titleIsInvalid || userIsInvalid) {
      return;
    }

    const todo: ITodo = {
      id: 0,
      title,
      completed: false,
      userId,
      user: selectedUser,
    };

    onAdd(todo);

    setTitle('');
    setUserId(0);
    setSubmitted(false);
  }

  return (
    <>
      <h1>Add todo form</h1>
      <form action="/api/todos" method="POST" onSubmit={submitHandler}>
        <InputField
          value={title}
          onChange={setTitle}
          showError={submitted && userIsInvalid}
        />

        <SelectField
          users={users}
          value={String(userId)}
          onChange={value => setUserId(Number(value))}
          showError={submitted && userIsInvalid}
        />
        <Button />
      </form>
    </>
  );
};

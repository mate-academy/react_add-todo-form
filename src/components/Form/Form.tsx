import { InputField } from '../Fields/InputField';
import { SelectField } from '../Fields/SelectField';
import { Button } from '../Fields/Button';

import { ITodo } from '../../types/Todo';
import { useState } from 'react';

type Props = {
  onAdd: (todo: ITodo) => void;
};

export const Form = ({ onAdd }: Props) => {
  const [title, setTitle] = useState('');
  const [userId, setUserId] = useState(0);

  function submitHandler(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const todo: ITodo = {
      id: 0,
      title,
      completed: false,
      userId,
    };

    onAdd(todo);

    setTitle('');
    setUserId(0);
  }

  return (
    <>
      <h1>Add todo form</h1>
      <form action="/api/todos" method="POST" onSubmit={submitHandler}>
        <InputField value={title} onChange={setTitle} />
        <SelectField
          value={String(userId)}
          onChange={value => setUserId(Number(value))}
        />
        <Button />
      </form>
    </>
  );
};

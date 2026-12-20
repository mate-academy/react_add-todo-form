import React from 'react';
import cn from 'classnames';
import { User, UserInfo } from '../UserInfo';

export type Todo = {
  id: number;
  completed: boolean;
  title: string;
  userId: number;
  user?: User;
};

type Props = {
  todo: Todo;
};

export const TodoInfo: React.FC<Props> = ({ todo }) => {
  return (
    <article
      data-id={todo.id}
      className={cn('TodoInfo', { 'TodoInfo--completed': todo.completed })}
    >
      <h2 className="TodoInfo__title">{todo.title}</h2>

      {todo.user && <UserInfo user={todo.user} />}
    </article>
  );
};

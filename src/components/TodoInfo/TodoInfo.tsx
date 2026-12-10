import classNames from 'classnames';
import { UserInfo } from '../UserInfo';
import { FullTodo } from '../../types';

type Props = {
  todo: FullTodo;
};

export const TodoInfo = ({ todo }: Props, key: number) => {
  return (
    <article
      data-id={todo.id}
      className={classNames('TodoInfo', {
        'TodoInfo--completed': todo.completed,
      })}
      key={key}
    >
      <h2 className="TodoInfo__title">{todo.title}</h2>
      <UserInfo user={todo.user} />
    </article>
  );
};

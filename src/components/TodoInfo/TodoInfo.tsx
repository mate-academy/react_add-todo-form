import { UserInfo } from '../UserInfo';
import { ITodo } from '../../types/Todo';
import { IUser } from '../../types/User';

type TodoWithUser = ITodo & {
  user: IUser | null;
};

type Props = {
  todo: TodoWithUser;
};

export const TodoInfo = ({ todo }: Props) => {
  return (
    <article
      data-id={todo.id}
      className={`TodoInfo ${todo.completed ? 'TodoInfo--completed' : ''}`}
    >
      <h2 className="TodoInfo__title">{todo.title}</h2>
      {todo.user && <UserInfo user={todo.user} />}
    </article>
  );
};

import { UserInfo } from '../UserInfo';
import { Todo } from '../../types';

type Props = {
  todo: Todo;
};

export const TodoInfo = ({ todo: { id, user, title, completed } }: Props) => (
  <li
    className={`TodoInfo ${completed ? 'TodoInfo--completed' : ''}`}
    data-id={id}
  >
    <h3 className="TodoInfo__title">{title}</h3>
    {user && <UserInfo user={user} />}
  </li>
);

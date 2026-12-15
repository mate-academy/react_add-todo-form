import { TodoInfo } from '../TodoInfo';
import { ITodo } from '../../types/Todo';
import { IUser } from '../../types/User';

type TodoWithUser = ITodo & {
  user: IUser | null;
};

type Props = {
  todos: TodoWithUser[];
};

export const TodoList = ({ todos }: Props) => {
  return (
    <section className="TodoList">
      {todos.map(todo => (
        <TodoInfo key={todo.id} todo={todo} />
      ))}
    </section>
  );
};

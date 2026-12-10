import { FullTodo } from '../../types';
import { TodoInfo } from '../TodoInfo';

type Props = {
  todos: FullTodo[];
};

export const TodoList = ({ todos }: Props) => {
  return (
    <section className="TodoList">
      {todos.map((todo: FullTodo) => (
        // eslint-disable-next-line react/jsx-key
        <TodoInfo todo={todo} />
      ))}
    </section>
  );
};

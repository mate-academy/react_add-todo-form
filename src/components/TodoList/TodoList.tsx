import { FullTodo } from '../../types';
import { TodoInfo } from '../TodoInfo';

type Props = {
  todos: FullTodo[];
};

export const TodoList = ({ todos }: Props) => {
  return (
    <section className="TodoList">
      {todos.map((todo: FullTodo) => (
        <TodoInfo todo={todo} key={todo.id} />
      ))}
    </section>
  );
};

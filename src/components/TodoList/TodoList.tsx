import { TodoInfo } from '../TodoInfo';
import { ITodo } from '../../types/Todo';

type Props = {
  todos: ITodo[];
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

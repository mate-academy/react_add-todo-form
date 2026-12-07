import { TodoInfo } from '../TodoInfo';
import type { Todo } from '../../types/Todo';

type Props = { todos: Todo[] };

export const TodoList: React.FC<Props> = ({ todos }) => {
  return (
    <section className="TodoList">
      {todos &&
        todos.map(todo => {
          return <TodoInfo key={todo.id} todo={todo} />;
        })}
    </section>
  );
};

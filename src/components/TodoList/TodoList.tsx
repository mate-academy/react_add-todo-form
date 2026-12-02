import { Todo } from '../../type/Todo';

import { TodoInfo } from '../TodoInfo';

type Props = {
  todos: Todo[];
};

export const TodoList: React.FC<Props> = ({ todos }) => {
  return (
    <section className="TodoList">
      {todos.map((e: Todo) => {
        return <TodoInfo key={e.id} todo={e} />;
      })}
    </section>
  );
};

import { TodoInfo } from '../TodoInfo';
import { Todo } from '../../types';

type Props = {
  todos: Todo[];
};

export const TodoList = ({ todos }: Props) => (
  <ul className="TodoList">
    {todos.map(todo => (
      <TodoInfo key={todo.id} todo={todo} />
    ))}
  </ul>
);

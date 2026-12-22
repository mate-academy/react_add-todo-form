import { TodoInfo } from '../TodoInfo';
import { UserType } from '../UserInfo';

interface TodoWithUser {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
  user: UserType;
}

interface Props {
  todos: TodoWithUser[];
}

export const TodoList = ({ todos }: Props) => {
  return (
    <section className="TodoList">
      {todos.map(todo => {
        return <TodoInfo key={todo.id} todo={todo} />;
      })}
    </section>
  );
};

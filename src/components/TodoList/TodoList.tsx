import { TodoInfo } from '../TodoInfo';

type Props = {
  todos: {
    id: number;
    title: string;
    completed: boolean;
    userId: number;
    user: {
      id: number;
      name: string;
      email: string;
    };
  }[];
};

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
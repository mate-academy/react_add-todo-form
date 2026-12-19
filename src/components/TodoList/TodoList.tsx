import { TodoInfo } from "../TodoInfo";


type Props = {
  todos: Todo[];
};

export const TodoList = (props: Props) => {
  return (
    <section className="TodoList">
      {props.todos.map(todo => (
        <TodoInfo todo={todo} key={todo.id} />



      ))}
    </section>
  );
};

import type { Todo } from "@/lib/types";

type TodoItemProps = { todo: Todo };

export function TodoItem({ todo }: TodoItemProps) {
  return (
    <li>
      <span>{todo.title}：{todo.completed ? "完了" : "未完了"}</span>
    </li>
  );
}
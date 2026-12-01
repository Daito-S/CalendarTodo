import type { Todo } from "./types";
import { v4 as uuid } from "uuid"; // v4 を uuid という名前でインポート

export const initTodos: Todo[] = [
  {
    id: uuid(), // UUID v4 を生成してIDにセット
    name: "1.今日のタスクを設定する",
    isDone: false,
    priority: 1,
    deadline: new Date(), // 日付はユーザーが初めて開いた日
    icon: "house",
    memo: "ページの下部にタスクを追加する場所があります",
  },
  {
    id: uuid(),
    name: "2.明日のタスクも追加してみる",
    isDone: false,
    priority: 2,
    deadline: new Date(),
    icon: "book",
    memo: "追加時に期限の日時を設定するとその日のタスクを追加することができます",
  },
  {
    id: uuid(),
    name: "3.３つのチュートリアルタスクを削除する",
    isDone: false,
    priority: 3,
    deadline: null, // このTodoには期限を設定しない
    icon: "dumbbell",
    memo: "完了済みのタスクをまとめて削除するか，個別にタスクの右端から削除することができます",
  },
];
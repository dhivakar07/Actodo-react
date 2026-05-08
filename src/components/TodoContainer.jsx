import AddTodoForm from "./AddTodoForm";
import TodoList from "./TodoList";
import { useState } from "react";
function TodoContainer() {
  const [activityArr, setactivityArr] = useState([
    { id: 1, activity: "Go for Walk" },
    { id: 2, activity: "Go to Gym" },
    { id: 3, activity: "Wake up 6.30" },
  ]);
  return (
    <div>
      <div className="flex gap-5 flex-wrap">
        <AddTodoForm
          activityArr={activityArr}
          setactivityArr={setactivityArr}
        />
        <TodoList activityArr={activityArr} setactivityArr={setactivityArr} />
      </div>
    </div>
  );
}
export default TodoContainer;

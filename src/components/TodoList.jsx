import TodoItem from "./TodoItem";

function TodoList(props) {
  const activityArr = props.activityArr;
  const setactivityArr = props.setactivityArr;
  return (
    <div className="bg-[#BDB4EA] rounded-md p-2 flex-1 ">
      <h1 className="text-2xl font-medium">Today's Activity</h1>
      {activityArr.length === 0 ? <p>You haven't added anything yet</p> : ""}
      {activityArr.map((item, index) => {
        return (
          <TodoItem
            activityArr={activityArr}
            setactivityArr={setactivityArr}
            id={item.id}
            activity={item.activity}
            index={index}
          />
        );
      })}
    </div>
  );
}
export default TodoList;

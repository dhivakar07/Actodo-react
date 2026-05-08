function TodoItem(props) {
  const activityArr = props.activityArr;
  const setactivityArr = props.setactivityArr;

  const handleDelete = (deleteid) => {
    const temp = activityArr.filter((item) => {
      if (item.id === deleteid) {
        return false;
      } else {
        return true;
      }
    });
    setactivityArr(temp);
  };
  return (
    <div className="flex justify-between">
      <p>
        {props.index + 1}.{props.activity}
      </p>
      <button
        className="text-red-500 cursor-pointer"
        onClick={() => {
          handleDelete(props.id);
        }}
      >
        Delete
      </button>
    </div>
  );
}
export default TodoItem;

import { useState } from "react";

function AddTodoForm(props) {
  const activityArr = props.activityArr;
  const setactivityArr = props.setactivityArr;

  const [addActivity, setaddActivity] = useState("");
  const handleChange = (eve) => {
    setaddActivity(eve.target.value);
  };
  const handleAdd = () => {
    setactivityArr([
      ...activityArr,
      { id: activityArr.length + 1, activity: addActivity },
    ]);
    setaddActivity("");
  };
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-2xl font-medium">Manage Activities</h1>
      <div>
        <input
          type="text"
          placeholder="Next Activity?"
          className="border border-black bg-transparent p-1"
          value={addActivity}
          onChange={handleChange}
        />
        <button
          className="bg-black text-white p-1 border border-black"
          onClick={handleAdd}
        >
          Add
        </button>
      </div>
    </div>
  );
}
export default AddTodoForm;

import Card from "../components/Card";
import Header from "../components/Header";
import TodoContainer from "../components/TodoContainer";
import { useLocation } from "react-router-dom";
function Landing() {
  const data = useLocation();
  return (
    <>
      <div className=" bg-black p-16 h-dvh">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
          {/* Header */}
          <Header username={data.state.user} />
          {/* Card */}
          <div className="flex gap-7 justify-between my-5 flex-wrap">
            <Card bgcolor={"#8272DA"} title={"23°"} subtitle={"Chennai"} />
            <Card
              bgcolor={"#FD6663"}
              title={"December 20"}
              subtitle={"14:10:34"}
            />
            <Card
              bgcolor={"#FCA201"}
              title={"Built Using"}
              subtitle={"React"}
            />
          </div>
          {/* TodoContainer */}
          <TodoContainer />
        </div>
      </div>
    </>
  );
}
export default Landing;

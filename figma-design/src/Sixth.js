import Topword from "./Topword";
import Roundcard from "./Roundcard";
const Sixth = () => {
  return (
    <div className="sixth-container">
      <Topword
        firstword={"Shop From"}
        secondword={"Top Categories"}
        thirdword={"View All"}
        lineWidth={"205px"}
      ></Topword>
      <div className="pictures">
        <Roundcard image={"image 5.png"} text={"mobile"}></Roundcard>
        <Roundcard image={"image 5.png"} text={"mobile"}></Roundcard>
        <Roundcard image={"image 5.png"} text={"mobile"}></Roundcard>
        <Roundcard image={"image 5.png"} text={"mobile"}></Roundcard>
        <Roundcard image={"image 5.png"} text={"mobile"}></Roundcard>
        <Roundcard image={"image 5.png"} text={"mobile"}></Roundcard>
        <Roundcard image={"image 5.png"} text={"mobile"}></Roundcard>
      </div>
    </div>
  );
};

export default Sixth;

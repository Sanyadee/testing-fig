import Topword from "./Topword";
import Seventhpic from "./Seventhpic";
const Seventh = () => {
  return (
    <div className="seventh-container">
      <Topword
        firstword={"Top"}
        secondword={"Electronics Brands"}
        thirdword={"View All"}
        lineWidth={"180px"}
      ></Topword>
      <div className="sevent-picture">
        <Seventhpic image={"Group 50.png"}></Seventhpic>
        <Seventhpic image={"Group 51.png"}></Seventhpic>
        <Seventhpic image={"Group 52.png"}></Seventhpic>
      </div>
      <div className="little-scroll">
        <img src="Group 53.png " alt="" />
      </div>
    </div>
  );
};

export default Seventh;

import Topword from "./Topword";
import EightCard from "./EightCard";
const Eight = () => {
  return (
    <div className="eight-container" style={{ textTransform: "capitalize" }}>
      <Topword
        firstword={"Daily"}
        secondword={"Essentials"}
        thirdword={"View All"}
        lineWidth={"130px"}
      ></Topword>
      <div className="eigth">
        <EightCard
          image={"mango.png"}
          little={"jsjsjsjj"}
          large={"up to 50% off"}
        ></EightCard>
        <EightCard
          image={"cherry.png"}
          little={"jsjsjsjj"}
          large={"up to 50% off"}
        ></EightCard>
        <EightCard
          image={"strawberry.png"}
          little={"jsjsjsjj"}
          large={"up to 50% off"}
        ></EightCard>
        <EightCard
          image={"mango.png"}
          little={"jsjsjsjj"}
          large={"up to 50% off"}
        ></EightCard>
        <EightCard
          image={"mango.png"}
          little={"jsjsjsjj"}
          large={"up to 50% off"}
        ></EightCard>
        <EightCard
          image={"grocery.png"}
          little={"jsjsjsjj"}
          large={"up to 50% off"}
        ></EightCard>
      </div>
    </div>
  );
};

export default Eight;

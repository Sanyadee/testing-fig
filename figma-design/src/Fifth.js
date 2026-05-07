import Cards from "./Cards";
import Topword from "./Topword";
const Fifth = () => {
  return (
    <div className="fifth-container">
      <Topword
        firstword={"Grab the best deal on"}
        secondword={"Smartphones"}
        thirdword={"View All"}
        lineWidth={"275px"}
      ></Topword>
      <div className="card-container" style={{ textTransform: "capitalize" }}>
        <Cards
          image={"image 3.png"}
          title={"galaxy s22 ultra"}
          price={"$32999"}
          oldPrice={"$74999"}
          save={"74999"}
          discount={56}
        ></Cards>
        <Cards
          image={"image 3.png"}
          title={"galaxy s22 ultra"}
          price={"$32999"}
          oldPrice={"$74999"}
          save={"74999"}
          discount={56}
        ></Cards>
        <Cards
          image={"image 3.png"}
          title={"galaxy s22 ultra"}
          price={"$32999"}
          oldPrice={"$74999"}
          save={"74999"}
          discount={56}
        ></Cards>
        <Cards
          image={"image 3.png"}
          title={"galaxy s22 ultra"}
          price={"$32999"}
          oldPrice={"$74999"}
          save={"74999"}
          discount={56}
        ></Cards>
        <Cards
          image={"image 3.png"}
          title={"galaxy s22 ultra"}
          price={"$32999"}
          oldPrice={"$74999"}
          save={"74999"}
          discount={56}
        ></Cards>
      </div>
    </div>
  );
};

export default Fifth;

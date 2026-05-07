const EightCard = ({ image, little, large }) => {
  return (
    <div className="eightcard">
      <div className="eightcarddiv">
        <div className="pic-bg">
          <img className="eight-move" src={image} alt="" />
        </div>
        <p className="little">{little}</p>
        <b>
          <p className="large">{large}</p>
        </b>
      </div>
    </div>
  );
};

export default EightCard;

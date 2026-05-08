const Roundcard = ({ image, text }) => {
  return (
    <div>
      <div className="roundcard-div">
        <div className="roundcard">
          <img className="round-image" src={image} alt="" />
        </div>
        <p className="round-text">{text}</p>
      </div>
    </div>
  );
};

export default Roundcard;

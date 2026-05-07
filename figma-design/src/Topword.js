const Topword = ({ firstword, secondword, thirdword, lineWidth }) => {
  return (
    <div>
      <div className="fifth-wordings">
        <p className="grab">
          {firstword} <span className="smartphone">{secondword}</span>
        </p>
        <p className="view">
          {thirdword} <span className="greater"> {`>`}</span>
        </p>
      </div>
      <div className="line" style={{ width: lineWidth }}></div>
      <br />
      <br />
    </div>
  );
};

export default Topword;

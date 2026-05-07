const Last = () => {
  return (
    <div
      className="last-div1"
      style={{ color: "white", textTransform: "capitalize" }}
    >
      <div className="last-div">
        <div className="left-side">
          <h1>MegaMart</h1>
          <p className="contact">Contact Us</p>
          <div className="socials">
            <img src="Group 60.png" alt="" />
            <img src="Group 61.png" alt="" />
          </div>

          <h1 className="down">Download App</h1>
          <div className="bottom">
            <img src="Group 200.png" alt="" />
          </div>
        </div>
        <div className="middle">
          <h1>most popular categories</h1>
          <hr />
          <ul>
            <li>staples</li>
            <li>beverages</li>
            <li>personal care</li>
            <li>home cave</li>
            <li>baby care</li>
            <li>vegetable & fruits</li>
            <li>snacks & foods</li>
            <li>dairy & bakery</li>
          </ul>
        </div>
        <div className="last">
          <h1>customer services</h1>
          <hr />
          <ul>
            <li>about us</li>
            <li>terms & condition</li>
            <li>FAQ</li>
            <li>privacy policy</li>
            <li>e-waste policy</li>
            <li>cancellation & return policy</li>
          </ul>
        </div>
      </div>
      <div className="kpata">
        <hr />
        <p className="copyright">
          <span>&copy;</span> 2022 all rights reserved. reliance retail ltd.
        </p>
      </div>
    </div>
  );
};

export default Last;

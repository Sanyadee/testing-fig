const Second = () => {
  return (
    <div>
      <div className="second-container">
        <div className="mega-mart-div">
          <div className="side-bar">
            <span class="flowbite--bars-from-left-outline"></span>
          </div>
          <h1 style={{ color: "#008ecc" }}>MegaMart</h1>
        </div>
        <div className="search-div">
          <span class="material-symbols--search"></span>
          <input
            type="search"
            name="search"
            id="search"
            placeholder="search essentials, groceries and more..."
          />
          <span class="uiw--menu"></span>
        </div>
        <div className="sigunup-div">
          <span class="solar--user-linear"></span>
          <span className="signup">
            <a href="https//www.bbc.com">signin/</a>
            <a href="https//www.bbc.com">signup</a>
          </span>
        </div>
        <div className="cart-div">
          <span class="mdi-light--cart"></span>
          <span>cart</span>
        </div>
      </div>
    </div>
  );
};

export default Second;

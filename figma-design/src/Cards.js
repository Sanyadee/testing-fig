const Cards = ({ image, title, price, oldPrice, save, discount }) => {
  return (
    <div className="card">
      <div className="discount">{discount}% OFF</div>

      <img src={image} alt={title} className="product-img" />

      <p className="title">{title}</p>

      <div className="price-row">
        <span className="price">₦{price}</span>
        <span className="old-price">₦{oldPrice}</span>
      </div>

      <p className="save">Save - ₦{save}</p>
    </div>
  );
};

export default Cards;

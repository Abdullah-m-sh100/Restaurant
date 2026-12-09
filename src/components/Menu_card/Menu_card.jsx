import "./Menu_card.css";

const MenuCard = ({ prop, index = 0 }) => {
  return (
    <figure className="MenuCard" style={{ "--i": index }}>
      <div className="thumb">
        <img
          src={prop.image}
          alt={`${prop.category} dish`}
          width="480"
          height="384"
          loading="lazy"
          decoding="async"
        />
        <span className="category">{prop.category}</span>
      </div>
      <figcaption>{prop.price}</figcaption>
    </figure>
  );
};

export default MenuCard;

import './Menu_card.css'

const MenuCard = ({ prop }) => {
  return (
    <div className="MenuCard">
      <img src={prop.image} alt="" />
      <p>{prop.price}</p>
    </div>
  );
};

export default MenuCard;

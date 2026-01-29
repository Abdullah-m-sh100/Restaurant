import "./Menu.css";
import { Menu_info } from "../../assets/info";
import MenuCard from "../Menu_card/Menu_card";

const Menu = () => {
  return (
    <div className="Menu">
      <div className="container">
        <ul className="menu-btn" >
          <li>All</li>
          <li>Breakfast</li>
          <li>Special</li>
          <li>Desert</li>
          <li>Dinner</li>
        </ul>
        <div className="card-container">
          {Menu_info.map((menu_card, index) => (
            <MenuCard key={index} prop={menu_card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;

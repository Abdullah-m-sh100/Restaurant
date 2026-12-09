import { useState } from "react";
import "./Menu.css";
import { Menu_info } from "../../assets/info";
import MenuCard from "../Menu_card/Menu_card";

const CATEGORIES = ["All", "Breakfast", "Special", "Dessert", "Dinner"];

const Menu = () => {
  const [category, setCategory] = useState("All");
  const items =
    category === "All"
      ? Menu_info
      : Menu_info.filter((m) => m.category === category);

  return (
    <section className="Menu" id="menu">
      <div className="container">
        <div className="text-section" data-reveal>
          <h2 className="title-section">Our Menu</h2>
        </div>
        <ul className="menu-btn" aria-label="Filter dishes by category" data-reveal>
          {CATEGORIES.map((c) => (
            <li key={c}>
              <button
                type="button"
                className={c === category ? "active" : ""}
                aria-pressed={c === category}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
        {/* key remounts the grid on filter change so the entrance animation replays */}
        <div className="card-container" key={category}>
          {items.map((menu_card, i) => (
            <MenuCard key={menu_card.id} prop={menu_card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;

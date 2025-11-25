import { Link } from "react-router-dom";
import { Logo } from "../../../public/icons/logo.icon";
import { Search } from "../../../public/icons/search.icon";
import { People } from "../../../public/icons/people.icon";
import { Like } from "../../../public/icons/like.icon";
import { Cart } from "../../../public/icons/cart.icon";
import styles from "./header.module.css";

export const Header = () => {
  return (
    <div className={styles["header_wrapper"]}>
      <div className="header_logo">
        <Logo />
      </div>

      <ul className={styles["header_links"]}>
        <Link className={styles["header_link"]} to={"/catalog"}>
          Каталог
        </Link>
        <Link className={styles["header_link"]} to={"/collections"}>
          Коллекции
        </Link>
        <Link className={styles["header_link"]} to={"/about-us"}>
          О нас
        </Link>
        <Link className={styles["header_link"]} to={"/contacts"}>
          Контакты
        </Link>
      </ul>
      <div className={styles["header_collections"]}>
        <Search />
        <People />
        <Like />
        <Cart />
      </div>
    </div>
  );
};

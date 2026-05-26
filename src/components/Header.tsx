import { useNavigate } from "react-router-dom";

interface headerProps {
  onClickCart: () => void;
}

function Header({ onClickCart }: headerProps) {
  // useNavigate() возвращает функцию для программной навигации
  const navigate = useNavigate();

  return (
    <header>
      <div className="headerLeft">
        {/* При клике на логотип переходим на главную страницу */}
        <img
          src="/img/icc.png"
          width={40}
          height={40}
          onClick={() => navigate("/")} // navigate("/") - переход на главную
          style={{ cursor: "pointer" }} // Меняем курсор на указатель
        />
        <div>
          <h3>Name project</h3>
          <p>Магазин кожанных изделий</p>
        </div>
      </div>
      <ul className="headerRight">
        <li>
          <img src="/img/Union.svg" width={20} height={20} />
          <span>1000 рублей</span>
        </li>
        {/* НОВОЕ: кнопка перехода на страницу "О нас" */}
        <li onClick={() => navigate("/about")}>
          <img src="/img/info.svg" width={20} height={20} />
          <span>О нас</span>
        </li>
        <li onClick={onClickCart}>
          <img src="/img/heart.svg" width={20} height={20} />
          <span>Корзина</span>
        </li>
      </ul>
    </header>
  );
}

export default Header;

import Card from "./Card";
import Draver from "./Drawer";
import Header from "./Header";
import { useState, useEffect } from "react";

// Интерфейс (тип) описывающий структуру товара. То есть каждый товар должем иметь именно такой вид
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

function HomePage() {
  const [cartOpened, setCartOpened] = useState(false);
  const [items, setItems] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<Product[]>([]);

  // Состояние хранит ОТФИЛЬТРОВАННЫЕ товары (то, что видит пользователь)
  // Это результат применения фильтрации и поиска
  const [filteredItems, setFilteredItems] = useState<Product[]>([]);

  // Состояние хранит выбранную категорию для фильтрации
  // null означает "показать все товары" (никакая категория не выбрана)
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Состояние хранит текст поискового запроса, который ввел пользователь
  // Пустая строка "" означает, что поиск не активен
  const [searchQuery, setSearchQuery] = useState("");
  const openCart = () => setCartOpened(true);
  const closeCart = () => setCartOpened(false);

  const products: Product[] = [
    {
      id: 1,
      title: "Супер мега сумка",
      price: 12999,
      image: "/img/img1.png",
      category: "Сумки",
    },
    {
      id: 2,
      title: "Кожаный рюкзак",
      price: 8999,
      image: "/img/img2.png",
      category: "Рюкзаки",
    },
    {
      id: 3,
      title: "Клатч вечерний",
      price: 5499,
      image: "/img/img3.png",
      category: "Клатчи",
    },
    {
      id: 4,
      title: "Дорожная сумка",
      price: 15999,
      image: "/img/img4.png",
      category: "Сумки",
    },
    {
      id: 5,
      title: "Крутая сумка",
      price: 120000,
      image: "/img/img5.png",
      category: "Сумки",
    },
  ];

  // ========== СОЗДАНИЕ СПИСКА КАТЕГОРИЙ ==========
  // products.map(p => p.category) - берем массив товаров и получаем массив их категорий
  // Результат: ["sumka", "sumka2", "sumka3", "sumka4", "sumka5"]
  // new Set() - создаем коллекцию уникальных значений (убираем дубликаты)
  // ... - оператор spread разворачивает Set обратно в массив
  // Добавляем "Все товары" в начало массива для удобства пользователя
  const categories: string[] = [
    "Все товары", // Опция "показать всё"
    ...new Set(products.map((p) => p.category)), // Уникальные категории из товаров
  ];

  // ========== useEffect #1: ЗАГРУЗКА ДАННЫХ ==========
  // Пустой массив зависимостей [] означает, что эффект выполнится ТОЛЬКО один раз
  // при первом рендере компонента (при монтировании)
  useEffect(() => {
    setItems(products); // Загружаем все товары в состояние items
    setFilteredItems(products); // Изначально показываем все товары (фильтр не активен)
  }, []); // Пустые скобки = выполнить один раз при загрузке страницы

  // ========== useEffect #2: ФИЛЬТРАЦИЯ ТОВАРОВ ==========
  // Этот эффект срабатывает каждый раз, когда меняется:
  // - activeCategory (выбрана новая категория)
  // - searchQuery (пользователь что-то ввел в поиск)
  // - items (обновился список товаров)
  useEffect(() => {
    // Шаг 1: Создаем копию массива всех товаров
    // Оператор ... (spread) создает новый массив, чтобы не изменять оригинал
    let filtered = [...items];

    // Шаг 2: ФИЛЬТРАЦИЯ ПО КАТЕГОРИИ
    // Проверяем: выбрана ли какая-то категория И эта категория не "Все товары"
    if (activeCategory && activeCategory !== "Все товары") {
      // Метод filter() создает новый массив, оставляя только те элементы,
      // для которых функция вернула true
      // Здесь оставляем только товары, у которых category совпадает с выбранной
      filtered = filtered.filter((item) => item.category === activeCategory);
    }

    // Шаг 3: ФИЛЬТРАЦИЯ ПО ПОИСКОВОМУ ЗАПРОСУ
    // trim() удаляет пробелы в начале и конце строки
    // Если строка не пустая после удаления пробелов
    if (searchQuery.trim() !== "") {
      // Фильтруем товары по названию
      filtered = filtered.filter((item) =>
        // toLowerCase() - приводим название товара к нижнему регистру
        // includes() - проверяем, содержит ли строка искомый текст
        // searchQuery.toLowerCase() - запрос тоже приводим к нижнему регистру
        // Это делает поиск регистронезависимым (не важно, заглавные или строчные буквы)
        item.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Шаг 4: ОБНОВЛЯЕМ СОСТОЯНИЕ
    // Сохраняем отфильтрованный массив в состояние filteredItems
    // React автоматически перерендерит компонент с новыми данными
    setFilteredItems(filtered);
  }, [activeCategory, searchQuery, items]); // Зависимости - при изменении этих переменных эффект перезапускается

  // ========== ФУНКЦИИ ДЛЯ РАБОТЫ С КОРЗИНОЙ ==========

  // Проверяет, находится ли товар с указанным id в корзине
  // some() - метод массива, возвращает true, если хотя бы один элемент удовлетворяет условию
  const isItemInCart = (id: number) => {
    return cartItems.some((item) => item.id === id);
  };

  // Добавляет товар в корзину
  const onAddToCart = (obj: Product) => {
    // Сначала проверяем, нет ли уже такого товара в корзине
    if (isItemInCart(obj.id)) {
      alert("Товар уже в корзине!"); // Предупреждаем пользователя
      return; // Выходим из функции, не добавляя товар повторно
    }
    // Добавляем новый товар к существующему массиву корзины
    // ...cartItems - разворачиваем старые товары, obj - добавляем новый
    setCartItems([...cartItems, obj]);
  };

  // Удаляет товар из корзины по id
  const onRemoveFromCart = (id: number) => {
    // filter() оставляет только товары, у которых id НЕ равен указанному
    // То есть удаляет товар с переданным id
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // ========== ОБРАБОТЧИКИ ИНТЕРФЕЙСА ==========

  // Обрабатывает изменение выбранной категории
  const handleCategoryChange = (category: string) => {
    // Если выбрана опция "Все товары"
    if (category === "Все товары") {
      setActiveCategory(null); // null означает "показать всё" (никакая категория не активна)
    } else {
      setActiveCategory(category); // Иначе устанавливаем выбранную категорию
    }
    // ВНИМАНИЕ: после вызова setActiveCategory автоматически сработает useEffect #2
    // и товары перефильтруются по новой категории
  };

  // Обрабатывает ввод текста в поле поиска
  // Event - объект события браузера
  // React.ChangeEvent<HTMLInputElement> - тип события для поля ввода
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // event.target - элемент, на котором произошло событие (поле ввода)
    // .value - текущее значение поля ввода (то, что ввел пользователь)
    setSearchQuery(event.target.value);
    // ВНИМАНИЕ: после вызова setSearchQuery автоматически сработает useEffect #2
    // и товары перефильтруются по новому поисковому запросу
  };

  return (
    <>
      <div className="wrapper">
        <Draver
          items={cartItems}
          isOpen={cartOpened}
          onClose={closeCart}
          onRemove={onRemoveFromCart}
        />
        <Header onClickCart={openCart} />
        <div className="content">
          <div className="main-search">
            <h1 className="contentIn">Контент</h1>
            <div className="search-block">
              <img src="/img/search.svg" alt="Search" />
              <input
                placeholder="Поиск...."
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="categories">
            {/* Перебираем массив категорий и создаем кнопку для каждой */}
            {categories.map((category, index) => (
              <button
                key={index} // Уникальный ключ для React (индекс, но лучше использовать id)
                className={`category-btn ${
                  // Кнопка активна если:
                  activeCategory === category || // 1. Выбранная категория совпадает с этой кнопкой ИЛИ
                  (category === "Все товары" && activeCategory === null) // 2. Это кнопка "Все товары" и активная категория = null
                    ? "active" // Если условие true - добавляем класс active
                    : "" // Если false - не добавляем
                }`}
                onClick={() => handleCategoryChange(category)} // При клике меняем категорию
              >
                {category} // Отображаем название категории на кнопке
              </button>
            ))}
          </div>
          {/* Условный рендеринг: если filteredItems.length === 0, показываем блок */}
          {filteredItems.length === 0 && (
            <div className="no-results">
              <p>Товары не найдены </p>
              <p>Попробуйте изменить параметры поиска</p>
            </div>
          )}
          <div className="allCard">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                image={item.image}
                onPlus={onAddToCart}
                onRemove={onRemoveFromCart}
                isAdded={isItemInCart(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;

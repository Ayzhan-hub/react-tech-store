export default function Categories({ activeCatogory, setActiveCategory, categories }) {
  return (
    <ul className="categories">
      {categories.map(item => (
        <li
          className={
            activeCatogory === item.en ? "categories-btn categories-btn__active" : "categories-btn"
          }
          onClick={() => setActiveCategory(item.en)}
          key={item.en}
        >
          {item.ru}
        </li>
      ))}
    </ul>
  );
}

import "../style/cardStyle.css";

interface propsCard {
  id: number;     
  title: string;
  price: number;
  image: string;
  onPlus: (obj: any) => void;
  onRemove: (id: number) => void;
  isAdded: boolean; 
}

function Card({ id, title, price, image, onPlus, onRemove, isAdded }: propsCard) {

  const onClickPlus = () => {
    if (isAdded) {
      onRemove(id);
    } else {
      onPlus({ id, title, price, image });
    }
  };

  return (
    <>
      <div className="card">
        <div className="favorite">
          <img src="/img/heart-unliked.svg" alt="Unliked" />
        </div>
        <img src={image} alt="Plus" width={133} height={112} />
        <h5>{title}</h5>
        <div className="cardBottom">
          <div className="cardBottomIn">
            <span>Цена:</span>
            <b>{price.toLocaleString()} руб.</b>
          </div>
          <div className="card-buttons">
            <button className="button">
              <img
                onClick={onClickPlus}
                src={isAdded ? "/img/btn-checked.svg" : "/img/btn-plus.svg"}
                alt={isAdded ? "Added" : "Add to cart"}
                width={30}
                height={30}
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
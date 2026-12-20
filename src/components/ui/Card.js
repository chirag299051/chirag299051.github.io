const Card = ({ img, title, description, link }) => {
  return (
    <a href={link} className="Card" target="_blank" rel="noopener noreferrer">
      <div className="Card-image">
        <img src={img} alt={title} />
      </div>
      <div className="Card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </a>
  );
};
export default Card;

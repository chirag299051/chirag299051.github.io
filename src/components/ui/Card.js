const Card = ({ img, title, description, link }) => {
  const formattedTech = Array.isArray(description)
    ? description
        .map(
          (tech) => tech.charAt(0).toUpperCase() + tech.slice(1).toLowerCase(),
        )
        .join(" / ")
    : description;

  return (
    <a href={link} className="Card" target="_blank" rel="noopener noreferrer">
      <div className="Card-image">
        <img src={img} alt={title} />
      </div>
      <div className="Card-content">
        <h3>{title}</h3>
        <p className="Card-description">{formattedTech}</p>
      </div>
    </a>
  );
};
export default Card;

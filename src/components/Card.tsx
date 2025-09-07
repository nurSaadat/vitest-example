const Card = ({ title, content }: { title: string; content: string }) => {
  return (
    <div style={{ backgroundColor: "orange" }}>
      <h1>{title}</h1>
      <p>{content}</p>
    </div>
  );
};

export default Card;

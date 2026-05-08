function Card(props) {
  return (
    <>
      <div
        style={{ backgroundColor: props.bgcolor }}
        className="py-10 px-5 rounded-md text-center flex-1"
      >
        <h1 className="font-medium text-2xl">{props.title}</h1>
        <p>{props.subtitle}</p>
      </div>
    </>
  );
}
export default Card;

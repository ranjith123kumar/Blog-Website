

const Card = ({title,icon,prize,persantage}) => {
  return (
    <div className="font-medium mx-3 w-full h-50 p-8 rounded bg-green-200 ">
      <div className="flex justify-between">
        <h4>{title}</h4>
        <h1 className="mt-2">{icon}</h1>
      </div>
      <h1 className="font-bold text-2xl my-3">{prize}</h1>
      <p className="my-9">{persantage}</p>
    </div>
  );
};
export default Card;

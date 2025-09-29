import { Header } from "../components/Header";
import { CardPizza } from "../components/CardPizza";
import { pizzas } from "../data/pizzas";

export const Home = () => {
  return (
    <div>
      <Header />
      <div className="d-flex justify-content-center flex-wrap mt-4">
        {pizzas.map((pizza) => (
          <CardPizza key={pizza.id} pizza={pizza} />
        ))}
      </div>
    </div>
  );
};

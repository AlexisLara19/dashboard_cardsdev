import { useMemo } from "react";
import Card from "./info_cards/indicator_card.jsx";
import { useCardPool } from "./info_cards/card_pool.js";
import { useProductionSocket } from "../hooks/useProductionSocket";

const BASE_CARD = {
  title: "Ensamble de Core",
  items_hour: [
    {
      id: 1,
      Hora: "12:00-13:00",
      total: 3,
      mode: "Produccion",
    },
    {
      id: 2,
      Hora: "12:00-13:00",
      total: 10,
      mode: "Produccion",
    },
    {
      id: 3,
      Hora: "12:00-13:00",
      total: 15,
      mode: "Produccion",
    },
    {
      id: 4,
      Hora: "12:00-13:00",
      total: 20,
      mode: "Produccion",
    },
    {
      id: 5,
      Hora: "12:00-13:00",
      total: 20,
      mode: "Produccion",
    },
    {
      id: 6,
      Hora: "12:00-13:00",
      total: 15,
      mode: "Produccion",
    },
    {
      id: 7,
      Hora: "12:00-13:00",
      total: 16,
      mode: "Produccion",
    },
    {
      id: 8,
      Hora: "12:00-13:00",
      total: 10,
      mode: "Produccion",
    },
    {
      id: 9,
      Hora: "12:00-13:00",
      total: 2,
      mode: "Produccion",
    },
  ],
  items_day: [
    {
      id: 0,
      Hora: "",
      total: 0,
      acc: 0,
    },
    {
      id: 1,
      Hora: "Lunes",
      total: 60,
      acc: 60,
    },
    {
      id: 2,
      Hora: "Martes",
      total: 100,
      acc: 160,
    },
    {
      id: 3,
      Hora: "Miercoles",
      total: 90,
      acc: 250,
    },
    {
      id: 4,
      Hora: "Jueves",
      total: 20,
      acc: 270,
    },
    {
      id: 5,
      Hora: "Viernes",
      total: 10,
      acc: 280,
    },
    {
      id: 6,
      Hora: "Sabado",
      total: 50,
      acc: 330,
    },
    {
      id: 7,
      Hora: "Domingo",
      total: 2,
      acc: 332,
    },
  ],
  target: 100,
  target_week: 400,
  produced: 20,
};

const CARD_MODELS = ["P", "Q", "R", "P", "Q", "R"];

const Home = () => {
  const { connected } = useProductionSocket();

  const cardsData = useMemo(
    () =>
      CARD_MODELS.map((model, index) => ({
        id: `${model}-${index}`,
        title: BASE_CARD.title,
        model,
        items: BASE_CARD.items_hour,
        items_p: BASE_CARD.items_day,
        target: BASE_CARD.target,
        produced: BASE_CARD.produced,
        target_week: BASE_CARD.target_week,
      })),
    []
  );

  const cards = useCardPool(cardsData);

  return (
    <div>
      <p>Estado:{connected ? " Conectado" : " Desconectado"}</p>

      <div className="flex flex-wrap p-3 gap-0 items-center align-middle justify-center min-h-screen overflow-y-auto">
        {cards.map((card) => (
          <Card key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
};

export default Home;

import Card from "./info_cards/indicator_card.jsx"
import { useProductionSocket } from "../hooks/useProductionSocket";
import console from "console";

const Home = () => {

  const {
        data,
        connected
    } = useProductionSocket();

  const card_1 = 
    {
      title: "Ensamble de Core",
      model: "P",
      items_hour: [
        {
            id: 1,
            Hora: "12:00-13:00",
            total: 3,
            mode: "Produccion"
        },
        {
            id: 2,
            Hora: "12:00-13:00",
            total: 10,
            mode: "Produccion"
        },
        {
            id: 3,
            Hora: "12:00-13:00",
            total: 15,
            mode: "Produccion"
        },
        {
            id: 4,
            Hora: "12:00-13:00",
            total: 20,
            mode: "Produccion"
        },
        {
            id: 5,
            Hora: "12:00-13:00",
            total: 20,
            mode: "Produccion"
        },
        {
            id: 6,
            Hora: "12:00-13:00",
            total: 15,
            mode: "Produccion"
        },
        {
            id: 7,
            Hora: "12:00-13:00",
            total: 16,
            mode: "Produccion"
        },
        {
            id: 8,
            Hora: "12:00-13:00",
            total: 10,
            mode: "Produccion"
        },
        {
            id: 9,
            Hora: "12:00-13:00",
            total: 2,
            mode: "Produccion"
        }

                ],
      items_day: [
        {
            id: 0,
            Hora: "",
            total: 0,
            acc: 0
        },
        {
            id: 1,
            Hora: "Lunes",
            total: 60,
            acc: 60
        },
        {
            id: 2,
            Hora: "Martes",
            total: 100,
            acc: 160
        },
        {
            id: 3,
            Hora: "Miercoles",
            total: 90,
            acc: 250
        },
        {
            id: 4,
            Hora: "Jueves",
            total: 20,
            acc: 270
        },
        {
            id: 5,
            Hora: "Viernes",
            total: 10,
            acc: 280
        },
        {
            id: 6,
            Hora: "Sabado",
            total: 50,
            acc: 330
        },
        {
            id: 7,
            Hora: "Domingo",
            total: 2,
            acc: 332
        },
        
                ],
      target: 100,
      target_week: 400,
      produced: 20
    
    }

  const card_2 = 
    {
      title: "Ensamble de Core",
      model: "R",
      items: [
        {
            id: 1,
            time: "12:00 - 13:00",
            pieces: 0,
            mode: "Produccion"
        },
        {
            id: 2,
            time: "12:00 - 13:00",
            pieces: 1,
            mode: "Produccion"
        },
        {
            id: 3,
            time: "12:00 - 13:00",
            pieces: 2,
            mode: "Produccion"
        }
                ],
      target: 80,
      produced: 60
    }

  const card_3 = 
    {
      title: "Ensamble de Core",
      model: "Q",
      items: [
        {
            id: 1,
            time: "12:00 - 13:00",
            pieces: 0,
            mode: "Produccion"
        },
        {
            id: 2,
            time: "13:00 - 14:00",
            pieces: 1,
            mode: "Produccion"
        },
        {
            id: 3,
            time: "14:00 - 15:00",
            pieces: 2,
            mode: "Produccion"
        },
        {
            id: 4,
            time: "15:00 - 16:00",
            pieces: 2,
            mode: "Produccion"
        },
        {
            id: 5,
            time: "16:00 - 17:00",
            pieces: 2,
            mode: "Produccion"
        }
                ],
      target: 80,
      produced: 60
    }

   
  

  return (
    <>
    <div >
      <p>
        Estado:
                {connected
                    ? " Conectado"
                    : " Desconectado"}
      </p>

        <div className=" flex flex-wrap p-3 gap-0 items-center align-middle  justify-center min-h-screen overflow-y-auto">
          
          <Card title={card_1.title} model={card_1.model} items={card_1.items_hour} items_p={card_1.items_day} target={card_1.target} produced={card_1.produced} target_week={card_1.target_week}></Card>
          <Card title={card_1.title} model={"Q"} items={card_1.items_hour} items_p={card_1.items_day} target={card_1.target} produced={card_1.produced} target_week={card_1.target_week}></Card>
          <Card title={card_1.title} model={"R"} items={card_1.items_hour} items_p={card_1.items_day} target={card_1.target} produced={card_1.produced} target_week={card_1.target_week}></Card>
          {/* <Card title={card_2.title} model={card_2.model} items={card_2.items} target={card_2.target} produced={card_2.produced}></Card>
          <Card title={card_3.title} model={card_3.model} items={card_3.items} target={card_3.target} produced={card_3.produced}></Card> */}
        </div>
    </div>
    </>
  )
}

export default Home
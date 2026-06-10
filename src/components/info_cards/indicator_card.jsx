
import TableItems from "./table_items"
import FrontCard from "./front_card"
import BackCard from "./back_card"
import { useState} from "react"

const Card = ({title, model, items,items_p, target, produced, target_week}) => {
    const [flipped, setFlipped] = useState(false)

    
    return (
    <div className=" flex h-full [perspective:1000px] ">
            {/* <!-- fondo blanco/ fondo negro en modo dark -- py-4 px-2 w-90 h-60--> */}
            {/* <!-- redondeo de 8px, padding en x, padding en y -->
            <!-- ring->marco, sombra, ring gray->efecto tarjeta --> */}
            
        <div className={'flex flex-col grow min-w-80 max-w-xl min-h-80 overflow-y-auto m-2 p-2 dark:bg-gray-800 rounded-lg ring shadow-xl ring-gray-900/5 transition-all [transform-style:preserve-3d] duration-500 ' + (flipped ? '[transform:rotateY(180deg)]':'')}

            onClick={() => setFlipped(!flipped)}>

            {!flipped && (
                <>
                
                    <FrontCard title={title} model={model} items={items} target={target} produced={produced} />
                
                </>
            )}

            {flipped && (
                <>
                
                    <BackCard  title={title} model={model} items={items_p} target={target_week} />
            
                </>
            )}
            
        


        </div>

    </div>
        // </div>
  )
}

export default Card
import TableItems from "./table_items"

const FrontCard = ({title, model, items, target, produced}) => {
    return (
        <>
        {/* Titulo */}

        <div className="
        min-w-80 max-w-xl h-full flex flex-col 
        p-2 m-3 overflow-y-auto">
        
            <div className="mx-3 mb-4 gap-4 flex items-center ">
                {/* <!-- Cuadrado Indicador Modelo --> */}
                <span className="inline-flex items-center justify-center
                            ring-1 ring-[var(--card-blue)] 
                            h-12 w-12 text-2xl font-normal text-[var(--card-blue)] p-3
                            rounded-md bg-[var(--card-blue-lt)] p-2 shadow-lg"> 
                    {model}
                
                </span>
                <span className="text-base font-semibold text-gray-900"> 
                    {title} 
                </span>
            </div>

            {/* Tabla de info de piezas */}
                
            <div className="
                    overflow-x-auto
                    min-h-[200px] mx-2 my-2 
                    shadow-base-300/20 shadow-sm 
                    rounded-lg border border-gray-200 bg-white ">

                <table className="table-auto text-body w-full text-left text-sm rtl:text-right border-none
                                p-1 ">
                    
                    <thead className=" bg-neutral-100
                                rounded text-sm p-0 m-0 border-none">
                    <tr>
                        <th scope="col" className="px-2 py-3 font-medium">Hora</th>
                        <th scope="col" className="px-2 py-3 font-medium">Piezas</th>
                        <th scope="col" className="px-2 py-3 font-medium">Modo</th>
                    </tr>
                    </thead>

                    <tbody >
                        <TableItems items={items}></TableItems> 
                    </tbody>
                </table>
            </div>

            
            {/* Header resume section */}
            <div className=" bg-[var(--main-blue)] text-white justify-center flex items-center
                            rounded-lg mx-2 mt-4 py-1 ">
                <span>
                    RATE HORA
                </span>
            </div>

            <div className="flex flex-wrap justify-around items-center">
                {/* Seccion Objetivo */}
                <div className="mx-2 my-2 grid grid-cols-1 justify-center items-center">
                    <span className=" text-base font-semibold text-[var(--card-orange)]"> 
                        Objetivo
                    </span>
                    <span className="inline-flex items-center justify-center
                                ring-1 ring-[var(--card-orange)] 
                                mx-2 h-12 w-12 text-2xl font-normal text-[var(--card-orange)] p-3
                                rounded-md bg-[var(--card-orange-lt)] p-2 shadow-lg"> 
                        {target}

                    </span>
                </div>

                {/* Seccion Producido */}
                <div className="mx-2 my-2 grid grid-cols-1 justify-center items-center">
                    <span className=" text-base font-semibold text-[var(--card-red)]"> 
                        Producido
                    </span>
                    <span className="inline-flex items-center justify-center
                                ring-1 ring-[var(--card-red)] 
                                mx-3 h-12 w-12 text-2xl font-normal text-[var(--card-red)] p-3
                                rounded-md bg-[var(--card-red-lt)] shadow-lg"> 
                        {produced}
                    
                    </span>
                </div>
            </div>
            
        </div>
        </>
    )

}

export default FrontCard
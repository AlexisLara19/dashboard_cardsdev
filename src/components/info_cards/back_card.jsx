import React from "react"
import {Chart as ChartJS} from "chart.js/auto"
import { Bar, Line} from "react-chartjs-2"

const BackCard = ({title, model, items, target}) => {
    const MaxValue = Math.max(items.map(item => item.acc))
    
    return (
        <>
        {/* grow min-w-80 max-w-xl min-h-40 max-h-90 flex flex-col 
        p-2 m-3 overflow-y-auto */}
        <div className="[transform:rotateY(180deg)]
        min-w-80 max-w-xl h-full flex flex-col 
        p-2 m-3 overflow-y-auto">
        
        {/* Titulo */}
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
                    grow min-h-[300px] p-2 mx-2 my-2
                    shadow-base-300/20 shadow-sm 
                    rounded-lg border border-gray-200 bg-white ">
                
                <Bar
                    data={{
                        labels: items.map((item) => item.Hora),
                        datasets:[
                            {type: "bar",
                            label: "Rate",
                            data: items.map((item) => item.total),
                            backgroundColor: "rgba(255, 99, 132, 0.5)",
                            
                            },
                            {
                            type: "line",
                            label: "Acumulado",
                            data: items.map((item) => item.acc),
                            borderColor: "rgb(54, 162, 235)",
                            backgroundColor: "rgb(54, 162, 235)",
                            tension: 0.3,
                            yAxisID: "y1"
                            
                            },
                            {
                            type: "line",
                            label: "Objetivo",
                            data: items.map(() => target),
                            borderColor: "rgb(75, 192, 75)",
                            backgroundColor: "rgb(75, 192, 75)",
                            tension: 0.3,
                            yAxisID: "y1"
                            }
                        ]
                    }}
                    options={{
                        maintainAspectRatio: false,
                        responsive: true,
                        scales: {
                        y: {
                            beginAtZero: true,
                            position: "left",
                            grace: "10%",
                        },
                        y1: {
                            beginAtZero: true,
                            position: "right",
                            grace: "10%",
                            grid: {
                            drawOnChartArea: false,
                            
                            },
                        },
                        },
                    }}
                >
                </Bar>
            </div>

            
        </div>
        </>
    )

}

export default BackCard
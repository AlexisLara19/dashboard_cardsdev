import React from "react"
import {useEffect, useState, useRef} from "react"
import {Chart as ChartJS} from "chart.js/auto"
import { Bar, Line, Doughnut} from "react-chartjs-2"

const BackCard = ({title, model, items, target}) => {
    // Agregar validación para items
    if (!items || items.length === 0) {
        return <div>No hay datos disponibles</div>;
    }
    
    const MaxValue = Math.max(...items.map(item => item.acc || 0))
    
    const [colors, setColores] = useState(
        {axisX: '#000',
         axisY: '#000',
         axisY1: '#000',
         bars: '#000',
         line: '#000',
         line1: '#000',
         grid: '#000',
         text: '#000',
         background: '#000'   
        }
    )


    useEffect(() => {
        try {
            const styles = getComputedStyle(document.documentElement);
            const _axisX = styles.getPropertyValue('--chart-x-axis-color').trim();
            const _axisY = styles.getPropertyValue('--chart-y-axis-color').trim();
            const _axisY1 = styles.getPropertyValue('--chart-y1-axis-color').trim();
            const _bars = styles.getPropertyValue('--chart-bar-color').trim();
            const _bars1 = styles.getPropertyValue('--chart-bar1-color').trim();
            const _line = styles.getPropertyValue('--chart-line-color').trim();
            const _line1 = styles.getPropertyValue('--chart-line1-color').trim();
            const _grid = styles.getPropertyValue('--chart-grid-color').trim();
            const _text = styles.getPropertyValue('--chart-text-color').trim();
            const _background = styles.getPropertyValue('--chart-background-color').trim();

            setColores({
                axisX: _axisX || '#000',
                axisY: _axisY || '#000',
                axisY1: _axisY1 || '#000',
                bars: _bars || '#000',
                bars1: _bars1 || '#000',
                line: _line || '#000',
                line1: _line1 || '#000',
                grid: _grid || '#000',
                text: _text || '#000',
                background: _background || '#000'
            });
        } catch (error) {
            console.error('Error cargando variables CSS:', error);
        }

    },[]);
    
    const progressAcc = items?.[items.length - 1]?.acc ?? items?.reduce((sum, item) => sum + (item.acc ?? item.total ?? 0), 0) ?? 0;
    const progressPercent = target ? Math.min(100, Math.round((progressAcc / target) * 100)) : 0;
    
    const centerTextPlugin = {
        id: 'centerText',
        afterDraw: (chart) => {
            const ctx = chart.ctx;
            const {left, top, width, height} = chart.chartArea || {left: 0, top: 0, width: 0, height: 0};
            const centerX = left + width / 2;
            const centerY = top + height / 2;
            const fillColor = chart.options?.plugins?.title?.color || colors.axisY1 || colors.text || '#111';

            ctx.save();
            ctx.fillStyle = fillColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 14px Inter, sans-serif';
            ctx.fillText(`${progressAcc}`, centerX, centerY);
            ctx.restore();
        }
    };

    const doughnutData = {
        datasets: [
            {
                type: "doughnut",
                label: title || model,
                data: [progressPercent, 100 - progressPercent],
                backgroundColor: [colors.axisY1, 'rgba(229,231,235,0.75)'],
                borderWidth: 0,
            },
        ],
    };

    const centerTextPlugin2 = {
        id: 'centerText2',
        afterDraw: (chart) => {
            const ctx = chart.ctx;
            const {left, top, width, height} = chart.chartArea || {left: 0, top: 0, width: 0, height: 0};
            const centerX = left + width / 2;
            const centerY = top + height / 2;
            const fillColor = chart.options?.plugins?.title?.color || colors.line1 || colors.text || '#111';

            ctx.save();
            ctx.fillStyle = fillColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 14px Inter, sans-serif';
            ctx.fillText(`500 `, centerX, centerY);
            ctx.restore();
        }
    };

    const doughnutData2 = {
        datasets: [
            {
                type: "doughnut",
                label: title || model,
                data: [100,0],
                backgroundColor: [colors.line1, 'rgba(229,231,235,0.75)'],
                borderWidth: 0,
            },
        ],
    };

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

            {/* Graficas */}
                
            <div className=" 
                    grow min-h-[300px] p-2 mx-2 my-2
                    shadow-base-300/20 shadow-sm 
                    rounded-lg border border-gray-200 bg-white ">
                
                <Bar
                    data={{
                        labels: items.map((item) => item.Hora),
                        datasets:[
                            {type: "bar",
                            label: "Diario",
                            data: items.map((item) => item.total),
                            backgroundColor: colors.bars,
                            borderColor: colors.bars1,
                            borderWidth: 1.5,
                            borderRadius: 5,
                            borderSkipped: false,
                            },
                            {
                            type: "line",
                            label: "Acumulado",
                            data: items.map((item) => item.acc),
                            borderColor: colors.line,
                            backgroundColor: colors.background,
                            tension: 0.3,
                            borderWidth:0.8,
                            yAxisID: "y1",
                            fill: true,
                            
                            },
                            {
                            type: "line",
                            label: "Objetivo",
                            data: items.map(() => target),
                            borderColor: colors.line1,
                            backgroundColor: colors.line1,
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
                            grid: {
                                color: colors.grid,
                                    },
                            border: {color: colors.axisY,
                                    width: 2,
                                    },
                            ticks: {
                                color: colors.axisY,
                            }
                        },
                        y1: {
                            beginAtZero: true,
                            position: "right",
                            grace: "10%",
                            grid: {
                            drawOnChartArea: false,
                                    },
                            border: {
                                color: colors.axisY1,
                                width: 2,
                                    },
                            ticks: {
                                color: colors.axisY1,
                            }
                        },
                        x: {
                            grid: {
                                color: colors.grid,
                                    },
                            border: {color: colors.axisX,
                                    width: 2,
                                    },
                            ticks: {
                                color: colors.text,
                            }
                        },
                        },
                    }}
                >
                </Bar>
            </div>

            {/* Indicadores de pieza  */}

            <div className="flex flex-wrap justify-around items-center">
                
                {/* Seccion grafica de Dona*/}
                <div className="grid grid-cols-1 justify-center items-center">
                    <div className="w-24 h-24 p-2 rounded-lg flex items-center justify-center">
                            <Doughnut
                            data={doughnutData}
                            options={{
                                maintainAspectRatio: false,
                                responsive: true,
                                cutout: '80%',
                                aspectRatio: 1,
                                circumference: 360,
                                rotation: -90,
                                plugins: {
                                    title: {
                                        display: true,
                                        text: `Producido`,
                                        color: colors.axisY1,
                                        font: {
                                            size: 12,
                                            weight: '600',
                                            family: 'Inter, sans-serif',
                                        },
                                        padding: {
                                            top: 6,
                                            bottom: 4,
                                        },
                                    },
                                    legend: { display: false },
                                    tooltip: { enabled: false },
                                },
                            }}
                            plugins={[centerTextPlugin]}
                        />
                    </div>
                </div>

                {/* Seccion Producido */}
                <div className="grid grid-cols-1 justify-center items-center">
                    <div className="w-24 h-24 p-2 rounded-lg flex items-center justify-center">
                            <Doughnut
                            data={doughnutData2}
                            options={{
                                maintainAspectRatio: false,
                                responsive: true,
                                cutout: '80%',
                                aspectRatio: 1,
                                circumference: 360,
                                rotation: -90,
                                plugins: {
                                    title: {
                                        display: true,
                                        text: `Objetivo`,
                                        color: colors.line1,
                                        font: {
                                            size: 12,
                                            weight: '600',
                                            family: 'Inter, sans-serif',
                                        },
                                        padding: {
                                            top: 6,
                                            bottom: 4,
                                        },
                                    },
                                    legend: { display: false },
                                    tooltip: { enabled: false },
                                },
                            }}
                            plugins={[centerTextPlugin2]}
                        />
                    </div>
                </div>

            </div>
        </div>
        </>
    )

}

export default BackCard
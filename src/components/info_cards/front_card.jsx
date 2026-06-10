import React from "react"
import {useEffect, useState, useRef} from "react"
import {Chart as ChartJS} from "chart.js/auto"
import { Bar, Line, Doughnut} from "react-chartjs-2"
import TableItems from "./table_items"

const FrontCard = ({title, model, items, target, produced}) => {
    
    const _produced = parseInt(produced, 10)
    const _target = parseInt(target, 10)
    const progressPercent = _target ? Math.min(100, Math.round((_produced / _target) * 100)) : 0;
    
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
    const centerTextPlugin = {
        id: 'centerText',
        afterDraw: (chart) => {
            const ctx = chart.ctx;
            const {left, top, width, height} = chart.chartArea || {left: 0, top: 0, width: 0, height: 0};
            const centerX = left + width / 2;
            const centerY = top + height / 2;
            const fillColor = chart.options?.plugins?.title?.color || colors.axisY || colors.text || '#111';

            // Read the live value from the chart dataset so updates reflect in real-time
            const ds = chart.data?.datasets?.[0] || {};
            const liveValue = typeof ds.produced !== 'undefined' ? ds.produced : (Array.isArray(ds.data) ? ds.data[0] : 0);
            const value = !isNaN(liveValue) ? liveValue : 0;

            ctx.save();
            ctx.fillStyle = fillColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 14px Inter, sans-serif';
            ctx.fillText(`${value}`, centerX, centerY);
            ctx.restore();
        }
    };

    const doughnutData = {
        datasets: [
            {
                type: "doughnut",
                label: title || model,
                data: [progressPercent, 100 - progressPercent],
                // attach produced so plugin can read the absolute value directly from chart.data
                produced: _produced,
                backgroundColor: [colors.axisY, 'rgba(229,231,235,0.75)'],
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

            // read target from dataset so updates are picked up
            const ds = chart.data?.datasets?.[0] || {};
            const liveTarget = typeof ds.target !== 'undefined' ? ds.target : (Array.isArray(ds.data) ? ds.data[0] : 0);
            const displayValue = !isNaN(liveTarget) ? liveTarget : 0;

            ctx.save();
            ctx.fillStyle = fillColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 14px Inter, sans-serif';
            ctx.fillText(`${displayValue}`, centerX, centerY);
            ctx.restore();
        }
    };

    const doughnutData2 = {
        datasets: [
            {
                type: "doughnut",
                label: title || model,
                data: [100, 0],
                // attach target so plugin can read it
                target: _target,
                backgroundColor: [colors.line1, 'rgba(229,231,235,0.75)'],
                borderWidth: 0,
            },
        ],
    };
    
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

            {/* <div className="flex flex-wrap justify-around items-center"> */}
                {/* Seccion Objetivo */}
                {/* <div className="mx-2 my-2 grid grid-cols-1 justify-center items-center">
                    <span className=" text-base font-semibold text-[var(--card-orange)]"> 
                        Objetivo
                    </span>
                    <span className="inline-flex items-center justify-center
                                ring-1 ring-[var(--card-orange)] 
                                mx-2 h-12 w-12 text-2xl font-normal text-[var(--card-orange)] p-3
                                rounded-md bg-[var(--card-orange-lt)] p-2 shadow-lg"> 
                        {target}

                    </span>
                </div> */}

                {/* Seccion Producido */}
                {/* <div className="mx-2 my-2 grid grid-cols-1 justify-center items-center">
                    <span className=" text-base font-semibold text-[var(--card-red)]"> 
                        Producido
                    </span>
                    <span className="inline-flex items-center justify-center
                                ring-1 ring-[var(--card-red)] 
                                mx-3 h-12 w-12 text-2xl font-normal text-[var(--card-red)] p-3
                                rounded-md bg-[var(--card-red-lt)] shadow-lg"> 
                        {produced}
                    
                    </span>
                </div> */}
            {/* </div> */}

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
                                        color: colors.axisY,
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

export default FrontCard
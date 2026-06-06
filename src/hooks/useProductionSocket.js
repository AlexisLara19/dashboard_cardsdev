import { useEffect, useState } from "react";

export const useProductionSocket = () => {
    const [data, setData] = useState([]);
    const [connected, setConnected] = useState(false);

    useEffect(() => {

        const socket = new WebSocket(
            "http://127.0.0.1:8000/ws/production"
        );

        socket.onopen = () => {
            console.log("WebSocket conectado");
            setConnected(true);
        };

        socket.onmessage = (event) => {

            const jsonData = JSON.parse(event.data);

            console.log("Datos recibidos:", jsonData);

            setData(jsonData);
        };

        socket.onclose = () => {
            console.log("WebSocket desconectado");
            setConnected(false);
        };

        socket.onerror = (error) => {
            console.error(error);
        };

        return () => {
            socket.close();
        };

    }, []);

    return {
        data,
        connected
    };
};
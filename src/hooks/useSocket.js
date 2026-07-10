import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { NETWORK_TICK_RATE, RUMBLE_THRESHOLD } from "../constants/controller";

export default function useSocket(inputState) {
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const newSocket = io();

        newSocket.on("connect", () => setIsConnected(true));
        newSocket.on("disconnect", () => setIsConnected(false));

        setSocket(newSocket);

        return () => newSocket.disconnect();
    }, []);

    useEffect(() => {
        if (!socket || !isConnected) return;

        const handleRumble = (data) => {
            if (!navigator.vibrate) return;

            if (data.large > RUMBLE_THRESHOLD.large || data.small > RUMBLE_THRESHOLD.small) {
                navigator.vibrate(50);
            }
        };

        socket.on("rumble", handleRumble);

        const networkTick = setInterval(() => {
            socket.emit("input_tick", inputState.current);
        }, 1000 / NETWORK_TICK_RATE);

        return () => {
            clearInterval(networkTick);
            socket.off("rumble", handleRumble);
        };
    }, [socket, isConnected, inputState]);

    const sendKeyDown = (key) =>
        socket?.emit("key_down", { key });

    const sendKeyUp = (key) =>
        socket?.emit("key_up", { key });

    return {
        socket,
        isConnected,
        sendKeyDown,
        sendKeyUp,
    };
}
import { useEffect, useState } from "react";
import { INITIAL_TELEMETRY } from "../constants/telemetry";

export default function useTelemetry(socket) {
    const [telemetry, setTelemetry] = useState(INITIAL_TELEMETRY);

    useEffect(() => {
        if (!socket) return;

        const handleFast = (data) => {
            setTelemetry((prev) => ({
                ...prev,
                ...data,
            }));
        };

        const handleMedium = (data) => {
            setTelemetry((prev) => ({
                ...prev,
                ...data,
            }));
        };

        const handleSlow = (data) => {
            setTelemetry((prev) => ({
                ...prev,
                ...data,
            }));
        };

        socket.on("telemetry_fast", handleFast);
        socket.on("telemetry_medium", handleMedium);
        socket.on("telemetry_slow", handleSlow);

        return () => {
            socket.off("telemetry_fast", handleFast);
            socket.off("telemetry_medium", handleMedium);
            socket.off("telemetry_slow", handleSlow);
        };
    }, [socket]);

    return telemetry;
}
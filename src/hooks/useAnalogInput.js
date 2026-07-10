import { useRef, useState } from "react";

export default function useAnalogInput(inputState) {
    const gasTrackRef = useRef(null);
    const brakeTrackRef = useRef(null);
    const lookTrackRef = useRef(null);

    const gasTouchId = useRef(null);
    const brakeTouchId = useRef(null);
    const lookTouchId = useRef(null);

    const [visualGas, setVisualGas] = useState(0);
    const [visualBrake, setVisualBrake] = useState(0);

    const processAnalog = (touch, type) => {
        const trackRef =
            type === "gas"
                ? gasTrackRef
                : type === "brake"
                    ? brakeTrackRef
                    : lookTrackRef;

        if (!trackRef.current) return;

        const rect = trackRef.current.getBoundingClientRect();

        if (type === "look") {
            const x = touch.clientX - rect.left;

            inputState.current.look_x = Math.max(
                -1,
                Math.min(1, (x / rect.width) * 2 - 1)
            );

            return;
        }

        let pressure = 1 - (touch.clientY - rect.top) / rect.height;

        pressure = Math.max(0, Math.min(1, pressure));

        inputState.current[type] = pressure;

        if (type === "gas") setVisualGas(pressure);

        if (type === "brake") setVisualBrake(pressure);
    };

    const handleAnalogStart = (e, type) => {
        const touch = e.changedTouches[0];

        if (type === "gas") gasTouchId.current = touch.identifier;
        if (type === "brake") brakeTouchId.current = touch.identifier;
        if (type === "look") lookTouchId.current = touch.identifier;

        processAnalog(touch, type);
    };

    const handleAnalogMove = (e, type) => {
        const id =
            type === "gas"
                ? gasTouchId.current
                : type === "brake"
                    ? brakeTouchId.current
                    : lookTouchId.current;

        if (id === null) return;

        const touch = [...e.touches].find(
            (t) => t.identifier === id
        );

        if (touch) processAnalog(touch, type);
    };

    const handleAnalogEnd = (e, type) => {
        const id =
            type === "gas"
                ? gasTouchId.current
                : type === "brake"
                    ? brakeTouchId.current
                    : lookTouchId.current;

        const touch = [...e.changedTouches].find(
            (t) => t.identifier === id
        );

        if (!touch) return;

        if (type === "gas") {
            gasTouchId.current = null;
            inputState.current.gas = 0;
            setVisualGas(0);
        }

        if (type === "brake") {
            brakeTouchId.current = null;
            inputState.current.brake = 0;
            setVisualBrake(0);
        }

        if (type === "look") {
            lookTouchId.current = null;
            inputState.current.look_x = 0;
        }
    };

    return {
        gasTrackRef,
        brakeTrackRef,
        lookTrackRef,
        visualGas,
        visualBrake,
        handleAnalogStart,
        handleAnalogMove,
        handleAnalogEnd,
    };
}
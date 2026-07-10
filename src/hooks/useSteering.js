import { useRef, useState } from "react";
import { MAX_STEERING_ROTATION } from "../constants/controller";

export default function useSteering(inputState) {
    const wheelRef = useRef(null);

    const wheelTouchId = useRef(null);

    const lastAngleRef = useRef(0);

    const accumulatedAngle = useRef(0);

    const [visualSteer, setVisualSteer] = useState(0);

    const handleWheelStart = (e) => {
        if (wheelTouchId.current !== null) return;

        const touch = e.changedTouches[0];

        wheelTouchId.current = touch.identifier;

        const rect = wheelRef.current.getBoundingClientRect();

        const angle =
            Math.atan2(
                touch.clientY - rect.top - rect.height / 2,
                touch.clientX - rect.left - rect.width / 2
            ) *
            180 /
            Math.PI;

        lastAngleRef.current = angle;
    };

    const handleWheelMove = (e) => {
        if (wheelTouchId.current === null) return;

        const touch = [...e.touches].find(
            (t) => t.identifier === wheelTouchId.current
        );

        if (!touch) return;

        const rect = wheelRef.current.getBoundingClientRect();

        const angle =
            Math.atan2(
                touch.clientY - rect.top - rect.height / 2,
                touch.clientX - rect.left - rect.width / 2
            ) *
            180 /
            Math.PI;

        let diff = angle - lastAngleRef.current;

        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;

        accumulatedAngle.current += diff;

        accumulatedAngle.current = Math.max(
            -MAX_STEERING_ROTATION,
            Math.min(MAX_STEERING_ROTATION, accumulatedAngle.current)
        );

        lastAngleRef.current = angle;

        inputState.current.steer =
            accumulatedAngle.current / MAX_STEERING_ROTATION;

        setVisualSteer(accumulatedAngle.current);
    };

    const handleWheelEnd = (e) => {
        const touch = [...e.changedTouches].find(
            (t) => t.identifier === wheelTouchId.current
        );

        if (!touch) return;

        wheelTouchId.current = null;

        accumulatedAngle.current = 0;

        inputState.current.steer = 0;

        setVisualSteer(0);
    };

    return {
        wheelRef,
        visualSteer,
        handleWheelStart,
        handleWheelMove,
        handleWheelEnd,
    };
}
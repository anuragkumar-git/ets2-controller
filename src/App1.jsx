import React, { useEffect, useState, useRef, useCallback } from "react";
import { io } from "socket.io-client";
import TopBar from "./components/topbar/TopBar";
import SteeringWheel from "./components/steering/SteeringWheel";
import CameraPad from "./components/steering/CameraPad";
import ActionButtons from "./components/controls/ActionButtons";
import CruisePanel from "./components/controls/CruisePanel";
import BrakePedal from "./components/pedals/BrakePedal";
import GasPedal from "./components/pedals/GasPedal";
import CockpitLayout from "./components/layout/CockpitLayout";

function App1() {
  // --- CONNECTION & UI STATE moved to useSoket.js---
  // const [isConnected, setIsConnected] = useState(false);
  // const [socket, setSocket] = useState(null);
  // const [ipAddress, setIpAddress] = useState("192.168.1.");

  // --- HIGH-FREQUENCY MEMORY STATE (No Re-renders) ---
  // Using refs for inputs ensures zero-latency reads by the network loop
  const inputState = useRef({
    steer: 0,
    gas: 0,
    brake: 0,
    look_x: 0,
  });

  const { isConnected, connect, sendKeyDown, sendKeyUp } =
    useSocket(inputState);

  const {
    wheelRef,
    visualSteer,
    handleWheelStart,
    handleWheelMove,
    handleWheelEnd,
  } = useSteering(inputState);

  const {
    gasTrackRef,
    brakeTrackRef,
    lookTrackRef,
    visualGas,
    visualBrake,
    handleAnalogStart,
    handleAnalogMove,
    handleAnalogEnd,
  } = useAnalogInput(inputState);

  // --- VISUAL RENDER STATE ---
  // const [visualSteer, setVisualSteer] = useState(0);
  // const [visualGas, setVisualGas] = useState(0);
  // const [visualBrake, setVisualBrake] = useState(0);

  // --- DOM REFS & MATH ---
  // const wheelRef = useRef(null);
  // const gasTrackRef = useRef(null);
  // const brakeTrackRef = useRef(null);
  // const lookTrackRef = useRef(null);

  // const wheelTouchId = useRef(null);
  // const gasTouchId = useRef(null);
  // const brakeTouchId = useRef(null);
  // const lookTouchId = useRef(null);

  // const lastAngleRef = useRef(0);
  // const accumulatedAngle = useRef(0);
  // const MAX_ROTATION = 450; // 900 degree wheel

  // ==========================================
  // NETWORK LOOP & HAPTICS
  // ==========================================
  // useEffect(() => {
  //   if (!socket || !isConnected) return;

  //   // 1. Listen for Force Feedback (Rumble) from the Server
  //   socket.on("rumble", (data) => {
  //     if (!navigator.vibrate) return;
  //     // If large motor is spinning, trigger a heavy vibration
  //     if (data.large > 10000 || data.small > 20000) {
  //       navigator.vibrate(50); // 50ms vibration
  //     }
  //   });

  //   // 2. The 30Hz Game Loop (Network Tick)
  //   // Sends the batched state 30 times a second, instead of spamming on touchMove
  //   const networkTick = setInterval(() => {
  //     socket.emit("input_tick", inputState.current);
  //   }, 1000 / 30); // ~33ms

  //   return () => {
  //     clearInterval(networkTick);
  //     socket.off("rumble");
  //   };
  // }, [socket, isConnected]);

  // const handleConnect = () => {
  //   if (ipAddress.trim() === "") return;
  //   // const newSocket = io(`http://${ipAddress}:5000`, { autoConnect: true });
  //   const newSocket = io();

  //   newSocket.on("connect", () => setIsConnected(true));
  //   newSocket.on("disconnect", () => setIsConnected(false));

  //   setSocket(newSocket);
  // };

  // ==========================================
  // BUTTON CONTROLS
  // ==========================================
  // const handlePressDown = (key) => socket?.emit("key_down", { key });
  // const handlePressUp = (key) => socket?.emit("key_up", { key });

  // ==========================================
  // STEERING LOGIC
  // ==========================================
  // const handleWheelStart = (e) => {
  //   if (wheelTouchId.current !== null) return;
  //   const touch = e.changedTouches[0];
  //   wheelTouchId.current = touch.identifier;

  //   const rect = wheelRef.current.getBoundingClientRect();
  //   const touchX = touch.clientX - rect.left;
  //   const touchY = touch.clientY - rect.top;

  //   let angleRad = Math.atan2(
  //     touchY - rect.height / 2,
  //     touchX - rect.width / 2,
  //   );
  //   lastAngleRef.current = (angleRad * 180) / Math.PI;
  // };

  // const handleWheelMove = (e) => {
  //   if (wheelTouchId.current === null) return;
  //   const touch = Array.from(e.touches).find(
  //     (t) => t.identifier === wheelTouchId.current,
  //   );
  //   if (!touch) return;

  //   const rect = wheelRef.current.getBoundingClientRect();
  //   const touchX = touch.clientX - rect.left;
  //   const touchY = touch.clientY - rect.top;

  //   let angleRad = Math.atan2(
  //     touchY - rect.height / 2,
  //     touchX - rect.width / 2,
  //   );
  //   let currentAngle = (angleRad * 180) / Math.PI;
  //   let diff = currentAngle - lastAngleRef.current;

  //   // Boundary wrap-around correction
  //   if (diff > 180) diff -= 360;
  //   else if (diff < -180) diff += 360;

  //   accumulatedAngle.current += diff;
  //   accumulatedAngle.current = Math.max(
  //     -MAX_ROTATION,
  //     Math.min(MAX_ROTATION, accumulatedAngle.current),
  //   );
  //   lastAngleRef.current = currentAngle;

  //   // Update memory ref for network tick
  //   inputState.current.steer = accumulatedAngle.current / MAX_ROTATION;
  //   // Update visual state (throttled rendering)
  //   setVisualSteer(accumulatedAngle.current);
  // };

  // const handleWheelEnd = (e) => {
  //   const touch = Array.from(e.changedTouches).find(
  //     (t) => t.identifier === wheelTouchId.current,
  //   );
  //   if (touch) {
  //     wheelTouchId.current = null;
  //     accumulatedAngle.current = 0; // Auto-center
  //     inputState.current.steer = 0;
  //     setVisualSteer(0);
  //   }
  // };

  // ==========================================
  // PEDALS & CAMERA LOOK LOGIC
  // ==========================================
  // const handleAnalogStart = (e, type) => {
  //   const touch = e.changedTouches[0];
  //   if (type === "brake") brakeTouchId.current = touch.identifier;
  //   else if (type === "gas") gasTouchId.current = touch.identifier;
  //   else if (type === "look") lookTouchId.current = touch.identifier;
  //   processAnalog(touch, type);
  // };

  // const handleAnalogMove = (e, type) => {
  //   let id =
  //     type === "brake"
  //       ? brakeTouchId.current
  //       : type === "gas"
  //         ? gasTouchId.current
  //         : lookTouchId.current;
  //   if (id === null) return;
  //   const touch = Array.from(e.touches).find((t) => t.identifier === id);
  //   if (touch) processAnalog(touch, type);
  // };

  // const handleAnalogEnd = (e, type) => {
  //   let id =
  //     type === "brake"
  //       ? brakeTouchId.current
  //       : type === "gas"
  //         ? gasTouchId.current
  //         : lookTouchId.current;
  //   const touch = Array.from(e.changedTouches).find((t) => t.identifier === id);
  //   if (touch) {
  //     if (type === "brake") {
  //       brakeTouchId.current = null;
  //       inputState.current.brake = 0;
  //       setVisualBrake(0);
  //     } else if (type === "gas") {
  //       gasTouchId.current = null;
  //       inputState.current.gas = 0;
  //       setVisualGas(0);
  //     } else if (type === "look") {
  //       lookTouchId.current = null;
  //       inputState.current.look_x = 0;
  //     }
  //   }
  // };

  // const processAnalog = (touch, type) => {
  //   let trackRef =
  //     type === "brake"
  //       ? brakeTrackRef
  //       : type === "gas"
  //         ? gasTrackRef
  //         : lookTrackRef;
  //   if (!trackRef.current) return;

  //   const rect = trackRef.current.getBoundingClientRect();

  //   if (type === "look") {
  //     // Look trackpad is horizontal (X axis), mapped from -1.0 to 1.0
  //     const touchX = touch.clientX - rect.left;
  //     let pos = (touchX / rect.width) * 2 - 1;
  //     inputState.current.look_x = Math.max(-1, Math.min(1, pos));
  //   } else {
  //     // Pedals are vertical (Y axis), mapped from 0.0 to 1.0
  //     const touchY = touch.clientY - rect.top;
  //     let pressure = 1 - touchY / rect.height;
  //     pressure = Math.max(0, Math.min(1, pressure));

  //     inputState.current[type] = pressure;
  //     if (type === "brake") setVisualBrake(pressure);
  //     if (type === "gas") setVisualGas(pressure);
  //   }
  // };

  return (
    <div className="h-screen w-screen bg-slate-950 text-white font-sans overflow-hidden flex flex-col p-3 select-none touch-none">
      {/* <TopBar onPressDown={handlePressDown} onPressUp={handlePressUp} /> */}
      <TopBar onPressDown={sendKeyDown} onPressUp={sendKeyUp} />
      {/* Main Deck */}
      {/* <div className="flex-1 grid grid-cols-3 gap-6 items-stretch"> */}
      <CockpitLayout>
        {/* The 900 Degree Rotary Wheel */}
        <SteeringWheel
          wheelRef={wheelRef}
          visualSteer={visualSteer}
          onTouchStart={handleWheelStart}
          onTouchMove={handleWheelMove}
          onTouchEnd={handleWheelEnd}
        />

        {/* Center Operations & Camera Look */}
        <div className="flex flex-col gap-3">
          <ActionButtons
            onPressDown={sendKeyDown}
            onPressUp={sendKeyUp}
          />
          {/* NEW: Camera Look Slider */}
          <CameraPad
            lookTrackRef={lookTrackRef}
            onTouchStart={handleAnalogStart}
            onTouchMove={handleAnalogMove}
            onTouchEnd={handleAnalogEnd}
          />
        </div>

        {/* Cruise & Independent Pedals */}
        <div className="flex flex-col gap-3">
          <CruisePanel
            onPressDown={sendKeyDown}
            onPressUp={sendKeyUp}
          />

          <div className="flex-1 grid grid-cols-2 gap-3">
            <BrakePedal
              brakeTrackRef={brakeTrackRef}
              visualBrake={visualBrake}
              onTouchStart={handleAnalogStart}
              onTouchMove={handleAnalogMove}
              onTouchEnd={handleAnalogEnd}
            />
            <GasPedal
              gasTrackRef={gasTrackRef}
              visualGas={visualGas}
              onTouchStart={handleAnalogStart}
              onTouchMove={handleAnalogMove}
              onTouchEnd={handleAnalogEnd}
            />
          </div>
        </div>
      </CockpitLayout>
      {/* </div> */}
    </div>
  );
}

export default App1;

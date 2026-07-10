import React, { useRef, useState } from "react";
import useSteering from "./hooks/useSteering";
import useAnalogInput from "./hooks/useAnalogInput";
import useSocket from "./hooks/useSocket";
import TopBar from "./components/topbar/TopBar";
import CockpitLayout from "./components/layout/CockpitLayout";
import SteeringWheel from "./components/steering/SteeringWheel";
import ActionButtons from "./components/controls/ActionButtons";
import CameraPad from "./components/steering/CameraPad";
import CruisePanel from "./components/controls/CruisePanel";
import BrakePedal from "./components/pedals/BrakePedal";
import GasPedal from "./components/pedals/GasPedal";
import useTelemetry from "./hooks/useTelemetry";
import BottomBar from "./components/topbar/BottomBar";
import Retarder from "./components/controls/Retarder";
import EngineBreaking from "./components/controls/EngineBreaking";

function App() {
  const [showTelemetryDebug, setShowTelemetryDebug] = useState(false);

  const controllerState = useRef({
    steer: 0,
    gas: 0,
    brake: 0,
    look_x: 0,
  });

  const { socket, isConnected, sendKeyDown, sendKeyUp } =
    useSocket(controllerState);

  const telemetry = useTelemetry(socket);

  const {
    wheelRef,
    visualSteer,
    handleWheelStart,
    handleWheelMove,
    handleWheelEnd,
  } = useSteering(controllerState);

  const {
    gasTrackRef,
    brakeTrackRef,
    lookTrackRef,
    visualGas,
    visualBrake,
    handleAnalogStart,
    handleAnalogMove,
    handleAnalogEnd,
  } = useAnalogInput(controllerState);

  return (
    <div className="h-screen w-screen bg-slate-950 text-white font-sans overflow-hidden flex flex-col p-3 select-none touch-none">
      <TopBar onPressDown={sendKeyDown} onPressUp={sendKeyUp} />
      {/* <div className="text-xs text-green-400 font-mono">
        tel Speed: {telemetry.speed.toFixed(1)} km/h | RPM:{" "}
        {Math.round(telemetry.rpm)} | Gear: {telemetry.gear} | Str:{telemetry.steering}
      </div> */}
      {/* Main Deck */}
      <CockpitLayout>
        {/* The 900 Degree Rotary Wheel */}
        <SteeringWheel
          wheelRef={wheelRef}
          visualSteer={visualSteer}
          telemetrySteering={telemetry.steering}
          useTelemetry={true}
          onTouchStart={handleWheelStart}
          onTouchMove={handleWheelMove}
          onTouchEnd={handleWheelEnd}
        />

        {/* Center Operations & Camera Look */}
        <div className="flex flex-col gap-3">
          <ActionButtons
            compact={showTelemetryDebug}
            telemetry={telemetry}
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
          <CruisePanel onPressDown={sendKeyDown} onPressUp={sendKeyUp} />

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
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              {/* RETARDER */}
              <Retarder onPressDown={sendKeyDown} onPressUp={sendKeyUp} />
            </div>
            <div className="col-span-1">
              {/* Engine breaking */}
              <EngineBreaking onPressDown={sendKeyDown} onPressUp={sendKeyUp} />
            </div>
          </div>
        </div>
      </CockpitLayout>
      <BottomBar onPressDown={sendKeyDown} onPressUp={sendKeyUp} />
    </div>
  );
}

export default App;

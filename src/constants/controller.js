export const MAX_STEERING_ROTATION = 450;
export const NETWORK_TICK_RATE = 30;
export const RUMBLE_THRESHOLD = {
  large: 10000,
  small: 20000,
};

export const ACTIONS = {
  TRAILER: {
    name: "trailer",
    buttonType: "click",
    keyMapType: "single"
  },
  ENGINE_START: {
    name: "engine_start",
    buttonType: "hold",
    keyMapType: "single"
  },
  PARKING_BRAKE: {
    name: "parking_brake",
    buttonType: "click",
    keyMapType: "double"
  },
  HORN: {
    name: "horn",
    buttonType: "click",
    keyMapType: "double"
  },
  MAP: {
    name: "map",
    buttonType: "click",
    keyMapType: "double"
  },
  MIRRORS: {
    name: "mirrors",
    buttonType: "hold",
    keyMapType: "double"
  },
  CAMERA_View1: {
    name: "interior_camera",
    buttonType: "click",
    keyMapType: "single/double"
  },
  CAMERA_View2: {
    name: "chasing_camera",
    buttonType: "click",
    keyMapType: "single/double"
  },
  CAMERA_View3: {
    name: "top_down_camera",
    buttonType: "click",
    keyMapType: "single/double"
  },
  BEACON: {
    name: "beacon",
    buttonType: "click",
    keyMapType: "double"
  },
  DIFFERENTIAL_LOCK: {
    name: "differential_lock",
    buttonType: "click",
    keyMapType: "double"
  },
  LIFT_AXLE: {
    name: "lift_axle",
    buttonType: "click",
    keyMapType: "double"
  },
  ENGINE_BRAKE: {
    name: "engine_brake",
    buttonType: "click",
    keyMapType: "double"
  },
  RETARDER_UP: {
    name: "retarder_up",
    buttonType: "click",
    keyMapType: "single"
  },
  RETARDER_DOWN: {
    name: "retarder_down",
    buttonType: "click",
    keyMapType: "single"
  },
};


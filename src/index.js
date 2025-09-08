import init, { 
  get_memory, 
  HeapType, 
  StrictArray, 
  StrictForLoop, 
  StrictFunction, 
  Schema,
  StrictObject 
} from "../pkg/strictjs_runtime.js";

let initialized = false;

export async function initStrictJS() {
  if (!initialized) {
    await init();
    initialized = true;
    console.log("StrictJS Runtime Initialized ✅");
  }
}

export {
  get_memory,
  HeapType,
  StrictArray,
  StrictForLoop,
  StrictFunction,
  Schema,
  StrictObject
};

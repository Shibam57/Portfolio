import { useEffect, useState } from "react";
let supported;
export function useWebGLSupport() {
  const [state, setState] = useState(supported);
  useEffect(() => {
    if (supported === undefined) {
      try {
        const gl = document.createElement("canvas").getContext("webgl2");
        supported = !!gl;
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        supported = false;
      }
    }
    setState(supported);
  }, []);
  return { isChecking: state === undefined, isSupported: state === true };
}

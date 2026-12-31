// Kept apart from motion.ts because the layout (which runs on the server) needs it.

export const MOTION_STORAGE_KEY = "webhub-motion";

/**
 * A tiny script that runs before the page paints, so a visitor who switched
 * motion off never sees a flash of movement. Used in layout.tsx.
 */
export const motionBootScript = `try{if(localStorage.getItem("${MOTION_STORAGE_KEY}")==="still")document.documentElement.dataset.motion="still"}catch(e){}`;

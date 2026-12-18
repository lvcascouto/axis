// ========================================================
// AXIS ▪︎ MAIN JS ENTRY POINT
// Centralizes application imports and initialization
// ========================================================

// ARCHITECTURE
// --------------------------------------------------------
// base/          Global behaviors and utilities
// components/    UI component interactions
// core/          Core application logic
// integrations/  Third-party service integrations
// modules/       Independent feature modules
// --------------------------------------------------------

import "../sass/main.scss";

// MODULE IMPORTS
// --------------------------------------------------------
// 1. Base

// 2. Components

// 3. Core

// 4. Integrations

// 5. Modules
// --------------------------------------------------------


// APPLICATION INITIALIZATION
const initApp = () => {};


// DOM READY
if (document.readyState === "loading") {
   document.addEventListener("DOMContentLoaded", initApp, {
      once: true,
   });
} else {
   initApp();
}

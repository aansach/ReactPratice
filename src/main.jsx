// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import { Login } from './components/login/login';
// import { DataBinding } from './components/data-binding/data-binding';

import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
// import { Flipkart } from './components/flipkart/filpkart';
// import { Nasa } from './components/nasa/nasa';
// import { EventBinding } from './components/event-binding/event-binding';
// import { MouseDemo } from './components/mouse-demo/mouse-demo';
// import { MouseMove } from './components/mouse-move/mouse-move';
// import { PasswordStrength } from './components/password-strength/password-strength';
// import { FocusDemo } from './components/focus-demo/focus-demo';
// import { DebounceDemo } from './components/debounce/debounce';
// import { TimerDemo } from './components/timer-demo/timer-demo';
// import { TimeoutDemo } from './components/time-out-demo/time-out-demo';
// import { CarouselDemo } from './components/carousel-demo/carousel-demo';
import { FormDemo } from './components/form-demo/form-demo';

createRoot(document.getElementById('root')).render(
    <FormDemo />
)

const EventEmitter = require("events");

const myEmitter = new EventEmitter();

function listenerOne() {
  console.log("Listener One executed!");
}
myEmitter.on("customEvent", listenerOne);

function listenerTwo() {
  console.log("Listener Two executed!");
}
function listenerThree() {
  console.log("Listener Three executed!");
}

myEmitter.on("customEvent", listenerTwo);
myEmitter.on("customEvent", listenerThree);

myEmitter.emit("customEvent");

myEmitter.removeListener("customEvent", listenerTwo);

myEmitter.emit("customEvent");

myEmitter.removeAllListeners("customEvent");

myEmitter.emit("customEvent");

console.log("Default max listeners:", myEmitter.getMaxListeners());

myEmitter.setMaxListeners(15);
console.log("New max listeners:", myEmitter.getMaxListeners());

myEmitter.on("customEvent", listenerOne);
myEmitter.on("customEvent", listenerThree);

const activeListeners = myEmitter.listeners("customEvent");
console.log("Active listeners for customEvent:", activeListeners.map(fn => fn.name));

console.log("Number of listeners:", myEmitter.listenerCount("customEvent"));

function listenerFirst() {
  console.log("This should run first");
}
myEmitter.prependListener("customEvent", listenerFirst);

myEmitter.emit("customEvent");

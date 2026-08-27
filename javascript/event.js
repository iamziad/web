function eventful(Base) {
  return class extends Base {
    #eventHandlers = {};

    on(eventName, handler) {
      if (this.#eventHandlers[eventName]) {
        this.#eventHandlers[eventName].add(handler);
        return;
      }

      this.#eventHandlers[eventName] = new Set();
      this.#eventHandlers[eventName].add(handler);
    }

    off(eventName, handler) {
      let event = this.#eventHandlers[eventName];
      if (event) event.delete(handler);
    }

    offAll(eventName) {
      let event = this.#eventHandlers[eventName];
      if (event) delete this.#eventHandlers[eventName];
    }

    trigger(eventName, ...args) {
      let event = this.#eventHandlers[eventName];
      if (event) {
        event.forEach((handler) => handler(...args));
      }
    }
  };
}

class Menu {
  choose(value) {
    this.trigger("submit", value);
  }
}

const EventfulMenu = eventful(Menu);

function printValue(value) {
  console.log(value);
}

let menu = new EventfulMenu();
menu.on("submit", printValue);
menu.choose(5);

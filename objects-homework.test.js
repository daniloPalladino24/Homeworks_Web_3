import { test, expect, describe } from "vitest";
import {
  Rectangle,
  Queue,
  TemperatureLogger,
  ShoppingCart,
  Vehicle,
  ElectricVehicle,
  UserProfile,
  EventCalendar,
  Inventory,
  StringUtils,
  Scoreboard,
} from "./objects-homework.js";

// ---------------------------------------------------------------------------
// Esercizio 1 — Rectangle
// ---------------------------------------------------------------------------
describe("Rectangle", () => {
  test("calcola l'area", () => {
    expect(new Rectangle(4, 6).area()).toBe(24);
  });

  test("calcola il perimetro", () => {
    expect(new Rectangle(4, 6).perimeter()).toBe(20);
  });

  test("isSquare restituisce false per rettangolo non quadrato", () => {
    expect(new Rectangle(4, 6).isSquare()).toBe(false);
  });

  test("isSquare restituisce true per un quadrato", () => {
    expect(new Rectangle(5, 5).isSquare()).toBe(true);
  });

  test("scale restituisce un nuovo Rectangle con dimensioni scalate", () => {
    const r = new Rectangle(4, 6);
    const scaled = r.scale(2);
    expect(scaled.area()).toBe(96);
  });

  test("scale non modifica il Rectangle originale", () => {
    const r = new Rectangle(4, 6);
    r.scale(3);
    expect(r.area()).toBe(24);
  });
});

// ---------------------------------------------------------------------------
// Esercizio 2 — Queue
// ---------------------------------------------------------------------------
describe("Queue", () => {
  test("è vuota alla creazione", () => {
    expect(new Queue().isEmpty()).toBe(true);
  });

  test("enqueue aumenta la dimensione", () => {
    const q = new Queue();
    q.enqueue("a");
    q.enqueue("b");
    expect(q.size).toBe(2);
  });

  test("dequeue restituisce l'elemento in testa (FIFO)", () => {
    const q = new Queue();
    q.enqueue("a");
    q.enqueue("b");
    expect(q.dequeue()).toBe("a");
    expect(q.size).toBe(1);
  });

  test("peek restituisce l'elemento in testa senza rimuoverlo", () => {
    const q = new Queue();
    q.enqueue("x");
    expect(q.peek()).toBe("x");
    expect(q.size).toBe(1);
  });

  test("dequeue su coda vuota lancia errore", () => {
    expect(() => new Queue().dequeue()).toThrow("Coda vuota");
  });

  test("peek su coda vuota lancia errore", () => {
    expect(() => new Queue().peek()).toThrow("Coda vuota");
  });
});

// ---------------------------------------------------------------------------
// Esercizio 3 — TemperatureLogger
// ---------------------------------------------------------------------------
describe("TemperatureLogger", () => {
  test("min/max/average restituiscono null senza misurazioni", () => {
    const l = new TemperatureLogger();
    expect(l.min()).toBeNull();
    expect(l.max()).toBeNull();
    expect(l.average()).toBeNull();
  });

  test("calcola min correttamente", () => {
    const l = new TemperatureLogger();
    l.log(20);
    l.log(23);
    l.log(18);
    expect(l.min()).toBe(18);
  });

  test("calcola max correttamente", () => {
    const l = new TemperatureLogger();
    l.log(20);
    l.log(23);
    l.log(18);
    expect(l.max()).toBe(23);
  });

  test("calcola la media arrotondata a due decimali", () => {
    const l = new TemperatureLogger();
    l.log(20);
    l.log(23);
    l.log(18);
    expect(l.average()).toBe(20.33);
  });

  test("count restituisce il numero di misurazioni", () => {
    const l = new TemperatureLogger();
    l.log(10);
    l.log(20);
    expect(l.count).toBe(2);
  });

  test("clear azzera le misurazioni", () => {
    const l = new TemperatureLogger();
    l.log(10);
    l.clear();
    expect(l.count).toBe(0);
    expect(l.min()).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Esercizio 4 — ShoppingCart
// ---------------------------------------------------------------------------
describe("ShoppingCart", () => {
  test("carrello vuoto ha totale 0", () => {
    expect(new ShoppingCart().getTotal()).toBe(0);
  });

  test("addItem aggiunge un nuovo articolo", () => {
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: "Mela", price: 0.5 });
    expect(cart.itemCount).toBe(1);
  });

  test("addItem con id esistente incrementa la quantità", () => {
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: "Mela", price: 0.5 });
    cart.addItem({ id: 1, name: "Mela", price: 0.5 });
    expect(cart.itemCount).toBe(2);
    expect(cart.getItems().length).toBe(1);
  });

  test("getTotal calcola correttamente", () => {
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: "Mela", price: 1.5 });
    cart.addItem({ id: 1, name: "Mela", price: 1.5 });
    cart.addItem({ id: 2, name: "Kiwi", price: 2.0 });
    expect(cart.getTotal()).toBe(5);
  });

  test("removeItem rimuove l'articolo", () => {
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: "Mela", price: 1 });
    cart.removeItem(1);
    expect(cart.itemCount).toBe(0);
  });

  test("updateQuantity cambia la quantità", () => {
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: "Mela", price: 1 });
    cart.updateQuantity(1, 5);
    expect(cart.itemCount).toBe(5);
  });

  test("updateQuantity con quantità < 1 lancia errore", () => {
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: "Mela", price: 1 });
    expect(() => cart.updateQuantity(1, 0)).toThrow("Quantità non valida");
  });

  test("getItems restituisce una copia (non il riferimento interno)", () => {
    const cart = new ShoppingCart();
    cart.addItem({ id: 1, name: "Mela", price: 1 });
    const items = cart.getItems();
    items.push({ id: 99, name: "Fake", price: 0, quantity: 1 });
    expect(cart.getItems().length).toBe(1);
  });
});

// ---------------------------------------------------------------------------
// Esercizio 5 — Vehicle + ElectricVehicle
// ---------------------------------------------------------------------------
describe("Vehicle", () => {
  test("describe restituisce la stringa corretta", () => {
    expect(new Vehicle("Toyota", "Yaris", 2018).describe()).toBe(
      "2018 Toyota Yaris",
    );
  });

  test("age calcola gli anni trascorsi", () => {
    expect(new Vehicle("Toyota", "Yaris", 2018).age()).toBe(8);
  });
});

describe("ElectricVehicle", () => {
  test("describe include la dicitura elettrico", () => {
    const ev = new ElectricVehicle("Tesla", "Model 3", 2022, 75);
    expect(ev.describe()).toBe("2022 Tesla Model 3 (elettrico, 75 kWh)");
  });

  test("estimateRange calcola il range arrotondato", () => {
    expect(
      new ElectricVehicle("Tesla", "Model 3", 2022, 75).estimateRange(0.15),
    ).toBe(500);
  });

  test("è instanceof Vehicle", () => {
    expect(new ElectricVehicle("X", "Y", 2020, 50) instanceof Vehicle).toBe(
      true,
    );
  });

  test("age è ereditato da Vehicle", () => {
    expect(new ElectricVehicle("Tesla", "Model 3", 2020, 75).age()).toBe(6);
  });
});

// ---------------------------------------------------------------------------
// Esercizio 6 — UserProfile
// ---------------------------------------------------------------------------
describe("UserProfile", () => {
  test("crea un profilo valido", () => {
    const u = new UserProfile("alice", "alice@example.com", 25);
    expect(u.username).toBe("alice");
    expect(u.email).toBe("alice@example.com");
    expect(u.age).toBe(25);
  });

  test("toJSON restituisce un oggetto semplice", () => {
    const u = new UserProfile("alice", "alice@example.com", 25);
    expect(u.toJSON()).toEqual({
      username: "alice",
      email: "alice@example.com",
      age: 25,
    });
  });

  test("username troppo corto lancia errore", () => {
    expect(() => new UserProfile("ab", "ab@x.com", 20)).toThrow(
      "Username non valido",
    );
  });

  test("email senza @ lancia errore", () => {
    expect(() => new UserProfile("alice", "invalidemail", 25)).toThrow(
      "Email non valida",
    );
  });

  test("età negativa lancia errore", () => {
    expect(() => new UserProfile("alice", "alice@example.com", -1)).toThrow(
      "Età non valida",
    );
  });

  test("età > 120 lancia errore", () => {
    expect(() => new UserProfile("alice", "alice@example.com", 200)).toThrow(
      "Età non valida",
    );
  });

  test("setter aggiorna il valore", () => {
    const u = new UserProfile("alice", "alice@example.com", 25);
    u.age = 30;
    expect(u.age).toBe(30);
  });

  test("i campi privati non sono accessibili direttamente", () => {
    const u = new UserProfile("alice", "alice@example.com", 25);
    expect(u["#username"]).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// Esercizio 7 — EventCalendar
// ---------------------------------------------------------------------------
describe("EventCalendar", () => {
  test("addEvent restituisce un id incrementale", () => {
    const cal = new EventCalendar();
    expect(cal.addEvent("A", "2026-03-01")).toBe(1);
    expect(cal.addEvent("B", "2026-03-02")).toBe(2);
  });

  test("count restituisce il numero totale di eventi", () => {
    const cal = new EventCalendar();
    cal.addEvent("A", "2026-03-01");
    cal.addEvent("B", "2026-03-01");
    expect(cal.count).toBe(2);
  });

  test("getByDate restituisce solo gli eventi di quella data", () => {
    const cal = new EventCalendar();
    cal.addEvent("A", "2026-03-01");
    cal.addEvent("B", "2026-03-01");
    cal.addEvent("C", "2026-04-10");
    expect(cal.getByDate("2026-03-01").length).toBe(2);
    expect(cal.getByDate("2026-04-10").length).toBe(1);
  });

  test("removeEvent rimuove l'evento corretto", () => {
    const cal = new EventCalendar();
    const id = cal.addEvent("A", "2026-03-01");
    cal.addEvent("B", "2026-03-01");
    cal.removeEvent(id);
    expect(cal.getByDate("2026-03-01").length).toBe(1);
  });

  test("getUpcoming filtra e ordina correttamente", () => {
    const cal = new EventCalendar();
    cal.addEvent("Passato", "2026-01-01");
    cal.addEvent("Prossimo", "2026-06-01");
    cal.addEvent("Futuro", "2026-12-01");
    const upcoming = cal.getUpcoming("2026-03-15");
    expect(upcoming.length).toBe(2);
    expect(upcoming[0].title).toBe("Prossimo");
  });
});

// ---------------------------------------------------------------------------
// Esercizio 8 — Inventory
// ---------------------------------------------------------------------------
describe("Inventory", () => {
  test("getStock restituisce 0 per prodotto inesistente", () => {
    expect(new Inventory().getStock("Mela")).toBe(0);
  });

  test("addStock aggiunge scorte a un nuovo prodotto", () => {
    const inv = new Inventory();
    inv.addStock("Mela", 100);
    expect(inv.getStock("Mela")).toBe(100);
  });

  test("addStock somma le scorte per un prodotto esistente", () => {
    const inv = new Inventory();
    inv.addStock("Mela", 50);
    inv.addStock("Mela", 30);
    expect(inv.getStock("Mela")).toBe(80);
  });

  test("removeStock sottrae le scorte", () => {
    const inv = new Inventory();
    inv.addStock("Mela", 100);
    inv.removeStock("Mela", 40);
    expect(inv.getStock("Mela")).toBe(60);
  });

  test("removeStock lancia errore per prodotto inesistente", () => {
    expect(() => new Inventory().removeStock("Kiwi", 1)).toThrow(
      "Prodotto non trovato",
    );
  });

  test("removeStock lancia errore per scorte insufficienti", () => {
    const inv = new Inventory();
    inv.addStock("Mela", 5);
    expect(() => inv.removeStock("Mela", 10)).toThrow("Scorte insufficienti");
  });

  test("getLowStock restituisce prodotti con scorte <= threshold ordinati", () => {
    const inv = new Inventory();
    inv.addStock("Mela", 100);
    inv.addStock("Kiwi", 5);
    inv.addStock("Banana", 3);
    expect(inv.getLowStock(10)).toEqual(["Banana", "Kiwi"]);
  });

  test("getReport restituisce righe ordinate alfabeticamente", () => {
    const inv = new Inventory();
    inv.addStock("Mela", 100);
    inv.addStock("Kiwi", 5);
    expect(inv.getReport()).toEqual(["Kiwi: 5 unità", "Mela: 100 unità"]);
  });
});

// ---------------------------------------------------------------------------
// Esercizio 9 — StringUtils
// ---------------------------------------------------------------------------
describe("StringUtils", () => {
  test("truncate tronca la stringa aggiungendo il suffix di default", () => {
    expect(StringUtils.truncate("Hello World", 7)).toBe("Hell...");
  });

  test("truncate usa il suffix personalizzato", () => {
    expect(StringUtils.truncate("Hello World", 7, "…")).toBe("Hello …");
  });

  test("truncate non tronca se la stringa è abbastanza corta", () => {
    expect(StringUtils.truncate("Hi", 10)).toBe("Hi");
  });

  test("slugify converte in minuscolo e sostituisce spazi con trattini", () => {
    expect(StringUtils.slugify("Hello World")).toBe("hello-world");
  });

  test("slugify rimuove caratteri speciali", () => {
    expect(StringUtils.slugify("Ciao Mondo!")).toBe("ciao-mondo");
  });

  test("slugify gestisce sequenze di spazi", () => {
    expect(StringUtils.slugify("Hello   World")).toBe("hello-world");
  });

  test("repeat ripete la stringa con separatore", () => {
    expect(StringUtils.repeat("ha", 3, "-")).toBe("ha-ha-ha");
  });

  test("repeat con n <= 0 restituisce stringa vuota", () => {
    expect(StringUtils.repeat("ha", 0)).toBe("");
  });

  test("countWords conta le parole ignorando spazi multipli", () => {
    expect(StringUtils.countWords("  tre  parole qui  ")).toBe(3);
  });

  test("countWords restituisce 0 per stringa vuota o solo spazi", () => {
    expect(StringUtils.countWords("")).toBe(0);
    expect(StringUtils.countWords("   ")).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// Esercizio 10 — Scoreboard
// ---------------------------------------------------------------------------
describe("Scoreboard", () => {
  test("getBest restituisce null per giocatore inesistente", () => {
    expect(new Scoreboard().getBest("Alice")).toBeNull();
  });

  test("getBest restituisce il punteggio massimo", () => {
    const sb = new Scoreboard();
    sb.addScore("Alice", 80);
    sb.addScore("Alice", 95);
    expect(sb.getBest("Alice")).toBe(95);
  });

  test("getAverage restituisce null per giocatore inesistente", () => {
    expect(new Scoreboard().getAverage("Alice")).toBeNull();
  });

  test("getAverage calcola la media arrotondata a due decimali", () => {
    const sb = new Scoreboard();
    sb.addScore("Alice", 80);
    sb.addScore("Alice", 95);
    expect(sb.getAverage("Alice")).toBe(87.5);
  });

  test("getTopN restituisce i migliori N giocatori ordinati", () => {
    const sb = new Scoreboard();
    sb.addScore("Alice", 95);
    sb.addScore("Bob", 90);
    sb.addScore("Carol", 70);
    expect(sb.getTopN(2)).toEqual([
      { player: "Alice", best: 95 },
      { player: "Bob", best: 90 },
    ]);
  });

  test("getTopN ordina alfabeticamente in caso di parità", () => {
    const sb = new Scoreboard();
    sb.addScore("Bob", 90);
    sb.addScore("Alice", 90);
    expect(sb.getTopN(2)[0].player).toBe("Alice");
  });

  test("getRank restituisce null per giocatore inesistente", () => {
    expect(new Scoreboard().getRank("Alice")).toBeNull();
  });

  test("getRank restituisce la posizione 1-based corretta", () => {
    const sb = new Scoreboard();
    sb.addScore("Alice", 95);
    sb.addScore("Bob", 90);
    expect(sb.getRank("Bob")).toBe(2);
  });
});

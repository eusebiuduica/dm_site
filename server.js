const jwt = require('jsonwebtoken');
const SECRET = 'RqFgcid5Cw'; // schimbă cu ceva greu de ghicit
const sqlite3 = require("sqlite3").verbose();
const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '/')));

// Conectare la SQLite
const db = new sqlite3.Database("./duelmasters.db");

db.serialize(() => {
  // 🔹 Tabelul utilizatori
db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT NOT NULL,
  registered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  gold_balance INTEGER DEFAULT 10,
  civilization INTEGER,
  last_daily DATETIME DEFAULT NULL,
  login_days INTEGER DEFAULT 0 -- numărul de zile în care s-a logat (nu neapărat consecutive)
)`);




  // 🔹 Tabelul cărților
  db.run(`CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    civilization INTEGER, -- 1..5 (Light, Water, Darkness, Fire, Nature)
    type INTEGER,         -- 1..3 (Creature, Spell, Evolution)
    cost INTEGER,
    power INTEGER,
    rarity INTEGER,       -- 1..5 (Common..Super Rare)
    booster INTEGER,      -- 1..8 (Setul booster)
    race TEXT,            -- ex. "Angel Command", "Liquid People"
    effect TEXT,
    image TEXT
  )`);

  // 🔹 Colecția de cărți a utilizatorilor
  db.run(`CREATE TABLE IF NOT EXISTS collections (
    user_id INTEGER,
    card_id INTEGER,
    nbCopies INTEGER DEFAULT 1,
    PRIMARY KEY (user_id, card_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (card_id) REFERENCES cards(id)
  )`);

  // 🔹 Log audit
  db.run(`CREATE TABLE IF NOT EXISTS audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    action TEXT NOT NULL,
    details TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 🔹 Pachetele (decks)
  db.run(`CREATE TABLE IF NOT EXISTS decks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // 🔹 Cărțile dintr-un pachet
  db.run(`CREATE TABLE IF NOT EXISTS deck_cards (
    deck_id INTEGER,
    card_id INTEGER,
    quantity INTEGER DEFAULT 1,
    PRIMARY KEY (deck_id, card_id),
    FOREIGN KEY (deck_id) REFERENCES decks(id),
    FOREIGN KEY (card_id) REFERENCES cards(id)
  )`);
});


// 🔹 Funcție utilitară: log in audit
function logAction(userId, action, details) {
  db.run(
    "INSERT INTO audit_log (user_id, action, details) VALUES (?, ?, ?)",
    [userId, action, details]
  );
}


app.post("/register", async (req, res) => {
  const { username, password, civilization } = req.body;
  if (!username || !password || !civilization) {
    return res.status(400).json({ message: "Date incomplete!" });
  }

  const hashed = await bcrypt.hash(password, 10);

  db.run("INSERT INTO users (username, password, civilization) VALUES (?, ?, ?)",
    [username, hashed, civilization],
    function(err) {
      if (err) {
        return res.status(400).json({ message: "Eroare: username deja folosit?" });
      }

      const userId = this.lastID;

      // aici setăm colecția inițială în funcție de civilizație
      const starterDecks = {
        1: [13, 17, 19, 23, 26, 28, 29, 30, 13, 17, 19, 23, 26, 28, 29, 30, 13, 17, 19, 23, 26, 28, 29, 30, 14, 18, 22, 24, 27, 32, 14, 18, 22, 24, 27, 32, 11, 12, 16, 20, 21, 31, 33, 36, 38, 41, 45, 46, 50, 54, 33, 36, 38, 41, 45, 46, 50, 54, 35, 37, 40, 42, 43, 47], // ex: Light cards
        2: [33, 36, 38, 41, 45, 46, 50, 54, 33, 36, 38, 41, 45, 46, 50, 54, 33, 36, 38, 41, 45, 46, 50, 54, 35, 37, 40, 42, 43, 47, 35, 37, 40, 42, 43, 47, 34, 39, 48, 51, 52, 53, 55, 56, 57, 63, 64, 70, 75, 76, 55, 56, 57, 63, 64, 70, 75, 76, 58, 61, 62, 68, 71, 72], // Water
        3: [55, 56, 57, 63, 64, 70, 75, 76, 55, 56, 57, 63, 64, 70, 75, 76, 55, 56, 57, 63, 64, 70, 75, 76, 58, 61, 62, 68, 71, 72, 58, 61, 62, 68, 71, 72, 59, 60, 65, 66, 69, 73, 78, 80, 81, 83, 84, 87, 88, 90, 78, 80, 81, 83, 84, 87, 88, 90, 77, 92, 94, 96, 97, 98], // Darkness
        4: [78, 80, 81, 83, 84, 87, 88, 90, 78, 80, 81, 83, 84, 87, 88, 90, 78, 80, 81, 83, 84, 87, 88, 90, 77, 92, 94, 96, 97, 98, 77, 92, 94, 96, 97, 98, 82, 85, 86, 91, 93, 95, 100, 101, 103, 105, 107, 108, 115, 120, 100, 101, 103, 105, 107, 108, 115, 120, 102, 104, 106, 110, 111, 112], // Fire
        5: [100, 101, 103, 105, 107, 108, 115, 120, 100, 101, 103, 105, 107, 108, 115, 120, 100, 101, 103, 105, 107, 108, 115, 120, 102, 104, 106, 110, 111, 112, 102, 104, 106, 110, 111, 112, 99, 109, 113, 114, 116, 119, 13, 17, 19, 23, 26, 28, 29, 30, 13, 17, 19, 23, 26, 28, 29, 30, 14, 18, 22, 24, 27, 32] // Nature
      };

      const cards = starterDecks[civilization] || [];
      const stmt = db.prepare(`
        INSERT INTO collections (user_id, card_id, nbCopies)
        VALUES (?, ?, 1)
        ON CONFLICT(user_id, card_id) DO UPDATE SET nbCopies = nbCopies + 1
      `);

      cards.forEach(cardId => stmt.run(userId, cardId));
      stmt.finalize();

      logAction(userId, "REGISTER", `User registered with civilization ${civilization}`);

      res.json({ message: "Cont creat cu succes!" });
    }
  );
});



// 🔹 Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get("SELECT * FROM users WHERE username = ?", [username], async (err, user) => {
    if (!user) return res.status(400).json({ message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Incorrect credentials" });

    const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: "1h" });

    // 🔹 Daily reward
    const nowUTC = new Date();
    const today = nowUTC.toISOString().split("T")[0]; // ex "2025-09-18"

    let gaveReward = false;

    const now = new Date().toISOString().split('T')[0]; // YYYY-MM-DD UTC
const lastDailyDate = user.last_daily ? user.last_daily.split('T')[0] : null;

let reward = 0;
let milestone = false;

if (lastDailyDate !== now) {
  const newDays = (user.login_days || 0) + 1;

  if (newDays % 10 === 0) {
    reward = newDays; // milestone (10, 20, 30...)
    milestone = true;
  } else {
    reward = 1; // daily normal
  }

  db.run(
    `UPDATE users SET gold_balance = gold_balance + ?, last_daily = ?, login_days = ? WHERE id = ?`,
    [reward, new Date().toISOString(), newDays, user.id]
  );

  user.gold_balance += reward;
  user.login_days = newDays;
  user.last_daily = new Date().toISOString();
}



    logAction(user.id, "LOGIN", "Successful login");
    res.json({
      message: "Login successful",
      token,
      dailyReward: gaveReward,
    });
  });
});


// Middleware pentru autentificare JWT
function authMiddleware(req, res, next) {
  const header = req.headers["authorization"];
  if (!header) return res.status(401).json({ message: "No token provided" });

  const token = header.split(" ")[1];
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.userId = decoded.userId;
    next();
  });
}

// 🔹 Get collection
app.get("/collection", authMiddleware, (req, res) => {
  db.all(
    `SELECT c.id, col.nbCopies 
     FROM cards c
     JOIN collections col ON c.id = col.card_id
     WHERE col.user_id = ?`,
    [req.userId],
    (err, rows) => {
      if (err) return res.status(500).json({ message: "Error loading collection" });
      res.json(rows);
    }
  );
});


// 🔹 Update collection (adauga sau sterge card)
app.post("/collection", authMiddleware, (req, res) => {
  const { cardId, action } = req.body;

  if (action === "ADD") {
    db.run(
      "INSERT OR IGNORE INTO collections (user_id, card_id) VALUES (?, ?)",
      [req.userId, cardId],
      (err) => {
        if (err) return res.status(500).json({ message: "Error adding card" });
        logAction(req.userId, "ADD_CARD", `Added card ID ${cardId}`);
        res.json({ message: "Card added" });
      }
    );
  } else if (action === "REMOVE") {
    db.run(
      "DELETE FROM collections WHERE user_id = ? AND card_id = ?",
      [req.userId, cardId],
      (err) => {
        if (err) return res.status(500).json({ message: "Error removing card" });
        logAction(req.userId, "REMOVE_CARD", `Removed card ID ${cardId}`);
        res.json({ message: "Card removed" });
      }
    );
  } else {
    res.status(400).json({ message: "Invalid action" });
  }
});

app.post('/buy-booster/:setCode', authMiddleware, (req, res) => {
  const userId = req.userId;
  const setCode = req.params.setCode;

  db.get('SELECT gold_balance FROM users WHERE id = ?', [userId], (err, row) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (!row || row.gold_balance < 1) return res.status(400).json({ message: 'Not enough gold' });

    generateRandomBooster(setCode, (err, booster) => {
      if (err) return res.status(500).json({ message: err.message });

      db.run('BEGIN TRANSACTION');
      const stmt = db.prepare(`
        INSERT INTO collections (user_id, card_id)
        VALUES (?, ?)
        ON CONFLICT(user_id, card_id) DO UPDATE SET nbCopies = nbCopies + 1
      `);

      booster.forEach(cardId => stmt.run(userId, cardId));
      stmt.finalize();

      db.run('UPDATE users SET gold_balance = gold_balance - 1 WHERE id = ?', [userId], (err) => {
        if (err) {
          db.run('ROLLBACK');
          return res.status(500).json({ message: 'Error updating balance' });
        }

        db.run('COMMIT', () => {
          db.get('SELECT gold_balance FROM users WHERE id = ?', [userId], (err, updatedRow) => {
            if (err) return res.status(500).json({ message: 'Database error' });

            // 🔹 Audit log
            const details = `Set: ${setCode}, Cards: [${booster.join(", ")}]`;
            logAction(userId, "BUY_BOOSTER", details);

            res.json({ cards: booster, gold_balance: updatedRow.gold_balance });
          });
        });
      });
    });
  });
});




function getRandomUnique(cards, count) {
  const result = [];
  const used = new Set();

  while (result.length < count && result.length < cards.length) {
    const randIndex = Math.floor(Math.random() * cards.length);
    if (!used.has(randIndex)) {
      used.add(randIndex);
      result.push(cards[randIndex].id);
    }
  }
  return result;
}

function generateRandomBooster(setCode, callback) {
  db.all('SELECT id, rarity FROM cards WHERE booster = ?', [setCode], (err, rows) => {
    if (err) return callback(err);

    // Grupăm după rarity numeric
    const commons   = rows.filter(c => c.rarity === 1);
    const uncommons = rows.filter(c => c.rarity === 2);
    const rares     = rows.filter(c => c.rarity === 3);
    const veryRares = rows.filter(c => c.rarity === 4 || c.rarity === 5);

    if (commons.length < 2 || uncommons.length < 2 || rares.length < 1) {
      return callback(new Error('Setul nu are suficiente cărți pentru booster.'));
    }

    // Selectăm cărțile conform regulilor
    const booster = [];
    booster.push(...getRandomUnique(commons, 2));
    booster.push(...getRandomUnique(uncommons, 2));
    booster.push(...getRandomUnique(rares, 1));

    // A șasea carte: 7/8 șanse common, 1/8 șanse very rare/super rare
    if (Math.random() < 1/8 && veryRares.length > 0) {
      booster.push(...getRandomUnique(veryRares, 1));
    } else {
      booster.push(...getRandomUnique(commons, 1));
    }

    callback(null, booster);
  });
}


app.post("/sell-cards", authMiddleware, (req, res) => {
  const userId = req.userId;
  const cardsToSell = req.body.cards; // [{ card_id, quantity }, ...]

  if (!Array.isArray(cardsToSell) || cardsToSell.length === 0) {
    return res.status(400).json({ message: "No cards provided" });
  }

  db.serialize(() => {
    db.run("BEGIN TRANSACTION");

    let totalGold = 0;
    let processed = 0;
    let errorOccurred = false;

    cardsToSell.forEach(c => {
      totalGold += c.quantity; // 1 gold per copie

      db.run(
        `UPDATE collections 
         SET nbCopies = nbCopies - ? 
         WHERE user_id = ? AND card_id = ? AND nbCopies >= ?`,
        [c.quantity, userId, c.card_id, c.quantity],
        function (err) {
          if (err || this.changes === 0) {
            errorOccurred = true;
          }

          // Dacă cartea a ajuns la 0, o ștergem din colecție
          db.run(
            `DELETE FROM collections 
             WHERE user_id = ? AND card_id = ? AND nbCopies <= 0`,
            [userId, c.card_id],
            () => {
              processed++;

              // dacă am terminat toate cărțile
              if (processed === cardsToSell.length) {
                if (errorOccurred) {
                  db.run("ROLLBACK", () => {
                    return res.status(400).json({ message: "Not enough copies to sell" });
                  });
                } else {
                  // actualizăm gold-ul
                  db.run(
                    `UPDATE users SET gold_balance = gold_balance + ? WHERE id = ?`,
                    [totalGold, userId],
                    err => {
                      if (err) {
                        db.run("ROLLBACK", () => {
                          return res.status(500).json({ message: "Error updating balance" });
                        });
                      } else {
                        db.run("COMMIT", () => {
                          return res.json({
                            message: "Sell completed",
                            addedGold: totalGold
                          });
                        });
                      }
                    }
                  );
				  
				  // 🔹 Audit log
					const details = "Cards sold: " + cardsToSell.map(c => `${c.card_id} (x${c.quantity})`).join(", ");
					logAction(userId, "SELL_CARDS", details);

                }
              }
            }
          );
        }
      );
    });
  });
});

// ================== ACCOUNT INFO ==================
app.get("/account-info", authMiddleware, (req, res) => {
  const userId = req.userId;

  db.get(
    `SELECT username, registered_at, gold_balance 
     FROM users WHERE id = ?`,
    [userId],
    (err, userRow) => {
      if (err || !userRow) {
        return res.status(500).json({ message: "User not found" });
      }

      // număr total cărți și număr unice
      db.get(
        `SELECT 
           IFNULL(SUM(nbCopies), 0) as total_cards,
           COUNT(*) as unique_cards
         FROM collections
         WHERE user_id = ?`,
        [userId],
        (err, colRow) => {
          if (err) {
            return res.status(500).json({ message: "Error loading collection stats" });
          }

          res.json({
            username: userRow.username,
            registered_at: userRow.registered_at,
            gold_balance: userRow.gold_balance,
            total_cards: colRow.total_cards,
            unique_cards: colRow.unique_cards
          });
        }
      );
    }
  );
});

app.post("/audit-logout", authMiddleware, (req, res) => {
  const userId = req.userId;
  logAction(userId, "LOGOUT", "User logged out");
  res.json({ message: "Logout logged" });
});

app.delete("/delete-account", authMiddleware, (req, res) => {
  const userId = req.userId;

  // luăm username + registered_at ca să le punem în audit
  db.get("SELECT username, registered_at FROM users WHERE id = ?", [userId], (err, user) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (!user) return res.status(404).json({ message: "User not found" });

    const details = `Username: ${user.username}, Registered at: ${user.registered_at}`;

    db.run("BEGIN TRANSACTION");

    // ștergem colecțiile userului
    db.run("DELETE FROM collections WHERE user_id = ?", [userId], (err) => {
      if (err) {
        db.run("ROLLBACK");
        return res.status(500).json({ message: "Error deleting collections" });
      }

      // ștergem userul
      db.run("DELETE FROM users WHERE id = ?", [userId], (err) => {
        if (err) {
          db.run("ROLLBACK");
          return res.status(500).json({ message: "Error deleting user" });
        }

        // logăm audit
        logAction(userId, "DELETE_ACCOUNT", details);

        db.run("COMMIT", () => {
          res.json({ message: "Account deleted successfully" });
        });
      });
    });
  });
});

app.post("/create-deck", authMiddleware, (req, res) => {
  const userId = req.userId;
  const { name, cards } = req.body;

  if (!name || !Array.isArray(cards) || cards.length === 0) {
    return res.status(400).json({ message: "Date invalide!" });
  }

  // verificăm dacă numele există deja
  db.get("SELECT id FROM decks WHERE user_id = ? AND name = ?", [userId, name], (err, row) => {
    if (err) return res.status(500).json({ message: "Eroare DB" });
    if (row) return res.status(400).json({ message: "Ai deja un pachet cu acest nume!" });

    // verificăm număr total cărți
    const totalCards = cards.reduce((sum, c) => sum + c.quantity, 0);
    if (totalCards !== 40) {
      return res.status(400).json({ message: "Pachetul trebuie să aibă exact 40 de cărți!" });
    }
	
	// adaugă înainte de INSERT în /create-deck
for (const c of cards) {
  if (c.quantity > 4) {
    return res.status(400).json({ message: `Nu poți avea mai mult de 4 copii din cartea ${c.card_id}` });
  }

  // verificăm în colecție
  const userCard = db.prepare("SELECT nbCopies FROM collections WHERE user_id = ? AND card_id = ?")
                     .get(userId, c.card_id);
  if (!userCard || c.quantity > userCard.nbCopies) {
    return res.status(400).json({ message: `Nu ai suficiente copii din cartea ${c.card_id} în colecție` });
  }
}

    db.serialize(() => {
      db.run("BEGIN TRANSACTION");

      db.run("INSERT INTO decks (user_id, name) VALUES (?, ?)", [userId, name], function (err) {
        if (err) {
          db.run("ROLLBACK");
          return res.status(500).json({ message: "Eroare la creare pachet" });
        }

        const deckId = this.lastID;
        const stmt = db.prepare("INSERT INTO deck_cards (deck_id, card_id, quantity) VALUES (?, ?, ?)");

        cards.forEach(c => {
          stmt.run(deckId, c.card_id, c.quantity);
        });

        stmt.finalize();

        // audit
        logAction(userId, "CREATE_DECK", `Deck: ${name}, Cards: ${JSON.stringify(cards)}`);

        db.run("COMMIT", () => {
          res.json({ message: "Deck creat cu succes!" });
        });
      });
    });
  });
});

// 🔹 Endpoint pentru a obține pachetele unui user
app.get("/my-decks", authMiddleware, (req, res) => {
  const userId = req.userId;

  // selectăm toate pachetele user-ului
  db.all(
    `SELECT d.id AS deck_id, d.name AS deck_name, d.created_at, 
            c.card_id, c.quantity
     FROM decks d
     LEFT JOIN deck_cards c ON d.id = c.deck_id
     WHERE d.user_id = ?`,
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ message: "Database error" });

      // reconstruim pachetele ca array de obiecte
      const decks = {};
      rows.forEach(row => {
        if (!decks[row.deck_id]) {
          decks[row.deck_id] = {
            id: row.deck_id,
            name: row.deck_name,
            created_at: row.created_at,
            cards: []
          };
        }
        if (row.card_id !== null) {
          decks[row.deck_id].cards.push({ card_id: row.card_id, quantity: row.quantity });
        }
      });

      res.json(Object.values(decks));
    }
  );
});

// 🔹 Obține detalii despre un pachet
app.get("/deck/:id", authMiddleware, (req, res) => {
  const userId = req.userId;
  const deckId = req.params.id;

  db.all(
    `SELECT d.id AS deck_id, d.name AS deck_name, d.created_at,
            c.card_id, c.quantity
     FROM decks d
     LEFT JOIN deck_cards c ON d.id = c.deck_id
     WHERE d.id = ? AND d.user_id = ?`,
    [deckId, userId],
    (err, rows) => {
      if (err) return res.status(500).json({ message: "Database error" });
      if (!rows || rows.length === 0) {
        return res.status(404).json({ message: "Deck not found" });
      }

      const deck = {
        id: rows[0].deck_id,
        name: rows[0].deck_name,
        created_at: rows[0].created_at,
        cards: []
      };

      rows.forEach(r => {
        if (r.card_id !== null) {
          deck.cards.push({ card_id: r.card_id, quantity: r.quantity });
        }
      });

      res.json(deck);
    }
  );
});

// 🔹 Update pachet
app.put("/deck/:id", authMiddleware, (req, res) => {
  const userId = req.userId;
  const deckId = req.params.id;
  const { name, cards } = req.body; // { name, cards: [{card_id, quantity}, ...] }

  if (!name || !Array.isArray(cards)) {
    return res.status(400).json({ message: "Invalid data" });
  }

  // Validări (max 4 per card, max 40 total)
  const totalCards = cards.reduce((s, c) => s + c.quantity, 0);
  if (totalCards !== 40) {
    return res.status(400).json({ message: "Deck must have exactly 40 cards" });
  }
  if (cards.some(c => c.quantity > 4)) {
    return res.status(400).json({ message: "Max 4 copies of the same card" });
  }

  db.serialize(() => {
    db.run("BEGIN TRANSACTION");

    // actualizăm numele deck-ului
    db.run(
      `UPDATE decks SET name = ? WHERE id = ? AND user_id = ?`,
      [name, deckId, userId],
      function (err) {
        if (err || this.changes === 0) {
          db.run("ROLLBACK");
          return res.status(400).json({ message: "Deck not found or no rights" });
        }

        // ștergem cărțile vechi
        db.run(`DELETE FROM deck_cards WHERE deck_id = ?`, [deckId], err => {
          if (err) {
            db.run("ROLLBACK");
            return res.status(500).json({ message: "Error clearing deck" });
          }

          // inserăm noile cărți
          const stmt = db.prepare(
            `INSERT INTO deck_cards (deck_id, card_id, quantity) VALUES (?, ?, ?)`
          );
          cards.forEach(c => stmt.run(deckId, c.card_id, c.quantity));
          stmt.finalize();

          db.run("COMMIT", () => {
            res.json({ message: "Deck updated successfully" });
          });
        });
      }
    );
  });
});


app.post("/deck", authMiddleware, (req, res) => {
  const userId = req.userId;
  const { name, cards } = req.body;

  if (!name || !Array.isArray(cards)) {
    return res.status(400).json({ message: "Nume și cărți necesare!" });
  }

  const total = cards.reduce((sum, c) => sum + c.quantity, 0);
  if (total !== 40) {
    return res.status(400).json({ message: "Deck-ul trebuie să aibă exact 40 de cărți!" });
  }

  // validare reguli: max 4 / carte și ≤ colecție
  for (let c of cards) {
    if (c.quantity > 4) {
      return res.status(400).json({ message: "Maxim 4 copii din aceeași carte!" });
    }
  }

  db.serialize(() => {
    db.run("BEGIN TRANSACTION");
    db.run(
      `INSERT INTO decks (user_id, name) VALUES (?, ?)`,
      [userId, name],
      function (err) {
        if (err) {
          db.run("ROLLBACK");
          return res.status(400).json({ message: "Numele deck-ului trebuie să fie unic!" });
        }

        const deckId = this.lastID;
        const stmt = db.prepare(
          `INSERT INTO deck_cards (deck_id, card_id, quantity) VALUES (?, ?, ?)`
        );
        cards.forEach(c => stmt.run(deckId, c.card_id, c.quantity));
        stmt.finalize();

        db.run("COMMIT", () => {
          logAction(userId, "CREATE_DECK", `Deck '${name}' creat cu ID=${deckId}`);
          res.json({ message: "Deck creat!", deckId });
        });
      }
    );
  });
});


app.delete("/delete-deck/:id", authMiddleware, (req, res) => {
  const userId = req.userId;
  const deckId = req.params.id;

  // verificăm că deck-ul aparține userului
  db.get("SELECT * FROM decks WHERE id = ? AND user_id = ?", [deckId, userId], (err, deck) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (!deck) return res.status(404).json({ message: "Deck not found" });

    db.serialize(() => {
      db.run("BEGIN TRANSACTION");

      db.run("DELETE FROM deck_cards WHERE deck_id = ?", [deckId], err => {
        if (err) {
          db.run("ROLLBACK");
          return res.status(500).json({ message: "Error deleting deck cards" });
        }

        db.run("DELETE FROM decks WHERE id = ?", [deckId], err => {
          if (err) {
            db.run("ROLLBACK");
            return res.status(500).json({ message: "Error deleting deck" });
          }

          db.run("COMMIT", err => {
            if (err) return res.status(500).json({ message: "Transaction error" });

            // audit log
            const details = `Deleted deck '${deck.name}' (ID: ${deck.id})`;
            logAction(userId, "DELETE_DECK", details);

            res.json({ message: "Deck deleted successfully" });
          });
        });
      });
    });
  });
});


// 🔹 Pornire server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

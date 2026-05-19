// frontend/src/App.tsx
import { useEffect, useCallback } from "react";
import { useGameStore } from "./ui/store/game-store";
import { northernRealmsDeck, monstersDeck } from "./data/starter-decks";
import type { Card } from "@gwent/shared";
import { Faction, Row } from "@gwent/shared";

const AI_INDEX = 1;

function App() {
  const { state, isOver, winnerId, startGame, playUnit, pass, triggerAi } = useGameStore();

  const init = useCallback(() => {
    startGame(
      "p1", "Jugador 1", Faction.NorthernRealms,
      northernRealmsDeck.leader, northernRealmsDeck.cards,
      "p2", "IA", Faction.Monsters,
      monstersDeck.leader, monstersDeck.cards,
      AI_INDEX,
    );
  }, [startGame]);

  useEffect(() => { init(); }, [init]);

  // Disparar la IA cada vez que cambia el estado
  useEffect(() => {
    if (!state || isOver) return;
    const activeIndex = state.players[0].id === state.turn.activePlayerId ? 0 : 1;
    if (activeIndex === AI_INDEX) {
      triggerAi();
    }
  }, [state, isOver, triggerAi]);

  if (!state) return <div>Cargando...</div>;

  const p1 = state.players[0];
  const p2 = state.players[1];
  const activeId = state.turn.activePlayerId;

  function getFirstRow(card: Card): Row | null {
    if (card.type === "UNIT" || card.type === "HERO") return card.rows[0] ?? null;
    return null;
  }

  return (
    <div style={{ fontFamily: "monospace", padding: 24 }}>
      <h1>Gwent — vs IA</h1>

      <p>
        <strong>Turno:</strong> {state.turn.turnNumber} |{" "}
        <strong>Fase:</strong> {state.phase} |{" "}
        <strong>Ronda:</strong> {state.currentRound.roundNumber}
      </p>

      {isOver && (
        <p style={{ color: "gold", fontSize: 20 }}>
          🏆 Partida terminada — {winnerId === "p1" ? "¡Has ganado!" : winnerId === null ? "Empate" : "Ha ganado la IA"}
        </p>
      )}

      {[p1, p2].map((p, idx) => (
        <div key={p.id} style={{
          border: `2px solid ${p.id === activeId ? "gold" : "#444"}`,
          padding: 16, marginBottom: 16, borderRadius: 8,
        }}>
          <h2>{p.name} {p.id === activeId ? "⚔️" : ""} {idx === AI_INDEX ? "🤖" : "👤"}</h2>
          <p>Vidas: {"❤️".repeat(p.lives)} | Pasado: {p.passed ? "Sí" : "No"}</p>
          <p>
            CC: {p.board.closeCombat.cards.length} |{" "}
            Dist: {p.board.rangedCombat.cards.length} |{" "}
            Asedio: {p.board.siegeCombat.cards.length}
          </p>
          <p>Mano: {p.hand.cards.length} | Mazo: {p.deck.cards.length}</p>

          {idx !== AI_INDEX && p.id === activeId && !isOver && (
            <div style={{ marginTop: 8 }}>
              <strong>Tu mano:</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
                {p.hand.cards.map((c: Card) => {
                  const row = getFirstRow(c);
                  return (
                    <button
                      key={c.id}
                      onClick={() => { if (row) playUnit(c.id, row); }}
                      disabled={!row}
                      style={{
                        padding: "4px 8px",
                        background: c.type === "HERO" ? "#8b5e3c" : row ? "#2a5298" : "#555",
                        color: "white", border: "none", borderRadius: 4,
                        cursor: row ? "pointer" : "default",
                      }}
                    >
                      {c.name}{c.type !== "LEADER" && c.power > 0 ? ` (${c.power})` : ""}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => pass()}
                style={{
                  marginTop: 12, padding: "6px 16px",
                  background: "#c0392b", color: "white",
                  border: "none", borderRadius: 4, cursor: "pointer",
                }}
              >
                Pasar ronda
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
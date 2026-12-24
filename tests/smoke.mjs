import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

// DOM ID kontrolleri
for (const id of ["mSecurity", "mQuality", "mSpeed", "mHealth", "stageCard", "hintBtn", "tutorBox", "logList"]) {
  assert.ok(html.includes(`id="${id}"`), `Eksik DOM id: ${id}`);
}

// 5 düğümün tümü ve non-spoiling rehber kontrolü
for (const node of ["auth_kvkk", "test_strategy", "db_rollout", "incident_spike", "postmortem"]) {
  assert.ok(js.includes(`${node}: {`), `Eksik senaryo düğümü: ${node}`);
}

assert.ok(!/hint:.*(A şıkkı|B şıkkı|C şıkkı|birinci seçenek)/i.test(js), "Rehber cevabı sızdırmamalı");

console.log("Smoke test passed: 8 DOM IDs, 5 branching stages, non-spoiling Socratic tutor verified.");

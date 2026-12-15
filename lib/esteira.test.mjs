import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  alturaPalcoSvh,
  escolherProjetos,
  estiloDoCard,
  indiceMaisPerto,
  progressoDoCard,
} from './esteira.ts';

const perto = (a, b) => Math.abs(a - b) < 1e-9;
const semMenosZero = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v + 0]));

test('altura do palco: 85svh por projeto mais 60, mínimo 100', () => {
  assert.equal(alturaPalcoSvh(6), 570);
  assert.equal(alturaPalcoSvh(0), 100);
});

test('escolherProjetos fica com os 8 mais recentes e conta a sobra', () => {
  const lista = Array.from({ length: 10 }, (_, i) => ({ id: i, updatedAt: `2026-12-${String(i + 1).padStart(2, "0")}T00:00:00Z` }));
  const { visiveis, sobra } = escolherProjetos(lista);
  assert.equal(visiveis.length, 8);
  assert.equal(visiveis[0].id, 9);
  assert.equal(sobra, 2);
});

test('escolherProjetos com 6 devolve os 6 sem sobra', () => {
  const lista = Array.from({ length: 6 }, (_, i) => ({ id: i, updatedAt: `2026-12-1${i}T00:00:00Z` }));
  const { visiveis, sobra } = escolherProjetos(lista);
  assert.equal(visiveis.length, 6);
  assert.equal(sobra, 0);
});

test('card na linha de foco fica inteiro', () => {
  assert.deepEqual(semMenosZero(estiloDoCard(0)), { opacidade: 1, escala: 1, deslize: 0 });
});

test('card longe da linha apaga e encolhe', () => {
  const s = estiloDoCard(1);
  assert.ok(perto(s.opacidade, 0.45), String(s.opacidade));
  assert.ok(perto(s.escala, 0.93), String(s.escala));
});

test('indiceMaisPerto pega o menor módulo', () => {
  assert.equal(indiceMaisPerto([0.4, -0.1, 0.3]), 1);
});

test('progressoDoCard inverte a janela 0.04–0.96', () => {
  assert.ok(perto(progressoDoCard(0, 6), 0.04));
  assert.ok(perto(progressoDoCard(5, 6), 0.96));
  assert.equal(progressoDoCard(0, 1), 0.5);
});

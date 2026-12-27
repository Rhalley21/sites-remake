import { test } from "node:test";
import assert from "node:assert/strict";
import { leadMessage, validPhone, waLink } from "../lib/whatsapp.ts";

test("link usa só dígitos e codifica o texto", () => {
  const url = new URL(waLink("+55 (86) 99999-0000", "Olá & tudo?\nsim #1"));
  assert.equal(url.pathname, "/5586999990000");
  assert.equal(url.searchParams.get("text"), "Olá & tudo?\nsim #1");
});

test("telefone com DDD é aceito; incompleto não", () => {
  assert.ok(validPhone("(86) 99999-0000"));
  assert.ok(!validPhone("99999"));
  assert.ok(!validPhone("abc"));
});

test("site vazio vira 'ainda não tenho'", () => {
  const msg = leadMessage({ name: " Ana ", company: "X", phone: "86999990000", site: " ", message: "m" });
  assert.match(msg, /Nome: Ana\n/);
  assert.match(msg, /Site atual: ainda não tenho/);
});

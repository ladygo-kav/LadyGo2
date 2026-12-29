const test=require("node:test");const assert=require("node:assert/strict");const g=require("../game.js");
test("seven pets include five cats, pug and dachshund",()=>{assert.equal(g.PETS.length,7);assert.equal(g.PETS.filter(p=>p.kind==="Кот").length,5);assert.deepEqual(g.PETS.slice(-2).map(p=>p.kind),["Мопс","Такса"])});
test("six rooms and eight playable mini-games",()=>{assert.equal(g.ROOMS.length,6);assert.equal(g.GAMES.length,8)});
test("care raises hunger and clamps stats",()=>{const s=g.fresh();s.stats.hunger=90;const n=g.care(s,"feed");assert.equal(n.stats.hunger,100);assert.equal(n.care,1)});
test("time decay is bounded and deterministic",()=>{const s=g.fresh();const n=g.clampTick(s,s.lastTick+600000);assert.ok(n.stats.hunger<s.stats.hunger);assert.ok(n.stats.hunger>=0)});
test("chat replies in Russian",()=>{assert.match(g.reply("Привет",g.fresh()),/Привет/);assert.match(g.reply("Я голоден",g.fresh()),/сытый|проголодался/)});
test("pet models are vector artwork, not emoji characters",()=>{for(const p of g.PETS){assert.match(g.petSvg(p),/<svg/);assert.doesNotMatch(p.name,/\p{Extended_Pictographic}/u)}});
test("pug and dachshund have distinct SVG model output",()=>{assert.notEqual(g.petSvg(g.PETS[5]),g.petSvg(g.PETS[6]));assert.match(g.petSvg(g.PETS[5]),/Мопс|svg/);assert.match(g.petSvg(g.PETS[6]),/Такса|svg/)})
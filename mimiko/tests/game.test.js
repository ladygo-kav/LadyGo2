const test=require("node:test");const assert=require("node:assert/strict");const g=require("../game.js");
test("exactly seven pets: five cats, pug and dachshund",()=>{assert.equal(g.PETS.length,7);assert.equal(g.PETS.filter(p=>p.kind==="Кот").length,5);assert.deepEqual(g.PETS.slice(-2).map(p=>p.kind),["Мопс","Такса"])});
test("six rooms and eight minigames",()=>{assert.equal(g.ROOMS.length,6);assert.equal(g.GAMES.length,8)});
test("care raises hunger and clamps stats",()=>{const s=g.fresh();s.stats.hunger=90;const n=g.care(s,"feed");assert.equal(n.stats.hunger,100);assert.equal(n.care,1)});
test("time decay is bounded and deterministic",()=>{const s=g.fresh();const n=g.clampTick(s,s.lastTick+600000);assert.ok(n.stats.hunger<s.stats.hunger);assert.ok(n.stats.hunger>=0)});
test("chat replies in Russian",()=>{assert.match(g.reply("Привет",g.fresh()),/Привет/);assert.match(g.reply("Я голоден",g.fresh()),/сытый|проголодался/)});

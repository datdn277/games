const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');
const {levels,start,matches,progress,tap,waterSigns} = runInNewContext(
  readFileSync(join(__dirname,'..','levels.js'),'utf8')+'\nriverGame'
);

test('Mũi tên giảm dần rồi chỉ hiện khi gợi ý, không làm đổi đáp án',()=>{
  const bends=Array.from(levels,(_,i)=>start(i)).filter(level=>level.bend);
  assert.deepEqual(Array.from(bends,level=>waterSigns(level,false).length),[3,1,0,0,0,0]);
  for (const level of bends) {
    const normal=[...waterSigns(level,false)];
    const before=progress(level);
    const hint=[...waterSigns(level,true)];
    assert.deepEqual(hint,Array.from({length:level.fish.length+1},(_,i)=>i));
    assert.ok(normal.every(i=>hint.includes(i)));
    assert.deepEqual([...waterSigns(level,false)],normal);
    assert.deepEqual(progress(level),before);
  }
});

test('Đổi chiều nước hoặc quay đầu cá làm đổi quan hệ xuôi, ngược',()=>{
  for (const current of [-1,1]) for (const face of [-1,1]) {
    const state = {fish:[face],downstream:true,current};
    const down = matches(state,0);
    assert.equal(down,face===current);
    state.current *= -1;
    assert.notEqual(matches(state,0),down);
    state.fish[0] *= -1;
    assert.equal(matches(state,0),down);
    state.downstream = false;
    assert.notEqual(matches(state,0),down);
  }
});

test('Giữ nguyên đàn cá, chỉ đảo dòng nước ở sông thẳng và sông cong',()=>{
  for (const index of [0,2,6,8]) {
    const a = start(index), b = start(index+1,{from:a});
    assert.deepEqual(a.positions,b.positions);
    assert.equal(a.bend,b.bend);
    assert.deepEqual(a.fish,b.fish);
    assert.equal(a.current,-b.current);
    assert.equal(a.downstream,b.downstream);
    a.fish.forEach((_,i)=>assert.notEqual(matches(a,i),matches(b,i)));
  }
});

// Seeded draws make a failing sequence reproducible.
function generator(seed) {
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
}

test('Chơi lại đổi vị trí, hướng bơi và bộ đáp án theo cả vị trí lẫn màu cá',()=>{
  const random=generator(42);
  for (let index=0;index<levels.length;index++) {
    let previous;
    const flows=new Set();
    const seenColors=new Set();
    for (let trial=0;trial<150;trial++) {
      const game=start(index,{previous,random});
      const {positions,fish,current,count,aligned}=game;
      assert.equal(fish.length,count);
      assert.equal(positions.length,count);
      assert.equal(new Set(positions.map(p=>p.color)).size,count);
      assert.ok(positions.every(p=>p.color>=0 && p.color<6 && Math.abs(p.x)<=1 && Math.abs(p.y)<=1));
      assert.ok(fish.every(dir=>dir===1 || dir===-1));
      assert.ok(current===1 || current===-1);
      const answer=g=>g.fish.map(dir=>(dir===g.current)===g.downstream);
      const colors=g=>g.positions.filter((_,i)=>answer(g)[i]).map(p=>p.color).sort();
      assert.equal(colors(game).length,aligned);
      assert.ok(aligned>=2 && count-aligned>=2);
      if (previous) {
        assert.notDeepEqual(fish,previous.fish);
        assert.notDeepEqual(answer(game),answer(previous));
        assert.notDeepEqual(colors(game),colors(previous));
        assert.notDeepEqual(positions.map(p=>p.x),previous.positions.map(p=>p.x));
      }
      positions.forEach(p=>seenColors.add(p.color));
      flows.add(current);
      previous=game;
    }
    assert.equal(seenColors.size,6);
    assert.equal(flows.size,2);
  }
});

test('Xáo lại cả khi số ngẫu nhiên trùng nhau, không cần bốc lại nhiều lần',()=>{
  const random=()=>0;
  for(let index=0;index<levels.length;index++){
    const previous=start(index,{random});
    const replay=start(index,{previous,random});
    assert.notDeepEqual(previous.fish,replay.fish);
    assert.notEqual(previous.positions,replay.positions);
  }
});

test('Chọn sai hoặc chọn lại cùng một chú cá không làm tăng điểm',()=>{
  for (const [index,level] of levels.entries()) {
    if (level.turn) continue;
    const game = start(index);
    let found=0;
    for (let i=0;i<game.fish.length;i++) {
      const correct = game.fish[i]===(game.downstream?game.current:-game.current);
      if (correct) found++;
      for (let repeat=0;repeat<2;repeat++) {
        assert.equal(tap(game,i),correct);
        assert.deepEqual([...progress(game)],[found,level.aligned]);
      }
    }
    assert.equal(progress(start(index))[0],0);
  }
});

test('Mọi cách quay cá đều giải được và chỉ thắng khi cả đàn đúng hướng',()=>{
  for (const [index,level] of levels.entries()) {
    if (!level.turn) continue;
    const n=level.count;
    for (const current of [-1,1]) {
      const target=level.downstream?current:-current;
      for (let mask=0;mask<2**n;mask++) {
        const game=start(index);
        game.current=current;
        game.fish=game.fish.map((_,i)=>mask & (1<<i)?1:-1);
        const count=game.fish.filter(dir=>dir===target).length;
        assert.deepEqual([...progress(game)],[count,n]);
        game.fish.forEach((dir,i)=>{if (dir!==target) tap(game,i)});
        assert.deepEqual([...progress(game)],[n,n]);
      }
    }
    assert.notEqual(progress(start(index))[0],n);
  }
});

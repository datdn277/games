const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');

const source = readFileSync(join(__dirname, '..', 'levels.js'), 'utf8');
const levels = structuredClone(runInNewContext(source + '\nlevels'));

test('Màn 1 khớp vị trí, mũi tên và số món ăn trong đề', () => {
  const {start, foods, questions} = levels[0];
  assert.equal(start,14);
  assert.deepEqual(foods,[7,10,0,25,17,30]);
  assert.deepEqual(questions.map(q=>q.route),['LLDDR','UURRD','DDDLL','LLUR']);
  assert.deepEqual(questions.map(q=>q.answer+1),[4,2,6,1]);
});

test('Mỗi đường đi ở trong lưới và dẫn đến đúng một món', () => {
  assert.equal(levels.length,12);
  for (const {start, foods, questions} of levels) {
    assert.equal(foods.length,6);
    assert.equal(new Set([start,...foods]).size,7);
    assert.ok([start,...foods].every(n=>Number.isInteger(n) && n>=0 && n<36));
    assert.equal(questions.length,4);
    assert.equal(new Set(questions.map(q=>q.answer)).size,4);
    for (const {path,route,answer} of questions) {
      assert.equal(path[0],start);
      assert.equal(path.at(-1),foods[answer]);
      assert.equal(path.length,route.length+1);
      assert.equal(new Set(path).size,path.length);
      for (let i=0;i<route.length;i++) {
        const a=path[i], b=path[i+1];
        assert.ok(b>=0 && b<36);
        assert.equal(b-a,{U:-6,D:6,L:-1,R:1}[route[i]]);
        assert.ok(Math.abs(a%6-b%6)<=1);
      }
    }
  }
});

test('Gấu đi được mọi hướng trong bàn và không đi vòng qua mép', () => {
  const neighbor = runInNewContext(source+'\nneighbor');
  for(let i=0;i<36;i++) {
    assert.equal(neighbor(i,'L'), i%6===0 ? null : i-1);
    assert.equal(neighbor(i,'R'), i%6===5 ? null : i+1);
    assert.equal(neighbor(i,'U'), i<6 ? null : i-6);
    assert.equal(neighbor(i,'D'), i>=30 ? null : i+6);
  }
});

test('Mỗi màn có chủ đề riêng với sáu hình và đủ đáp án theo chủ đề', () => {
  const data = readFileSync(join(__dirname, '..', 'themes.js'), 'utf8');
  const themes = runInNewContext(data + '\nthemes');
  assert.equal(themes.length,levels.length);
  assert.equal(new Set(themes.map(t=>t.name)).size,levels.length);
  const pictures = new Set();
  for (const [i,theme] of themes.entries()) {
    assert.equal(theme.items.length,levels[i].foods.length);
    assert.equal(new Set(theme.items.map(([,name])=>name)).size,6);
    assert.ok(theme.items[theme.cover]);
    for (const [id,name] of theme.items) {
      assert.ok(name && !pictures.has(id),id);
      pictures.add(id);
      const svg = readFileSync(join(__dirname,'..','art',id+'.svg'),'utf8');
      assert.match(svg,/<svg\b/);
    }
    for (const {answer} of levels[i].questions) assert.ok(theme.items[answer]);
  }
});

const {randomLevel, restoreLevel} = runInNewContext(source+'\n({randomLevel, restoreLevel})');

test('Chơi lại đổi cả sáu ô, bốn đường đi và từng đáp án, giữ số bước', () => {
  let seed = 42;
  const next = () => (seed = (seed*16807)%2147483647)/2147483647;
  for (const base of levels) {
    let previous = base;
    for (let n=0; n<100; n++) {
      const round = randomLevel(previous, next);
      const {start,foods,questions} = round;
      assert.equal(start,base.start);
      assert.equal(foods.length,6);
      assert.equal(new Set([start,...foods]).size,7);
      assert.ok(foods.every(c=>Number.isInteger(c) && c>=0 && c<36 && !previous.foods.includes(c)));
      assert.equal(questions.length,4);
      assert.equal(new Set(questions.map(q=>q.answer)).size,4);
      questions.forEach(({path,route,answer},i)=>{
        assert.ok(!previous.questions.some(q=>q.route===route));
        assert.notEqual(answer,previous.questions[i].answer);
        assert.equal(route.length,base.questions[i].route.length);
        assert.ok(new Set(route).size>=2);
        assert.equal(new Set(path).size,route.length+1);
        assert.equal(path[0],start);
        assert.equal(path.at(-1),foods[answer]);
        for (let j=0;j<route.length;j++) {
          assert.ok(!foods.includes(path[j]));
          assert.equal(path[j+1]-path[j],{L:-1,R:1,U:-6,D:6}[route[j]]);
          assert.ok(path[j+1]>=0 && path[j+1]<36);
          assert.ok(Math.abs(path[j+1]%6-path[j]%6)<=1);
        }
      });
      previous = round;
    }
  }
});

test('Có thể tiếp tục đúng bàn đã lưu hoặc quay về đề gốc nếu dữ liệu bị lỗi', () => {
  const base = levels[0];
  const round = randomLevel(base,()=>0);
  const saved = {foods:round.foods, routes:round.questions.map(q=>q.route)};
  assert.deepEqual(structuredClone(restoreLevel(base,structuredClone(saved))),structuredClone(round));
  assert.equal(restoreLevel(base),base);
  assert.equal(restoreLevel(base,{...saved,foods:Array(6).fill(0)}),base);
  assert.equal(restoreLevel(base,{...saved,routes:['LLLLL',...saved.routes.slice(1)]}),base);
  assert.equal(restoreLevel(base,{...saved,routes:['<img>',...saved.routes.slice(1)]}),base);
});

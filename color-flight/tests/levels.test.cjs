const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');
const {levels,blank,translate,trace,describe,clue,colors} = runInNewContext(
  readFileSync(join(__dirname,'..','levels.js'),'utf8')+'\nflight'
);

test('Màn đầu khớp hình mẫu và dịch cả năm ô lên một hàng', () => {
  const {tiles,path} = levels[0];
  assert.equal(tiles.join(''),'..... .r.b. ..y.. .g.p. .....'.replaceAll(' ',''));
  assert.equal(translate(tiles,path).join(''),'.r.b. ..y.. .g.p. ..... .....'.replaceAll(' ',''));
});

test('Mỗi ô cùng dịch một đoạn, giữ màu và không làm thay đổi hình mẫu', () => {
  assert.equal(levels.length,12);
  for (const {tiles,path} of levels) {
    const before = tiles.join('');
    assert.equal(tiles.length,25);
    const dx = [...path].reduce((v,d) => v + (d === 'r') - (d === 'l'),0);
    const dy = [...path].reduce((v,d) => v + (d === 'd') - (d === 'u'),0);
    const result = translate(tiles,path);
    assert.ok(result && (dx || dy));
    assert.equal(tiles.join(''),before);
    assert.deepEqual(result.slice().sort(),tiles.slice().sort());
    tiles.forEach((color,i) => {
      if (color === '.') return;
      assert.ok(colors[color]);
      assert.equal(result[i + dy*5 + dx],color);
      assert.equal(trace(i,path).length,path.length+1);
    });
  }
});

test('Các ô sát biên không đi vòng sang hàng khác hoặc bị cắt mất', () => {
  for (const [i,d] of [[4,'r'],[5,'l'],[3,'u'],[22,'d'],[12,'rrrl']]) {
    const tiles = blank();
    tiles[i]='b';
    assert.equal(translate(tiles,d),null);
    assert.equal(trace(i,d),null);
  }
  assert.deepEqual([...describe('rruu')],['sang phải 2 ô','lên 2 ô']);
});

test('Gợi ý từng ô, kể cả khi tô nhầm màu hoặc thừa ô', () => {
  for (const puzzle of levels) {
    const paint = blank().fill('b');
    const solution = translate(puzzle.tiles,puzzle.path);
    let count = 0;
    for (let tip; (tip = clue(puzzle,paint,'g')); ) {
      assert.ok(++count <= 25);
      if (tip.extra !== undefined) {
        assert.equal(solution[tip.extra],'.');
        paint[tip.extra]='.';
      } else {
        const dest = tip.route.at(-1);
        assert.equal(tip.color,puzzle.tiles[tip.route[0]]);
        assert.equal(tip.color,solution[dest]);
        assert.notEqual(tip.color,paint[dest]);
        paint[dest]=tip.color;
      }
    }
    assert.deepEqual(paint,solution);
  }
});

test('Gợi ý ưu tiên đúng ô trẻ chọn trong nhóm cùng màu', () => {
  const puzzle = levels[2], painted = blank();
  const tip = clue(puzzle,painted,'y',12);
  assert.deepEqual([...tip.route],[12,13]);
  painted[13]='y';
  assert.deepEqual([...clue(puzzle,painted,'y',12).route],[11,12]);
});

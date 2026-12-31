const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {runInNewContext}=require('node:vm');
const routes=runInNewContext(readFileSync(join(__dirname,'..','levels.js'),'utf8')+'\nroutes');
const {levels,paths,base,shortcuts,groups,hint}=routes;

test('Màn đầu khớp cả ba đường trong đề',()=>{
  assert.deepEqual([...paths(levels[0][1])].sort(),['habs','hefs','hms']);
});
test('Mỗi đoạn đều dùng được. Nhóm theo nơi đến đầu tiên không bỏ sót hay đếm trùng',()=>{
  const counts=[[1,1,1],[2,1],[1,1,2],[2,2],[3,3],[3,3,2]];
  for(const [index,[,edges]] of levels.entries()){
    const all=paths(edges);
    assert.equal(new Set(all).size,all.length);
    for(const edge of edges) assert.ok(all.some(p=>p.includes(edge)));
    const byStop=groups(all);
    assert.deepEqual([...byStop.values()].map(list=>list.length),counts[index]);
    for(const [id,list] of byStop) assert.ok(list.every(p=>p[1]===id));
  }
});
test('Kết hợp lối vào và lối ra trong mọi bản đồ tự tạo',()=>{
  for(let mask=0;mask<2**shortcuts.length;mask++){
    const chosen=shortcuts.filter((_,i)=>mask & (1<<i));
    const countIn=chosen.filter(e=>e.endsWith('m')).length;
    const countOut=chosen.length-countIn;
    const all=paths([...base,...chosen]);
    assert.equal(all.length,2+countIn*countOut);
    assert.ok(all.length<=8);
  }
});
test('Gợi ý luôn dẫn đến một đường mới, kể cả khi các đoạn đều đã đi qua',()=>{
  for(const [,edges] of levels){
    const all=paths(edges);
    for(let mask=0;mask<2**all.length;mask++){
      const found=all.filter((_,i)=>mask & (1<<i));
      const remaining=all.filter(p=>!found.includes(p));
      for(const p of all) for(let i=1;i<=p.length;i++){
        const prefix=p.slice(0,i);
        const next=hint(all,found,prefix);
        if(!remaining.length) assert.equal(next,null);
        else {
          assert.ok(remaining.some(other=>other.startsWith(next)));
          assert.ok(prefix.startsWith(next.slice(0,-1)));
          if(remaining.some(other=>other.startsWith(prefix)) && !prefix.endsWith('s')){
            assert.equal(next.slice(0,-1),prefix);
          }
        }
      }
    }
  }
});

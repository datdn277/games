// +1 follows the river path, -1 goes back along it, even where the path turns left.
const riverGame = (() => {
  // aligned is the number already swimming in the requested direction.
  const levels = [
    {count:5, aligned:3, downstream:true, reverseNext:true},
    {count:5, aligned:2, downstream:true},
    {count:6, aligned:3, downstream:false, reverseNext:true},
    {count:6, aligned:3, downstream:false},
    {count:5, aligned:2, downstream:true, turn:true},
    {count:6, aligned:2, downstream:false, turn:true},
    {count:5, aligned:3, downstream:true, bend:'loop', signs:[1,2,4], reverseNext:true},
    {count:5, aligned:2, downstream:true, bend:'loop', signs:[3]},
    {count:6, aligned:3, downstream:false, bend:'snake', reverseNext:true},
    {count:6, aligned:3, downstream:false, bend:'snake'},
    {count:5, aligned:2, downstream:true, turn:true, bend:'cove'},
    {count:6, aligned:2, downstream:false, turn:true, bend:'rapids'}
  ];

  function shuffle(items, random) {
    for (let i=items.length-1; i>0; i--) {
      const j=Math.floor(random()*(i+1));
      [items[i],items[j]]=[items[j],items[i]];
    }
    return items;
  }

  function start(index, {previous, from, random=Math.random}={}) {
    const level=levels[index];
    const state={...level,index,found:[]};
    // Only an explicit continuation of a prediction exercise reuses the shoal.
    if (from?.reverseNext && index===from.index+1) {
      return {...state,current:-from.current,fish:[...from.fish],positions:from.positions};
    }

    const current=random()<.5 ? -1 : 1;
    const target=level.downstream ? current : -current;
    const fish=shuffle(Array.from({length:level.count},(_,i)=>i<level.aligned?target:-target),random);
    const palette=shuffle([0,1,2,3,4,5],random);
    if (previous) {
      // A reversed current can otherwise recreate the same answers with every
      // fish flipped. Swap a pair instead of retrying until a draw succeeds.
      if (fish.every((dir,i)=>dir===previous.fish[i]) ||
          fish.every((dir,i)=>dir===-previous.fish[i])) {
        const i=Math.floor(random()*fish.length);
        const j=fish.findIndex(dir=>dir!==fish[i]);
        [fish[i],fish[j]]=[fish[j],fish[i]];
      }
      const oldColors=previous.positions.filter((_,i)=>matches(previous,i)).map(p=>p.color);
      if (fish.every((dir,i)=>(dir===target)===oldColors.includes(palette[i]))) {
        const i=fish.indexOf(target), j=fish.indexOf(-target);
        [palette[i],palette[j]]=[palette[j],palette[i]];
      }
    }
    // Sample offsets once. The renderer scales them to the available space.
    const positions=fish.map((_,i)=>({color:palette[i],x:random()*2-1,y:random()*2-1}));
    return {...state,current,fish,positions};
  }
  function matches(state, i) {
    return (state.fish[i] === state.current) === state.downstream;
  }
  // Signs sit in the gaps before, between and after the fish on a bend.
  function waterSigns(state,hint) {
    if (hint) return Array.from({length:state.fish.length+1},(_,i)=>i);
    return state.signs || [];
  }
  function progress(state) {
    const correct = state.fish.filter((_,i) => matches(state,i)).length;
    return state.turn ? [correct, state.fish.length] : [state.found.length, correct];
  }
  function tap(state, i) {
    if (state.turn) state.fish[i] *= -1;
    const correct = matches(state,i);
    if (!state.turn && correct && !state.found.includes(i)) state.found.push(i);
    return correct;
  }
  return {levels, start, matches, progress, tap, waterSigns};
})();

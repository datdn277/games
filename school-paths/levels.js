const routes = (() => {
  const places = {
    h: ['Nhà', 'house'], s: ['Trường học','school'],
    a: ['Cửa hàng','shop'], b: ['Công viên','park'],
    m: ['Thư viện','library'], c: ['Thư viện','library'], d: ['Thư viện','library'],
    e: ['Quán cà phê','cafe'], f: ['Rạp chiếu phim','cinema']
  };
  const base = 'ha he ab ef bs fs'.split(' ');
  const shortcuts = ['am','em','hm','mb','mf'];
  const levels = [
    ['Ba ngả đường', [...base,'hm','ms']],
    ['Một ngã rẽ', [...base,'ad','ds']],
    ['Chung đoạn cuối', [...base,'hc','cb','cf']],
    ['Hẹn ở thư viện', 'ha he am em mb mf bs fs'.split(' ')],
    ['Những lối tắt', [...base,'am','em','mb','mf']],
    ['Phố đông vui', [...base,...shortcuts]]
  ];
  function paths(edges, prefix='h') {
    if (prefix.endsWith('s')) return [prefix];
    return edges.filter(edge => prefix.endsWith(edge[0]))
      .flatMap(edge => paths(edges, prefix+edge[1]));
  }
  function groups(all) {
    const common = [...all[0]].findIndex((id,i) => all.some(p=>p[i]!==id));
    const byStop = new Map();
    for (const path of all) {
      const id = path[common];
      if (!byStop.has(id)) byStop.set(id, []);
      byStop.get(id).push(path);
    }
    return byStop;
  }
  // Prefer a new completion of the current route. Otherwise backtrack just
  // far enough to reach a choice that still leads to an unexplored route.
  function hint(all, found, route) {
    const unseen = all.filter(p=>!found.includes(p));
    if (!unseen.length) return null;
    while (!unseen.some(p=>p.startsWith(route))) route = route.slice(0,-1);
    return unseen.find(p=>p.startsWith(route)).slice(0,route.length+1);
  }
  return {places,levels,paths,groups,hint,base,shortcuts};
})();

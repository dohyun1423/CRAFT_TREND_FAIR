// Sample the open aisles at six floor-plan units per cell.
function makeRouter(booths) {
  const width = 239, height = 122, size = width * height;
  const point = index => [42 + index % width * 6, 123 + Math.floor(index / width) * 6];
  const blocked = new Uint8Array(size);
  for (const {rect:[x,y,w,h]} of booths) {
    for (let row = 0; row < height; row++) {
      const cy = 123 + row * 6;
      if (cy < y - 4 || cy > y + h + 4) continue;
      for (let col = 0; col < width; col++) {
        const cx = 42 + col * 6;
        if (cx >= x - 4 && cx <= x + w + 4) blocked[row * width + col] = 1;
      }
    }
  }

  const stops = new Map([['left',size - width + 58],['right',size - width + 175]]);
  // Keep just the distances between stops. Rebuild predecessor paths for the chosen route.
  const queue = new Uint16Array(size);
  const distance = new Int16Array(size);
  const previous = new Int16Array(size);
  function flood(origin, target) {
    distance.fill(-1);
    distance[origin] = 0;
    queue[0] = origin;
    let tail = 1;
    for (let head = 0; head < tail; head++) {
      const cell = queue[head];
      if (cell === target) return;
      for (const next of [cell - width, cell + width, cell - 1, cell + 1]) {
        if (distance[next] !== -1 || blocked[next]) continue;
        if (Math.abs(next % width - cell % width) > 1) continue;
        distance[next] = distance[cell] + 1;
        previous[next] = cell;
        queue[tail++] = next;
      }
    }
  }
  flood(stops.get('left'));
  for (const {no,rect:[x,y,w,h]} of booths) {
    let best = Infinity;
    for (let cell = 0; cell < size; cell++) {
      if (distance[cell] < 0) continue;
      const [cx,cy] = point(cell);
      const dx = Math.abs(cx - x - w / 2);
      const dy = Math.abs(cy - y - h / 2);
      if (dx > w / 2 + 20 || dy > h / 2 + 20) continue;
      const cost = Math.max(0,dx-w/2) + Math.max(0,dy-h/2) + (dx+dy)*0.15;
      if (cost < best) {
        best = cost;
        stops.set(no,cell);
      }
    }
    if (!stops.has(no)) throw Error('통로 연결 확인 필요 ' + no);
  }

  const cache = new Map();
  function between(a,b) {
    if (!cache.has(a)) {
      flood(stops.get(a));
      cache.set(a,new Map(Array.from(stops, ([key,cell]) => [key,distance[cell]])));
    }
    return cache.get(a).get(b);
  }
  function orderFrom(door, selected) {
    const pending = new Set(selected);
    const order = [door];
    while (pending.size) {
      const last = order.at(-1);
      let nearest;
      for (const no of pending) {
        if (!nearest || between(last,no) < between(last,nearest)) nearest = no;
      }
      order.push(nearest);
      pending.delete(nearest);
    }
    // Reverse segments when doing so shortens the open walk from the entrance.
    for (let pass = 0; pass < 6; pass++) {
      let improved = false;
      for (let i=1; i<order.length-1; i++) {
        for (let j=i+1; j<order.length; j++) {
          const a=order[i-1], b=order[i], c=order[j], d=order[j+1];
          const oldCost = between(a,b) + (d ? between(c,d) : 0);
          const newCost = between(a,c) + (d ? between(b,d) : 0);
          if (newCost < oldCost) {
            order.splice(i,j-i+1,...order.slice(i,j+1).reverse());
            improved = true;
          }
        }
      }
      if (!improved) break;
    }
    const length = order.slice(1).reduce((sum,no,i) => sum + between(order[i],no),0);
    return {order,length};
  }
  return function route(selected,start) {
    const doors = start === 'auto' ? ['left','right'] : [start];
    const {order} = doors.map(d => orderFrom(d,selected)).sort((a,b)=>a.length-b.length)[0];
    const line = [point(stops.get(order[0]))];
    for (let i=1; i<order.length; i++) {
      const origin = stops.get(order[i-1]);
      let cell = stops.get(order[i]);
      flood(origin,cell);
      const leg = [];
      while (cell !== origin) {
        leg.push(point(cell));
        cell = previous[cell];
      }
      line.push(...leg.reverse());
    }
    return {door:order[0],order:order.slice(1),line};
  };
}

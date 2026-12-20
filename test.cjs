// Dependency-free smoke tests for Night Relay. Run: node test.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
const fakeElement=()=>({style:{},classList:{toggle(){},add(){},remove(){}},setAttribute(){},addEventListener(){},getBoundingClientRect(){return {width:1000,height:650}},getContext(){return {setTransform(){}}}});
const elems={},data={};const sandbox={document:{getElementById(id){return elems[id]??=fakeElement()},querySelectorAll(){return []},addEventListener(){}},window:{addEventListener(){}},ResizeObserver:class{observe(){}},devicePixelRatio:1,requestAnimationFrame(){},localStorage:{getItem(k){return data[k]},setItem(k,v){data[k]=v}},console,Math,Set,Number,Infinity};
vm.createContext(sandbox);vm.runInContext(source,sandbox);const run=s=>vm.runInContext(s,sandbox);
assert.equal(run('state'),'menu');run('start()');assert.equal(run('state'),'running');assert.equal(run('game.speed'),92);
run('lane(-1);lane(-1)');assert.equal(run('game.lane'),0);run('lane(1);lane(1);lane(1)');assert.equal(run('game.lane'),2);
run('keys.add("boost");tick(.04)');assert.ok(run('game.energy')<60);run('keys.clear(); pause()');assert.equal(run('state'),'paused');run('pause()');assert.equal(run('state'),'running');
run('game.objects=[{z:game.distance+20,lane:1,type:"cell",hit:false}];game.lane=1;game.lanePos=0;game.spawn=1e9;tick(.001)');assert.equal(run('game.relays'),1);assert.equal(run('game.combo'),2);assert.ok(run('game.score')>=100);
run('game.objects=[{z:game.distance+20,lane:1,type:"barrier",hit:false}];tick(.001)');assert.equal(run('game.hull'),76);assert.equal(run('game.combo'),1);
run('game.elapsed=74.999;tick(.01)');assert.equal(run('state'),'ended');assert.equal(JSON.parse(data["night-relay-records-v1"]).dispatch.runs,1);
run('selectMode("zen");start()');assert.equal(run('selected'),'zen');assert.ok(run('game.objects.every(o=>o.type==="cell")'));run('game.elapsed=100;tick(.01)');assert.equal(run('state'),'running');
console.log('PASS: start, lane bounds, boost, pause/resume, pickups, collision, timed completion, persisted record, hazard-free cruise');

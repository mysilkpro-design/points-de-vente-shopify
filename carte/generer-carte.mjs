import fs from 'fs';import {feature} from 'topojson-client';import {geoConicConformal,geoMercator,geoPath,geoArea} from 'd3-geo';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));
const fr=feature(w,w.objects.countries).features.find(f=>f.properties.name==='France');
const polys=fr.geometry.coordinates;
const box=(p)=>{const xs=p[0].map(c=>c[0]),ys=p[0].map(c=>c[1]);return[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]};
const pick=(a,b,c,d)=>({type:'Feature',geometry:{type:'MultiPolygon',coordinates:polys.filter(p=>{const q=box(p);return q[0]>a&&q[1]>b&&q[2]<c&&q[3]<d})}});
const metro=pick(-6,41,10,52),reu=pick(55,-22,56,-20);
console.log(metro.geometry.coordinates.length,reu.geometry.coordinates.length);
const pm=geoConicConformal().parallels([44,49]).rotate([-3,0]).fitExtent([[10,10],[590,590]],metro);
const pr=geoMercator().fitExtent([[30,552],[140,630]],reu);
const r=(d)=>d.replace(/\d+\.\d+/g,n=>(+n).toFixed(1));
const simp=(proj,f,t)=>f.geometry.coordinates.map(p=>{let o=[],l;for(const c of p[0]){const q=proj(c);if(!l||Math.hypot(q[0]-l[0],q[1]-l[1])>t){o.push(q);l=q}}return o.length>3?'M'+o.map(q=>q.map(v=>v.toFixed(0)).join(',')).join('L')+'Z':''}).join('');
const out={metro:simp(pm,metro,9),reu:simp(pr,reu,5),pts:{lyon:pm([4.858,45.7607]),valence:pm([4.894,44.9275]),marseille:pm([5.388,43.271]),reunion:pr([55.26,-21.036])},paris:pm([2.35,48.86]),b:geoPath(pm).bounds(metro)};
fs.writeFileSync('carte.json',JSON.stringify(out));console.log(out.metro.length,out.reu.length,out.pts,out.paris,out.b)

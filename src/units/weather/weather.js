// 理科：気象とその変化（中2）
{
const RC='#cf2438',BL='#1f6fd0',GR='#1f8a4c',GY='#6b7d88',OR='#e0782a',f1=v=>v.toFixed(1);
const tx=(x,y,s,c=INK,z=17,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" style="fill:${c};font-size:${z}px;font-weight:900;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${s}</text>`;
const ln=(x1,y1,x2,y2,c,w=3,e='')=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`;
const DA='stroke-dasharray="6 6"';
const card=(f='#f3f8fa')=>`<rect width="620" height="450" rx="18" fill="${f}"/>`,hit=(h,r=30)=>`<circle id="${h}" r="${r}" fill="transparent" class="grab"/>`,at=(h,x,y)=>{$(h).setAttribute('cx',f1(x));$(h).setAttribute('cy',f1(y))};
const cellsV=(id,a)=>put(id,a.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''));
const btns=(id,L,get,set)=>{$(id).innerHTML=L.map(([k,n])=>`<button data-k="${k}">${n}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};return()=>$(id).querySelectorAll('button').forEach(b=>press(b,b.dataset.k===get()))};
// 指で動かせる向きを示す三角（h：左右、v：上下）
const tri=(x,y,d,c=INK,g=17)=>d==='h'?`<path d="M${f1(x-g)} ${f1(y-7)}v14l-10 -7ZM${f1(x+g)} ${f1(y-7)}v14l10 -7Z" fill="${c}" stroke="#fff" stroke-width="2" paint-order="stroke"/>`:`<path d="M${f1(x-7)} ${f1(y-g)}h14l-7 -10ZM${f1(x-7)} ${f1(y+g)}h14l-7 10Z" fill="${c}" stroke="#fff" stroke-width="2" paint-order="stroke"/>`;
const drop=(x,y,s=1,c='#2f86d6')=>`<path d="M${f1(x)} ${f1(y-9*s)}q${f1(7*s)} ${f1(8*s)} ${f1(5.5*s)} ${f1(12*s)}a${f1(5.7*s)} ${f1(5.7*s)} 0 0 1 ${f1(-11*s)} 0q${f1(-1.5*s)} ${f1(-4*s)} ${f1(5.5*s)} ${f1(-12*s)}Z" fill="${c}" stroke="#fff" stroke-width="${f1(1.4*s)}"/>`;
// 飽和水蒸気量（g/m³）。0〜35℃の1℃ごと
const SV=[4.8,5.2,5.6,5.9,6.4,6.8,7.3,7.8,8.3,8.8,9.4,10.0,10.7,11.4,12.1,12.8,13.6,14.5,15.4,16.3,17.3,18.3,19.4,20.6,21.8,23.1,24.4,25.8,27.2,28.8,30.4,32.1,33.8,35.7,37.6,39.6];
const sat=t=>{if(t<=0)return Math.max(1.5,4.8+t*.27);const i=Math.min(34,Math.floor(t));return SV[i]+(SV[i+1]-SV[i])*(t-i)};
const curve=t=>217*6.1078*10**(7.5*t/(t+237.3))/(t+273.15); // グラフにかくなめらかな線（表の値と同じになる式）
const dewOf=w=>{if(w<4.8)return null;let i=0;while(i<34&&SV[i+1]<w)i++;return i+(w-SV[i])/(SV[i+1]-SV[i])};
// 図の下の、大事な式や一言をのせる枠
const strip=(a,b,y=380,z=19)=>`<rect x="30" y="${y}" width="560" height="${b?60:46}" rx="12" fill="#eaf4fb" stroke="${BL}" stroke-width="2.5"/>`+tx(310,y+(b?28:31),a,BL,z)+(b?tx(310,y+50,b,INK,14):'');
const box=(x,y,w,L,c=INK)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${L.length*18+10}" rx="8" fill="#fff" stroke="${c}" stroke-width="2"/>`+L.map((l,i)=>tx(x+w/2,y+20+i*18,l,c,13)).join('');
const arrow=(x1,y1,x2,y2,c,w=5,op=1)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*2.4,L=Math.hypot(x2-x1,y2-y1);if(L<2)return'';const k=Math.min(h,L*.7),bx=x2-Math.cos(a)*k,by=y2-Math.sin(a)*k,p=(d,s)=>f1(bx+Math.cos(a+Math.PI/2)*d*s)+' '+f1(by+Math.sin(a+Math.PI/2)*d*s);return`<g opacity="${op}"><path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" stroke="${c}" stroke-width="${f1(w)}" stroke-linecap="round" fill="none"/><path d="M${p(k*.6,1)}L${f1(x2)} ${f1(y2)}L${p(k*.6,-1)}Z" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/></g>`};
const flame=(x,y,s=1)=>`<path d="M${x} ${y}c${-10*s} ${-12*s} ${-6*s} ${-26*s} 0 ${-38*s}c${6*s} ${12*s} ${10*s} ${26*s} 0 ${38*s}Z" fill="#ffb13d" stroke="${OR}" stroke-width="2"/><path d="M${x} ${y}c${-4*s} ${-6*s} ${-3*s} ${-14*s} 0 ${-20*s}c${3*s} ${6*s} ${4*s} ${14*s} 0 ${20*s}Z" fill="#4aa3df"/>`;
const mix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
const sm=(v,a,b)=>{const k=clamp((v-a)/(b-a),0,1);return k*k*(3-2*k)}; // a〜b でなめらかに 0→1
const DIR=['北','北北東','北東','東北東','東','東南東','南東','南南東','南','南南西','南西','西南西','西','西北西','北西','北北西'],D2R=Math.PI/180;
// もくもくした雲（中心 x,y、横幅 w）
const cloud=(x,y,w,c='#fff',st='#b3c3cd',op=1)=>{const r=w/6,P=[[-2.1,.15,.95],[-1,-.6,1.25],[.35,-.85,1.45],[1.5,-.25,1.15],[2.3,.25,.8],[0,.25,1.2]];return`<g opacity="${op}"><g fill="${st}" stroke="${st}" stroke-width="4">${P.map(p=>`<circle cx="${f1(x+p[0]*r)}" cy="${f1(y+p[1]*r)}" r="${f1(p[2]*r)}"/>`).join('')}</g><g fill="${c}">${P.map(p=>`<circle cx="${f1(x+p[0]*r)}" cy="${f1(y+p[1]*r)}" r="${f1(p[2]*r)}"/>`).join('')}</g></g>`};
const sunny=(x,y,r=18)=>[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return ln(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3,x+Math.cos(a)*r*1.65,y+Math.sin(a)*r*1.65,OR,3)}).join('')+`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#ffd21f" stroke="${OR}" stroke-width="2.5"/>`;
// 天気図の記号（気象庁の日本式）。dir：風がふいてくる方位（北=0、東=90）、f：風力、w：天気
const wmark=(x,y,r,w,sw)=>{const c=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${w==='rain'?INK:'#fff'}" stroke="${INK}" stroke-width="${sw}"/>`;return c+(w==='sun'?ln(x,y-r,x,y+r,INK,sw):w==='cloud'?`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*.62)}" fill="none" stroke="${INK}" stroke-width="${sw}"/>`:w==='snow'?[0,45,135].map(a=>ln(x-r*Math.cos(a*D2R),y-r*Math.sin(a*D2R),x+r*Math.cos(a*D2R),y+r*Math.sin(a*D2R),INK,sw)).join(''):'')};
const wsym=(x,y,dir,f,w,s=1)=>{const a=dir*D2R,ux=Math.sin(a),uy=-Math.cos(a),R=32*s,L=(f>4?100:88)*s+R,sw=Math.max(1.6,4*s);let o='';
 if(f>0){o+=ln(x+ux*R,y+uy*R,x+ux*L,y+uy*L,INK,sw);for(let i=0;i<f;i++){const left=i>=6,j=left?i-6:i,rx=Math.cos(a)*(left?-1:1),ry=Math.sin(a)*(left?-1:1),q=L-j*13*s,l=(j?20:32)*s;o+=ln(x+ux*q,y+uy*q,x+ux*q+(ux*.62+rx*.78)*l,y+uy*q+(uy*.62+ry*.78)*l,INK,sw)}}
 return o+wmark(x,y,R,w,sw)};
// 等圧線：F(x,y) の値が lv になる線を、格子から求める
const contour=(F,x0,y0,x1,y1,n,m,lvs)=>{const g=[],dx=(x1-x0)/n,dy=(y1-y0)/m;for(let j=0;j<=m;j++){g[j]=[];for(let i=0;i<=n;i++)g[j][i]=F(x0+i*dx,y0+j*dy)}
 return lvs.map(v=>{let s='';const seg=[];for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=g[j][i],b=g[j][i+1],c=g[j+1][i+1],d=g[j+1][i],P=[];
  if((a<v)!==(b<v))P.push([x0+(i+(v-a)/(b-a))*dx,y0+j*dy]);if((b<v)!==(c<v))P.push([x0+(i+1)*dx,y0+(j+(v-b)/(c-b))*dy]);if((d<v)!==(c<v))P.push([x0+(i+(v-d)/(c-d))*dx,y0+(j+1)*dy]);if((a<v)!==(d<v))P.push([x0+i*dx,y0+(j+(v-a)/(d-a))*dy]);
  for(let k=0;k+1<P.length;k+=2)s+=`M${f1(P[k][0])} ${f1(P[k][1])}L${f1(P[k+1][0])} ${f1(P[k+1][1])}`}return[v,s]}).filter(a=>a[1])};
const LV=[];for(let i=940;i<=1060;i+=4)LV.push(i);
const isoPath=(L,c='#5d7280',op=1)=>L.map(([v,s])=>`<path d="${s}" fill="none" stroke="${c}" stroke-width="${v%20?1.6:3.2}" stroke-linecap="round" opacity="${op}"/>`).join('');
// 前線の記号。P：点の列、side：記号を出す側（進む向きに対して左=-1、右=1）
const front=(P,type,side=1,gap=34,s=1)=>{const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=D.at(-1),pt=q=>{let i=1;while(i<P.length-1&&D[i]<q)i++;const k=(q-D[i-1])/(D[i]-D[i-1]||1),a=P[i-1],b=P[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
 const C={cold:BL,warm:RC,occ:'#7a3fb0',stat:INK}[type];let o=type==='stat'?'':`<path d="${P.map((p,i)=>(i?'L':'M')+f1(p[0])+' '+f1(p[1])).join('')}" fill="none" stroke="${C}" stroke-width="${3.6*s}" stroke-linecap="round" stroke-linejoin="round"/>`;const n=Math.max(1,Math.floor(T/gap)),h=7.5*s;
 if(type==='stat')for(let i=0;i<n;i++){let q='';for(let j=0;j<=6;j++){const p=pt(T/n*(i+j/6));q+=(j?'L':'M')+f1(p[0])+' '+f1(p[1])}o+=`<path d="${q}" fill="none" stroke="${i%2?RC:BL}" stroke-width="${3.6*s}"/>`}
 for(let i=0;i<n;i++){const m=T/n*(i+.5),a=pt(m-h),b=pt(m+h),tri=type==='cold'||(type!=='warm'&&i%2===0),sd=type==='stat'?(tri?side:-side):side,ax=(b[0]-a[0])/2,ay=(b[1]-a[1])/2,cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,nx=-ay*sd,ny=ax*sd,col=type==='stat'?(tri?BL:RC):C;
  o+=tri?`<path d="M${f1(a[0])} ${f1(a[1])}L${f1(cx+nx*1.5)} ${f1(cy+ny*1.5)}L${f1(b[0])} ${f1(b[1])}Z" fill="${col}"/>`:`<path d="M${f1(a[0])} ${f1(a[1])}A${f1(h)} ${f1(h)} 0 0 ${sd>0?0:1} ${f1(b[0])} ${f1(b[1])}Z" fill="${col}"/>`}return o};
const bez=(a,b,c,n=24)=>[...Array(n+1)].map((_,i)=>{const k=i/n;return[0,1].map(j=>(1-k)**2*a[j]+2*k*(1-k)*b[j]+k*k*c[j])});
const HL=(x,y,s,sub='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="17" fill="${s==='高'?BL:RC}" stroke="#fff" stroke-width="3"/><text x="${f1(x)}" y="${f1(y+6.5)}" text-anchor="middle" style="fill:#fff;font-size:18px;font-weight:900">${s}</text>`+(sub?tx(x,y+34,sub,s==='高'?BL:RC,12):'');


// 日本のまわりの陸地（Natural Earth 1:50m・パブリックドメインをあらくしたもの。経度×10,緯度×10）
const LAND='1628,570 1633,567 1633,562 1628,561 1626,562 1630,565 1627,565 1621,561 1617,555 1621,548 1616,545 1608,545 1601,542 1598,538 1600,531 1596,532 1587,529 1585,530 1586,529 1585,524 1581,518 1567,510 1556,552 1560,568 1565,570|1387,570 1377,561 1352,548 1359,546 1368,546 1368,538 1372,538 1371,542 1377,543 1373,541 1378,539 1373,535 1380,536 1385,540 1383,535 1385,535 1387,539 1387,543 1397,543 1414,533 1412,530 1408,531 1413,528 1411,524 1415,522 1409,516 1405,508 1406,501 1404,490 1401,484 1386,471 1381,463 1359,444 1351,435 1332,427 1323,429 1323,433 1319,431 1320,433 1318,433 1312,426 1307,427 1307,423 1302,422 1298,417 1297,409 1276,398 1274,392 1283,387 1294,371 1294,361 1296,359 1292,352 1285,351 1284,349 1277,350 1277,347 1274,348 1273,345 1272,345 1272,348 1265,343 1263,347 1266,348 1264,348 1263,352 1268,359 1265,367 1262,368 1265,370 1269,368 1270,369 1266,378 1261,377 1258,380 1254,377 1250,379 1252,381 1247,381 1251,386 1256,387 1252,388 1254,395 1248,398 1246,396 1244,400 1228,396 1212,387 1211,389 1217,391 1218,394 1213,394 1213,395 1223,405 1218,410 1212,409 1205,402 1194,398 1190,392 1178,391 1176,387 1177,384 1180,382 1189,380 1191,377 1190,373 1191,372 1198,372 1203,377 1208,378 1216,375 1227,374 1223,368 1219,370 1208,366 1209,364 1207,364 1206,361 1202,362 1203,360 1194,353 1192,348 1203,343 1209,330 1209,327 1218,319 1218,317 1205,321 1200,319 1207,320 1218,311 1219,309 1208,304 1204,304 1202,302 1205,303 1206,301 1213,303 1221,299 1215,295 1219,296 1220,295 1219,291 1217,293 1214,291 1217,290 1215,286 1216,283 1211,283 1207,280 1206,274 1200,266 1199,266 1198,268 1196,268 1199,263 1195,261 1191,261 1193,259 1196,260 1196,254 1192,255 1193,252 1190,252 1187,246 1178,245 1181,242 1174,236 1169,236 1165,229 1155,227 1152,228 1149,226 1147,228 1146,225 1143,225 1143,223 1139,224 1140,225 1135,231 1133,229 1135,222 1131,221 1131,222 1130,219 1126,218 1124,220 1123,217 1119,218 1116,216 1110,215 1106,212 1104,213 1102,209 1105,205 1103,203 1099,203 1097,209 1099,215 1095,217 1095,215 1091,214 1091,216 1088,216 1086,219 1085,216 1078,215 1072,209 1067,210 1068,207 1065,203 1060,199 1056,190 1065,179 1065,177 1064,178 1078,163 1080,163 1088,154 1093,139 1094,126 1093,128 1092,126 1093,120 1090,113 1073,104 1070,107 1069,104 1067,105 1066,105 1068,103 1065,103 1068,101 1066,99 1061,102 1066,96 1064,96 1058,100 1062,94 1055,91 1051,86 1048,86 1050,101 1043,105 1036,106 1037,111 1032,109 1031,115 1026,122 1017,127 1010,126 1010,134 1002,135 1000,134 1000,122 992,103 992,97 993,93 998,93 1003,80 989,80 986,83 983,82 982,88 987,102 986,100 985,107 989,117 986,117 986,132 982,140 981,137 980,147 978,149 976,160 977,166 974,165 970,173 970,570|1173,87 1192,105 1193,110 1196,113 1195,110 1197,105 1194,103 1192,101 1188,99 1184,93 1172,84|1215,131 1215,126 1214,123 1212,122 1208,127 1207,131 1204,135 1212,134|1223,184 1222,177 1225,171 1221,162 1216,159 1214,153 1219,140 1222,139 1222,141 1226,143 1229,142 1231,137 1233,141 1239,138 1235,136 1238,131 1241,130 1241,126 1239,127 1239,129 1233,130 1232,134 1226,139 1225,139 1226,132 1218,139 1213,136 1208,139 1206,138 1206,142 1209,146 1206,149 1206,145 1204,145 1201,149 1198,163 1204,161 1204,176 1206,185 1211,186 1218,183|1108,196 1104,187 1097,182 1095,182 1087,185 1087,193 1093,198 1092,198 1093,199 1102,201 1106,200 1107,201 1109,199 1110,197|1206,224 1203,225 1201,231 1201,237 1210,250 1216,253 1219,250 1214,232 1209,225 1208,219 1207,220|1262,86 1264,85 1264,80 1223,80 1229,82 1231,85 1234,87 1239,84 1239,82 1238,81 1242,82 1244,86 1247,86 1249,90 1251,89 1252,90 1255,90 1255,98 1261,93 1262,93 1263,88|1238,98 1243,102 1246,100 1246,98 1244,96 1239,96|1224,99 1229,101 1228,105 1230,109 1233,110 1235,109 1236,108 1232,99 1231,96 1233,93 1232,91 1230,91 1229,93 1224,97|1234,100 1240,113 1240,104 1237,101 1233,94|1250,108 1253,103 1251,102 1250,104 1250,100 1248,102 1248,108 1247,110 1244,109 1243,115 1246,113 1249,114 1250,111|1231,112 1228,110 1228,108 1220,104 1221,116 1219,118 1220,119 1226,116 1228,116 1229,114 1232,115|1255,118 1256,112 1257,112 1257,111 1252,111 1250,113 1249,116 1250,118 1244,122 1243,126 1252,125 1253,123 1255,122|1240,118 1235,122 1232,119 1232,126 1239,122|1315,333 1319,333 1318,331 1320,329 1317,325 1313,314 1311,314 1311,313 1307,310 1308,313 1307,316 1308,317 1307,317 1305,315 1306,313 1306,312 1302,313 1301,314 1303,315 1303,316 1302,318 1302,321 1304,322 1306,326 1305,327 1305,328 1302,332 1301,331 1302,329 1303,329 1303,327 1301,328 1298,326 1298,327 1297,331 1300,329 1296,332 1296,333 1298,333 1298,334 1304,336 1305,338 1307,339 1310,339 1312,336 1316,336 1317,335|1344,336 1342,332 1340,334 1336,335 1333,334 1330,328 1328,328 1326,328 1327,329 1325,329 1324,331 1325,333 1324,334 1320,333 1326,337 1329,341 1331,339 1335,340 1336,341 1336,342 1341,344 1346,342 1347,338|1419,401 1419,391 1417,390 1415,384 1411,383 1409,381 1410,371 1406,362 1409,357 1399,349 1398,353 1401,355 1400,357 1397,354 1397,351 1395,353 1392,352 1389,346 1388,347 1389,350 1387,351 1382,346 1371,346 1373,348 1369,347 1368,351 1365,347 1369,343 1363,342 1357,335 1351,340 1351,343 1354,346 1347,348 1331,343 1323,343 1321,338 1317,341 1309,340 1310,344 1314,344 1329,355 1352,357 1353,355 1359,356 1361,358 1361,361 1367,367 1368,374 1373,375 1369,371 1370,368 1373,368 1385,374 1394,381 1398,389 1401,396 1400,399 1397,399 1400,403 1399,406 1403,408 1404,412 1406,412 1407,408 1411,409 1412,412 1408,411 1409,415 1415,414 1415,406|1454,443 1451,437 1453,433 1458,434 1455,432 1440,429 1432,420 1419,426 1410,423 1405,426 1403,423 1412,418 1407,418 1403,415 1400,415 1401,419 1398,424 1404,430 1404,433 1414,433 1418,445 1417,454 1420,455 1438,441 1447,439|1477,450 1469,444 1472,449 1479,452 1479,454 1481,453 1487,455 1488,455 1488,453|1433,530 1432,519 1438,503 1443,492 1447,489 1447,486 1441,492 1431,492 1426,477 1432,468 1435,468 1436,464 1434,460 1433,466 1426,467 1421,459 1418,465 1422,480 1419,487 1421,496 1422,512 1417,517 1417,523 1419,534 1424,534 1427,537 1427,540 1423,543 1427,544 1430,541 1429,538|1375,548 1372,548 1376,552 1382,550 1377,547'.split('|').map(r=>r.split(' ').map(p=>p.split(',').map(v=>v/10)));
const mapOf=(lo0,lo1,la1)=>{const k=620/(lo1-lo0),kv=k/.81,X=l=>(l-lo0)*k,Y=a=>(la1-a)*kv;return{X,Y,lon:x=>x/k+lo0,lat:y=>la1-y/kv,svg:LAND.map(r=>'M'+r.map(p=>f1(X(p[0]))+' '+f1(Y(p[1]))).join('L')+'Z').join('')}};

/* ---- 天気図の記号 ---- */
{
const WN={fine:'快晴',sun:'晴れ',cloud:'くもり',rain:'雨',snow:'雪'},CV={fine:'雲量 0〜1',sun:'雲量 2〜8',cloud:'雲量 9〜10',rain:'雨がふっている',snow:'雪がふっている'};
const M={d:14,f:3,w:'sun',A:315,F:3,raw:null,q:null,ok:false,key:''},CX=196,CY=196;
const sw=btns('ktew',Object.entries(WN),()=>M.w,k=>{M.w=k;M.key=''});
inp('ktef',v=>{M.f=v;M.key=''});
$('ktequiz').onclick=()=>{const K=Object.keys(WN);let q;do q={d:Math.floor(Math.random()*8)*2,f:1+Math.floor(Math.random()*7),w:K[Math.floor(Math.random()*5)]};while(q.d===M.d||q.w===M.w);M.q=q;M.ok=false;M.key=''};
$('kteend').onclick=()=>{M.q=null;M.ok=false;M.key=''};
$('kte1').innerHTML='<g></g>'+hit('kteh',56);
dragOn('kte1','kteh',p=>{const a=(Math.atan2(p.x-CX,CY-p.y)/D2R+360)%360;M.raw=a;M.d=Math.round(a/22.5)%16;M.key=''},null,()=>{M.raw=null;M.key=''});
const say=(d,f,w)=>`${DIR[d]}の風・風力${f}・${WN[w]}`;
const step=dt=>{const to=wrap(M.A,M.raw??M.d*22.5,360);M.A=calm?to:ease(M.A,to,dt,M.raw===null?14:30);
 if(M.q&&M.q.d===M.d&&M.q.f===M.f&&M.q.w===M.w)M.ok=true;
 const k=[M.A.toFixed(1),M.f,M.w,M.d,M.ok,JSON.stringify(M.q)].join();if(k===M.key)return;M.key=k;
 const a=M.A*D2R,ux=Math.sin(a),uy=-Math.cos(a);let o=card();
 // 風の流れ
 if(M.f>0)for(const q of[-1,0,1]){const sx=-uy*q*58,sy=ux*q*58;o+=arrow(CX+ux*118+sx,CY+uy*118+sy,CX-ux*112+sx,CY-uy*112+sy,'#a9d3ea',8+M.f*.9,.75)}
 o+=`<circle cx="${CX}" cy="${CY}" r="142" fill="none" stroke="#c3d2da" stroke-width="2"/>`;for(let i=0;i<16;i++){const b=i*22.5*D2R,r=i%2?136:i%4?131:128;o+=ln(CX+Math.sin(b)*r,CY-Math.cos(b)*r,CX+Math.sin(b)*142,CY-Math.cos(b)*142,GY,i%4?1.6:3);if(i%2===0)o+=tx(CX+Math.sin(b)*(i%4?168:167),CY-Math.cos(b)*(i%4?164:166)+6,DIR[i],i===M.d?RC:i%4?GY:INK,i%4?14:18)}
 o+=wsym(CX,CY,M.A,M.f,M.w,1);
 o+=`<circle cx="${f1(CX+ux*51)}" cy="${f1(CY+uy*51)}" r="10" fill="${OR}" stroke="#fff" stroke-width="3"/><g transform="rotate(${f1(M.A)} ${f1(CX+ux*51)} ${f1(CY+uy*51)})">${tri(CX+ux*51,CY+uy*51,'h',INK,15)}</g>`;
 // 右：空のようす と 吹き流し
 const X=500;o+=`<rect x="396" y="20" width="208" height="340" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+tx(X,46,'空のようす',INK,15)+`<defs><clipPath id="ktec"><circle cx="${X}" cy="112" r="54"/></clipPath></defs><g clip-path="url(#ktec)"><rect x="440" y="50" width="120" height="124" fill="${M.w==='fine'||M.w==='sun'?'#a8dcf7':'#c4d2da'}"/>`;
 if(M.w==='fine'||M.w==='sun')o+=sunny(X-12,100,14);if(M.w==='sun')o+=cloud(X+18,128,58)+cloud(X-28,140,40)+cloud(X+26,82,34);if(['cloud','rain','snow'].includes(M.w))o+=[[-34,80],[10,72],[42,92],[-26,112],[20,112],[-40,140],[6,146],[44,136]].map(p=>cloud(X+p[0],p[1],70,M.w==='cloud'?'#eef2f4':'#aebbc4','#97a7b1')).join('');
 if(M.w==='rain')for(let i=0;i<14;i++)o+=ln(X-46+(i*.618%1)*94,80+(i*.414%1)*62,X-50+(i*.618%1)*94,92+(i*.414%1)*62,BL,2.5);if(M.w==='snow')for(let i=0;i<14;i++)o+=`<circle cx="${f1(X-46+(i*.618%1)*94)}" cy="${f1(76+(i*.414%1)*78)}" r="3.4" fill="#fff"/>`;
 o+=`</g><circle cx="${X}" cy="112" r="54" fill="none" stroke="${INK}" stroke-width="2.5"/>`+tx(X,190,CV[M.w],INK,14);
 const th=(1-Math.min(1,M.f/7))*78*D2R,px=440,py=246;o+=ln(px,340,px,py-8,'#5c6f7a',6)+ln(412,342,588,342,'#c9b79a',7);
 {const c=Math.cos(th),s=Math.sin(th),L=88;for(let i=0;i<6;i++){const a0=i/6*L,a1=(i+1)/6*L,h0=15-i*1.3,h1=15-(i+1)*1.3,P=(l,h)=>f1(px+4+l*c-h*s)+' '+f1(py+l*s+h*c);o+=`<path d="M${P(a0,-h0)}L${P(a1,-h1)}L${P(a1,h1)}L${P(a0,h0)}Z" fill="${i%2?'#fff':'#ef6a5a'}" stroke="${INK}" stroke-width="1.5"/>`}}
 o+=tx(548,222,'風力 '+M.f,INK,16);
 o+=M.q?(M.ok?strip('正解！　'+say(M.q.d,M.q.f,M.q.w),'「次の問題」を押すと、ちがう問題が出る',382,19):strip('問題：'+say(M.q.d,M.q.f,M.q.w),'この記号を、左の図でつくろう',382,19)):strip(M.f?say(M.d,M.f,M.w):`風力0・${WN[M.w]}`,M.f?`羽根の棒がのびている方位 ＝ 風が${'<tspan style="fill:'+RC+'">ふいてくる</tspan>'}方位`:'風力0のときは、羽根をかかない',382,20);
 $('kte1').firstChild.innerHTML=o;at('kteh',CX+ux*72,CY+uy*72);sw();$('ktefo').textContent=M.f;$('ktequiz').textContent=M.q?'次の問題':'問題を出す';$('kteend').disabled=!M.q;
 put('ktesay',`<b>風向</b>は、風が<b>ふいてくる</b>方位です。${DIR[M.d]}の風は、${DIR[M.d]}から${DIR[(M.d+8)%16]}へ向かってふきます。<b>風力</b>は羽根の数で表します。${M.f>6?'7からは、反対側にも羽根をかきます。':''}<br>雨や雪がふっていないときは、空全体を10とした雲の割合（<b>雲量</b>）で天気を決めます。0〜1が快晴、2〜8が晴れ、9〜10がくもりです。`)};
animate($('kte1'),step);
parts.wsymbol={get:()=>({d:M.d,f:M.f,v:M.w}),start:d=>{if(d){M.d=d.d;M.f=d.f;M.w=d.v}M.A=M.d*22.5;M.raw=null;M.q=null;M.ok=false;M.key='';setv('ktef',M.f,1);step(0)}};
}

/* ---- 乾湿計と湿度表 ---- */
{
// 気象庁の湿度表と同じ考え方の式（乾湿計公式）。1℃ごとに四捨五入
const E=t=>6.1078*10**(7.5*t/(t+237.3)),HU=(t,d)=>Math.round((E(t-d)-.0008*1013.25*d)/E(t)*100);
const M={t:20,d:3,q:0,pick:null,op:[],key:''},G=glide(),TY=t=>300-(t-0)*6.6,XA=66,XB=158;
inp('ktft',v=>{M.t=v;quit()},G.live('t'));inp('ktfd',v=>{M.d=v;quit()},G.live('d'));
const ask=()=>{let t,d;do{t=12+Math.floor(Math.random()*18);d=1+Math.floor(Math.random()*6)}while(t===M.t&&d===M.d);M.t=t;M.d=d;setv('ktft',t,1);setv('ktfd',d,1);const h=HU(t,d),S=new Set([h]);for(const v of[HU(t,d===6?5:d+1),HU(t,d-1||2),HU(clamp(t-3,10,30),d),HU(clamp(t+4,10,30),d),h-7,h+6,h-12,h-18])if(S.size<4&&v<100&&![...S].some(x=>Math.abs(x-v)<2))S.add(v);M.op=[...S].sort((a,b)=>a-b);M.q=1;M.pick=null;M.key=''};
const quit=()=>{M.q=0;M.pick=null;M.key=''};
$('ktfask').onclick=ask;$('ktfans').onclick=()=>{if(M.q===1){M.q=2;M.pick=null;M.key=''}else quit()};
$('ktfop').onclick=e=>{const b=e.target.closest('button');if(!b||M.q!==1)return;M.pick=+b.dataset.k;M.q=2;M.key=''};
$('ktf1').innerHTML='<g></g>'+hit('ktfa',34)+hit('ktfb',34);
dragOn('ktf1','ktfa',p=>{const r=clamp((300-p.y)/6.6,10,30);G.hold('t',r);M.t=Math.round(r);setv('ktft',M.t,1)},()=>quit(),()=>G.free('t'));
dragOn('ktf1','ktfb',p=>{const r=clamp(M.t-(300-p.y)/6.6,0,6);G.hold('d',r);M.d=Math.round(r);setv('ktfd',M.d,1)},()=>quit(),()=>G.free('d'));
const step=dt=>{const k=[G.step({t:M.t,d:M.d},dt),M.t,M.d,M.q,M.pick].join();if(k===M.key)return;M.key=k;
 const t=G.V.t,w=t-G.V.d,h=HU(M.t,M.d),hid=M.q===1;let o=card();
 o+=`<rect x="24" y="44" width="180" height="296" rx="12" fill="#f1e4cf" stroke="#b99f74" stroke-width="2.5"/>`;
 const th=(x,v,c)=>{let s=`<rect x="${x-9}" y="62" width="18" height="246" rx="9" fill="#fff" stroke="#7d93a0" stroke-width="2.5"/>`;for(let i=0;i<=35;i+=5)s+=ln(x-24,TY(i),x-12,TY(i),INK,i%10?1.4:2.4)+(i%10?'':tx(x-27,TY(i)+4,i,INK,11,'end'));return s+`<rect x="${x-3.5}" y="${f1(TY(v))}" width="7" height="${f1(306-TY(v))}" fill="${c}"/><circle cx="${x}" cy="308" r="13" fill="${c}" stroke="#7d93a0" stroke-width="2.5"/>`};
 o+=th(XA,t,RC)+th(XB,w,BL);
 // 湿球のガーゼと水
 o+=`<path d="M${XB-14} 296q14 -10 28 0l3 34h-34Z" fill="#fff" fill-opacity=".85" stroke="#8fa9b6" stroke-width="2"/><path d="M${XB-10} 304l20 14M${XB+10} 304l-20 14M${XB-10} 318l18 10" stroke="#b9cdd7" stroke-width="1.5"/><path d="M${XB-22} 326h44v18a8 8 0 0 1 -8 8h-28a8 8 0 0 1 -8 -8Z" fill="#bfe3f5" stroke="${INK}" stroke-width="2.5"/>`;
 o+=tx(XA,34,`乾球 ${M.t}℃`,RC,16)+tx(XB+8,34,`湿球 ${M.t-M.d}℃`,BL,16)+tx(XB+2,370,'水でしめらせたガーゼ',INK,12);
 for(const[x,v,c]of[[XA,t,RC],[XB,w,BL]])o+=`<circle cx="${x}" cy="${f1(TY(v))}" r="9" fill="${c}" stroke="#fff" stroke-width="3"/>`+tri(x+(x===XA?26:26),TY(v),'v',INK,8);
 // 湿度表
 const X0=226,CW=46,RH=33,Y0=112,top=clamp(M.t+3,16,30),L0=X0+58;
 o+=`<rect x="${X0}" y="20" width="382" height="${Y0+RH*7-20}" rx="10" fill="#fff" stroke="#9fb6c3" stroke-width="2"/>`+tx(L0+CW*3.5,44,'乾球と湿球の示す温度の差（℃）',INK,14)+tx(X0+29,82,'乾球',RC,13)+tx(X0+29,99,'（℃）',RC,12);
 const rx=L0+M.d*CW,ry=Y0+(top-M.t)*RH;
 if(!hid)o+=`<rect x="${X0+4}" y="${ry}" width="${f1(rx-X0+CW-4)}" height="${RH}" fill="#fde3e6"/><rect x="${rx}" y="60" width="${CW}" height="${f1(ry-60+RH)}" fill="#dceafb"/>`;
 for(let c=0;c<7;c++)o+=tx(L0+CW*(c+.5),92,c,c===M.d&&!hid?BL:INK,17);
 for(let r=0;r<7;r++){const T=top-r,y=Y0+r*RH;o+=ln(X0+4,y,X0+378,y,'#d5e1e7',1.4)+tx(X0+29,y+23,T,T===M.t&&!hid?RC:INK,17);for(let c=0;c<7;c++)if(hid||!(T===M.t&&c===M.d))o+=tx(L0+CW*(c+.5),y+23,HU(T,c),'#5d7280',15)}
 o+=ln(L0,60,L0,Y0+RH*7,'#d5e1e7',1.4)+(hid?'':`<rect x="${rx+1}" y="${ry-1}" width="${CW-2}" height="${RH+2}" rx="7" fill="#ffd21f" stroke="${INK}" stroke-width="3"/>`+tx(rx+CW/2,ry+24,h,INK,19));
 o+=hid?strip(`乾球${M.t}℃・湿球${M.t-M.d}℃ のとき、湿度は何％？`,'湿度表から読み取って、答えを選ぼう',382,20):strip((M.pick===null?'':M.pick===h?'正解！　':'おしい！　')+`乾球${M.t}℃の行 と 差${M.d}℃の列 → 湿度 ${h}％`,`${M.t}℃ − ${M.t-M.d}℃ ＝ 差 ${M.d}℃`,382,M.pick===null?20:18);
 $('ktf1').firstChild.innerHTML=o;at('ktfa',XA,TY(t));at('ktfb',XB,TY(w));
 $('ktfto').textContent=M.t+' ℃';$('ktfdo').textContent=M.d+' ℃';$('ktfqb').hidden=!M.q;put('ktfop',M.op.map(v=>`<button data-k="${v}" class="${M.q===2?(v===h?'ok':v===M.pick?'ng':''):''}">${v}％</button>`).join(''));$('ktfask').textContent=M.q?'次の問題':'問題を出す';$('ktfans').textContent=M.q===2?'問題をやめる':'答えを見る';$('ktfans').disabled=!M.q;
 cellsV('ktfcell',[['気温（乾球）',M.t+' ℃'],['湿度',hid?'？':h+' ％']]);
 put('ktfsay',hid?'まず、乾球と湿球の示す温度の<b>差</b>を求めよう。次に、湿度表で<b>乾球の温度の行</b>と<b>差の列</b>が交わる所を読みます。':M.d===0?'差が0℃のときは、水がまったく蒸発していません。空気が水蒸気でいっぱいなので、湿度は<b>100％</b>です。':`湿球では、ガーゼの<b>水が蒸発するときに熱をうばう</b>ので、乾球より低い温度を示します。空気が<b>かわいているほど</b>よく蒸発するので、差が大きくなり、<b>湿度は低く</b>なります。気温は<b>乾球</b>で読みます。`)};
animate($('ktf1'),step);
parts.hygro={get:()=>({t:M.t,d:M.d}),start:d=>{if(d){M.t=d.t;M.d=d.d}M.q=0;M.pick=null;G.clear();M.key='';setv('ktft',M.t,1);setv('ktfd',M.d,1);step(0)}};
}

/* ---- 1日の気温と湿度 ---- */
{
const M={d:'sun',t:9,run:false,key:''},G=glide(),X0=56,X1=562,Y0=338,Y1=142,gx=h=>X0+(X1-X0)*h/24,ty=v=>Y0-(Y0-Y1)*v/30,hy=v=>Y0-(Y0-Y1)*v/100;
const TT={sun:h=>{const c=Math.cos,p=Math.PI;return h<6?8+4.2*(1-Math.sin(h/6*p/2)):h<14?15-7*c((h-6)/8*p):15+7*c((h-14)/16*p)},rain:h=>14.6-1.1*Math.cos((h-5)/12*Math.PI)};
TT.sun=(f=>h=>h<6?15+7*Math.cos((h+10)/16*Math.PI):f(h))(TT.sun);
const HH={sun:h=>sat(6.4)/sat(TT.sun(h))*100,rain:h=>92+3*Math.cos((h-4)/12*Math.PI)};
const sb=btns('ktgd',[['sun','晴れの日'],['rain','雨の日']],()=>M.d,k=>{M.d=k;M.key=''});
inp('ktgt',v=>{M.t=v;M.run=false},G.live('t'));
$('ktggo').onclick=()=>{if(M.t>=24)M.t=0;M.run=!M.run;M.key=''};
$('ktg1').innerHTML='<g></g><rect id="ktgh" fill="transparent" class="grab" y="12" width="70" height="350"/>';
dragOn('ktg1','ktgh',p=>{const r=clamp((p.x-X0)/(X1-X0)*24,0,24);G.hold('t',r);M.t=Math.round(r*2)/2;setv('ktgt',M.t,1)},()=>{M.run=false},()=>G.free('t'));
const line=(f,y)=>[...Array(97)].map((_,i)=>`${i?'L':'M'}${f1(gx(i/4))} ${f1(y(f(i/4)))}`).join('');
const step=dt=>{if(M.run){M.t=Math.min(24,M.t+dt*2.4);setv('ktgt',M.t,1);if(M.t>=24)M.run=false}
 const k=[G.step({t:M.t},dt),M.d,M.run].join();if(k===M.key)return;M.key=k;
 const t=G.V.t,s=M.d==='sun',T=TT[M.d](t),H=HH[M.d](t),x=gx(t),day=sm(t,5,7)*(1-sm(t,17.5,19.5));let o=card();
 // 上：空
 o+=`<defs><clipPath id="ktgc"><rect x="${X0}" y="12" width="${X1-X0}" height="104" rx="12"/></clipPath></defs><g clip-path="url(#ktgc)"><rect x="${X0}" y="12" width="${X1-X0}" height="104" fill="${mix('#2c4560',s?'#bfe6fa':'#c3cfd6',day)}"/>`;
 if(s&&t>5.5&&t<18.5)o+=sunny(x,104-74*Math.sin((t-6)/12*Math.PI),14);
 if(s&&day<.4)for(let i=0;i<16;i++)o+=`<circle cx="${f1(X0+14+(i*.618%1)*480)}" cy="${f1(20+(i*.414%1)*70)}" r="1.8" fill="#fff" opacity="${(1-day*2.5).toFixed(2)}"/>`;
 if(!s){for(let i=0;i<7;i++)o+=cloud(X0+30+i*76,38+(i%2)*8,110,mix('#6c7d89','#dfe6ea',day),mix('#55656f','#aebcc5',day));for(let i=0;i<34;i++){const a=X0+8+(i*.618%1)*492,b=68+(i*.414%1)*24;o+=ln(a,b,a-4,b+10,'#5b93c9',2)}}
 o+=`<rect x="${X0}" y="104" width="${X1-X0}" height="12" fill="${mix('#3d5a34','#a5cc78',day)}"/></g>`;
 // 下：グラフ
 for(let i=0;i<=30;i+=10)o+=ln(X0,ty(i),X1,ty(i),'#d5e1e7',1.4)+tx(X0-8,ty(i)+5,i,RC,13,'end');for(let i=0;i<=100;i+=20)o+=tx(X1+8,hy(i)+5,i,BL,13,'start');
 for(let i=0;i<=24;i+=3)o+=ln(gx(i),Y0,gx(i),Y1,'#d5e1e7',1.4)+tx(gx(i),Y0+19,i,GY,13);
 o+=tx(8,Y1-14,'気温（℃）',RC,13,'start')+tx(612,Y1-14,'湿度（％）',BL,13,'end')+tx(X1+50,Y0+19,'時',GY,13,'end');
 o+=`<path d="${line(TT[M.d],ty)}" fill="none" stroke="${RC}" stroke-width="4"/><path d="${line(HH[M.d],hy)}" fill="none" stroke="${BL}" stroke-width="4" stroke-dasharray="9 6"/><path d="M${X0} ${Y1}V${Y0}H${X1}V${Y1}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
 o+=ln(x,Y1-6,x,Y0,INK,2.5)+`<circle cx="${f1(x)}" cy="${f1(ty(T))}" r="8" fill="${RC}" stroke="#fff" stroke-width="3"/><circle cx="${f1(x)}" cy="${f1(hy(H))}" r="8" fill="${BL}" stroke="#fff" stroke-width="3"/>`+tri(x,Y0-16,'h',INK,12);
 {const L=t>18,a=L?'end':'start',q=x+(L?-14:14);let y1=ty(T)+6,y2=hy(H)+6;if(Math.abs(y1-y2)<22){const m=(y1+y2)/2,u=y1<y2?-11:11;y1=m+u;y2=m-u}o+=tx(q,y1,f1(T)+'℃',RC,16,a)+tx(q,y2,Math.round(H)+'％',BL,16,a)}
 o+=strip(s?'晴れの日：気温が上がると、湿度は下がる':'雨の日：気温も湿度も、あまり変化しない',s?'気温は日の出のころ最も低く、14時ごろ最も高い':'湿度は1日中高い',382,20);
 $('ktg1').firstChild.innerHTML=o;$('ktgh').setAttribute('x',f1(x-35));sb();const hh=Math.floor(t+.01),mm=Math.round((t-hh)*60);
 $('ktgto').textContent=`${hh}時${mm?String(mm).padStart(2,'0')+'分':''}`;$('ktggo').textContent=M.run?'止める':'時間を進める';
 cellsV('ktgcell',[['気温',f1(T)+' ℃'],['湿度',Math.round(H)+' ％']]);
 put('ktgsay',s?'空気中の水蒸気の量があまり変わらなければ、気温が上がるほど飽和水蒸気量が大きくなるので、<b>湿度は下がります</b>。だから晴れの日は、気温と湿度のグラフが<b>逆の形</b>になります。':'雲が日光をさえぎるので、気温はあまり上がりません。夜も雲があるので、あまり下がりません。水蒸気が多く、<b>湿度は高いまま</b>です。')};
animate($('ktg1'),step);
parts.daytemp={get:()=>({v:M.d,h:M.t}),start:d=>{if(d){M.d=d.v;M.t=d.h}M.run=false;G.clear();M.key='';setv('ktgt',M.t,1);step(0)}};
}

/* ---- 圧力：スポンジのへこみ ---- */
{
const M={f:10,a:100,y:0,vy:0,dp:0,drag:false,gy:0,key:''},G=glide(),SY=262,CX=214;
inp('kthf',v=>{M.f=v},G.live('f'));inp('ktha',v=>{M.a=v},G.live('a'));
$('kth1').innerHTML='<g></g>'+hit('kthh',58);
dragOn('kth1','kthh',p=>{M.y=clamp(p.y-M.gy,-90,0)},p=>{M.drag=true;M.gy=p.y-M.y;M.vy=0},()=>{M.drag=false});
const pa=(f,a)=>f/(a/1e4);
const step=dt=>{const g=G.step({f:M.f,a:M.a},dt);
 if(!M.drag&&M.y<0){M.vy+=900*dt;M.y+=M.vy*dt;if(M.y>=0){M.y=0;M.vy=0}}
 const on=M.y>-1,to=on?86*(1-Math.exp(-pa(G.V.f,G.V.a)/2200)):0;M.dp=calm?to:ease(M.dp,to,dt,on?10:7);
 const k=[g,M.y.toFixed(1),M.dp.toFixed(1),M.f,M.a].join();if(k===M.key)return;M.key=k;
 const P=pa(M.f,M.a),w=Math.sqrt(G.V.a)*12,D=M.dp,by=SY+(on?D:Math.max(0,D)*0+M.y),sp=46;let o=card();
 o+=`<rect x="30" y="${SY+100}" width="368" height="10" rx="4" fill="#c9b79a"/>`;
 // スポンジ
 const l=CX-w/2,r=CX+w/2;o+=`<path d="M44 ${SY}H${f1(l-sp)}C${f1(l-sp/2)} ${SY} ${f1(l-6)} ${f1(SY+D*.25)} ${f1(l)} ${f1(SY+D)}H${f1(r)}C${f1(r+6)} ${f1(SY+D*.25)} ${f1(r+sp/2)} ${SY} ${f1(r+sp)} ${SY}H384V${SY+100}H44Z" fill="#ffd97a" stroke="#c9972b" stroke-width="3" stroke-linejoin="round"/>`;
 for(let i=0;i<34;i++){const x=56+i*71%318,y=SY+14+i*37%78;if(y>SY+10+(x>l-sp*.6&&x<r+sp*.6?D+4:0)&&y<SY+92)o+=`<ellipse cx="${x}" cy="${y}" rx="${3+i%3}" ry="${2.4+i%2}" fill="#e7b64a"/>`}
 // 板とびん（水の量 ＝ 重さ）
 const bw=58,bt=by-10,bh=140,wl=bh*.12+bh*.72*(G.V.f/20);
 o+=`<rect x="${f1(l)}" y="${f1(by-10)}" width="${f1(w)}" height="10" rx="2" fill="#a9764a" stroke="${INK}" stroke-width="2"/>`;
 const bp=`M${CX-bw/2} ${f1(bt-bh+34)}Q${CX-bw/2} ${f1(bt-bh+16)} ${CX-11} ${f1(bt-bh+8)}V${f1(bt-bh-6)}H${CX+11}V${f1(bt-bh+8)}Q${CX+bw/2} ${f1(bt-bh+16)} ${CX+bw/2} ${f1(bt-bh+34)}V${f1(bt-4)}Q${CX+bw/2} ${f1(bt)} ${CX+bw/2-5} ${f1(bt)}H${CX-bw/2+5}Q${CX-bw/2} ${f1(bt)} ${CX-bw/2} ${f1(bt-4)}Z`;
 o+=`<defs><clipPath id="kthc"><path d="${bp}"/></clipPath></defs><path d="${bp}" fill="#fff"/><rect x="${CX-bw/2}" y="${f1(bt-wl)}" width="${bw}" height="${f1(wl)}" fill="#8fcdea" clip-path="url(#kthc)"/><path d="${bp}" fill="none" stroke="#5f7d8d" stroke-width="3.5"/><rect x="${CX-13}" y="${f1(bt-bh-18)}" width="26" height="13" rx="3" fill="${BL}" stroke="${INK}" stroke-width="2"/>`;
 o+=tri(CX,bt-bh/2-4,'v',INK,8);
 // 力の矢印
 o+=arrow(CX+bw/2+34,bt-104,CX+bw/2+34,bt-104+18+G.V.f*3.6,RC,7)+tx(CX+bw/2+46,bt-96,`${M.f}N`,RC,18,'start');
 o+=tx(98,SY-16,on?(D>50?'深くへこむ':D>22?'へこむ':'少しだけへこむ'):'はなすと、落ちる',INK,15);
 // 右：板を25cm²ずつに分ける
 const n=Math.round(M.a/25),X=420,q=40;o+=`<rect x="${X}" y="24" width="186" height="338" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+tx(X+93,50,'板を上から見ると',INK,15)+tx(X+93,72,`${M.a}cm²`,INK,17);
 for(let i=0;i<n;i++){const x=X+93-Math.min(n,4)*q/2+(i%4)*q,y=88+Math.floor(i/4)*q;o+=`<rect x="${x}" y="${y}" width="${q}" height="${q}" fill="${mix('#fff3e6','#f08a5a',clamp(P/8000,0,1))}" stroke="${INK}" stroke-width="2"/>`+tx(x+q/2,y+25,(M.f/n).toFixed(M.f/n<10?2:1).replace(/0$/,'').replace(/\.0?$/,'')+'N',INK,12)}
 o+=tx(X+93,196,'■1つ（25cm²）に',INK,14)+tx(X+93,216,'かかる力',INK,14)+tx(X+93,262,'板全体の力は同じでも、',GY,13)+tx(X+93,281,'面積が小さいほど、',GY,13)+tx(X+93,300,'1つあたりの力は大きい',GY,13);
 o+=on||!M.drag?strip(`圧力 ＝ ${M.f}N ÷ ${(M.a/1e4).toFixed(4).replace(/0+$/,'')}m² ＝ ${Math.round(P).toLocaleString()}Pa`,`力（N） ÷ 力がはたらく面積（m²）　　${M.a}cm² ＝ ${(M.a/1e4).toFixed(4).replace(/0+$/,'')}m²`,382,21):strip('ふれていないので、スポンジに圧力はかからない','',384,19);
 $('kth1').firstChild.innerHTML=o;at('kthh',CX,bt-66);$('kthfo').textContent=M.f+' N';$('kthao').textContent=M.a+' cm²';
 cellsV('kthcell',[['圧力',Math.round(P).toLocaleString()+' Pa'],['スポンジのへこみ',on?(P>=3000?'大きい':P>=1000?'中くらい':'小さい'):'なし']]);
 put('kthsay','一定の面積あたりに、面を<b>垂直</b>におす力を<b>圧力</b>といいます。単位は<b>Pa（パスカル）</b>で、1Pa＝1N/m²です。力が<b>大きい</b>ほど、面積が<b>小さい</b>ほど、圧力は大きくなります。計算するときは、cm²を<b>m²に直す</b>のを忘れないようにしよう（1m²＝10000cm²）。')};
animate($('kth1'),step);
parts.pressure={get:()=>({f:M.f,s:M.a}),start:d=>{if(d){M.f=d.f;M.a=d.s}M.y=M.vy=0;M.drag=false;G.clear();M.key='';setv('kthf',M.f,1);setv('ktha',M.a,1);step(0)}};
}

/* ---- 大気圧：山に登る／空き缶 ---- */
{
const M={m:'mt',h:0,n:0,c:0,s:0,key:''},G=glide(),HM=3700,Y=h=>352-h/HM*250,PX=h=>62+h/HM*205,hPa=h=>1013*(1-h/44330)**5.255;
const sb=btns('ktim',[['mt','山に登る'],['can','発展：空き缶をつぶす']],()=>M.m,k=>{M.m=k;M.key=''});
inp('ktih',v=>{M.h=v},G.live('h'));
$('ktigo').onclick=()=>{M.n=(M.n+1)%4;if(M.n===0){M.c=0;M.s=0}M.key=''};
$('kti1').innerHTML='<g></g>'+hit('ktihh',40);
dragOn('kti1','ktihh',p=>{const h=clamp(((352-p.y+16)/250*HM+(p.x-62)/205*HM)/2,0,HM);G.hold('h',h);M.h=Math.round(h/100)*100;setv('ktih',M.h,1)},null,()=>G.free('h'));
const AIR=[...Array(230)].map((_,i)=>{const u=(i*.61803)%1,v=(i*.41421)%1;return[8+u*376,352-Math.min(345,-Math.log(1-v*.93)*150)]});
const mt=()=>{const h=G.V.h,P=hPa(h),Pn=Math.round(hPa(M.h)),x=PX(h),y=Y(h);let o=card('#fff')+`<defs><linearGradient id="ktig" x2="0" y2="1"><stop offset="0" stop-color="#7fb6de"/><stop offset="1" stop-color="#e4f4fc"/></linearGradient><clipPath id="ktic"><rect width="394" height="372" rx="16"/></clipPath></defs><rect width="620" height="450" rx="18" fill="#f3f8fa"/><g clip-path="url(#ktic)"><rect width="394" height="372" fill="url(#ktig)"/>`;
 o+=`<rect x="${f1(x-24)}" y="0" width="48" height="${f1(y)}" fill="#ffd21f" opacity=".38"/>`;
 o+=AIR.map(([a,b])=>`<circle cx="${f1(a)}" cy="${f1(b)}" r="2.6" fill="${Math.abs(a-x)<24&&b<y?'#c85a00':'#4f86ab'}"/>`).join('');
 o+=`<path d="M${PX(0)-26} 372L${PX(0)-4} 352L${PX(HM)} ${Y(HM)}L${PX(HM)+22} ${Y(HM)}L400 300V372Z" fill="#8fb56a" stroke="#5f8345" stroke-width="3" stroke-linejoin="round"/><path d="M${PX(3000)} ${Y(3000)}L${PX(HM)} ${Y(HM)}H${PX(HM)+22}L${PX(HM)+66} ${Y(2900)}l-20 -9l-16 14l-18 -12l-16 12l-14 -10Z" fill="#fff"/><rect y="362" width="394" height="10" fill="#6d9150"/></g>`;
 const bag=(x,y,s,k)=>{const w=26*s,h=18*s,b=k*5*s;return`<path d="M${f1(x-w)} ${f1(y-h)}Q${f1(x)} ${f1(y-h-b)} ${f1(x+w)} ${f1(y-h)}Q${f1(x+w+b*.7)} ${f1(y)} ${f1(x+w)} ${f1(y+h)}Q${f1(x)} ${f1(y+h+b)} ${f1(x-w)} ${f1(y+h)}Q${f1(x-w-b*.7)} ${f1(y)} ${f1(x-w)} ${f1(y-h)}Z" fill="#f2784b" stroke="${INK}" stroke-width="${s>1?3:2}" stroke-linejoin="round"/>`+ln(x-w,y-h+3*s,x+w,y-h+3*s,'#fff',1.6*s,`stroke-dasharray="${2*s} ${2*s}"`)+ln(x-w,y+h-3*s,x+w,y+h-3*s,'#fff',1.6*s,`stroke-dasharray="${2*s} ${2*s}"`)};
 const e=(1013/P-1)/.57; // 0〜1：ふくらみ
 o+=bag(x,y-15,.72,.3+e*1.9)+tri(x,y-15,'h',INK,30)+tx(clamp(x,62,330),y+(h<500?-52:34),M.h+'m',INK,16)+tx(clamp(x+34,60,300),24,'上にある空気',INK,14,'start');
 // 右：ふくろの拡大
 const X=508,YY=190,s=1.72;o+=`<rect x="406" y="14" width="202" height="350" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+tx(X,42,'ふたをした菓子ぶくろ',INK,15)+bag(X,YY,s,.3+e*1.9);
 const L=16+44*(P/1013)**1.6;for(const[ax,ay,ux,uy]of[[0,-1,0,1],[0,1,0,-1],[-1,0,1,0],[1,0,-1,0]]){const ex=X+ax*(52+e*9),ey=YY+ay*(40+e*8);o+=arrow(ex-ux*Math.min(L,ax?40:70),ey-uy*L,ex,ey,BL,4+P/1013*4)}
 o+=tx(X,318,'まわりの空気がおす力',BL,14)+tx(X,344,`約${Pn} hPa`,BL,20);
 return o+strip(`高さ${M.h.toLocaleString()}m の気圧 ＝ 約${Pn} hPa`,h<50?'海面の近くでは、約1013hPa（1気圧）。1m²の面を、約10万Nの力でおしている':'高い所ほど、上にある空気が少ない。だから気圧が低く、ふくろがふくらむ',382,20)};
const can=()=>{const n=M.n,c=M.c,X=210,B=300,H=190,W=92;let o=card();
 o+=`<rect x="40" y="352" width="340" height="9" rx="4" fill="#c9b79a"/>`;
 // 缶
 const q=c,L=X-W/2,R=X+W/2,T=B-H+q*34,p=(s,k)=>s*q*k,path=`M${f1(L+q*8)} ${f1(T)}L${f1(L+q*30)} ${f1(T+H*.2)}L${f1(L+q*6)} ${f1(T+H*.38)}L${f1(L+q*38)} ${f1(T+H*.58)}L${f1(L+q*8)} ${f1(B-26)}L${f1(L+q*2)} ${B}H${f1(R-q*2)}L${f1(R-q*22)} ${f1(B-34)}L${f1(R-q*4)} ${f1(T+H*.52)}L${f1(R-q*36)} ${f1(T+H*.33)}L${f1(R-q*8)} ${f1(T+H*.14)}L${f1(R-q*14)} ${f1(T)}Z`;
 if(n<2){o+=flame(X,B+48,.9,true)+`<rect x="${X-16}" y="${B+48}" width="32" height="6" fill="#7d8b94"/>`+ln(X-70,B+3,X+70,B+3,'#5c6f7a',5)+ln(X-64,B+3,X-72,352,'#5c6f7a',4)+ln(X+64,B+3,X+72,352,'#5c6f7a',4)}
 else o+=`<rect x="${X-66}" y="${B+2}" width="132" height="50" rx="4" fill="#d5dde2" stroke="#9aa7b0" stroke-width="2"/>`+tx(X,B+33,'ぬれぞうきん',INK,13);
 o+=`<defs><clipPath id="ktik"><path d="${path}"/></clipPath></defs><path d="${path}" fill="#fff"/><g clip-path="url(#ktik)"><rect x="${L}" y="${B-14}" width="${W}" height="14" fill="#8fcdea"/>`;
 // 中の粒：水蒸気（赤いふち）と空気（灰）
 const steam=n===0?.15:n===1?1:n===2?1:1-c,air=n===0?1:.12;for(let i=0;i<26;i++){const x=L+10+i*37%(W-20),y=B-H+16+i*53%(H-44);if(i<26*air*.9)o+=`<circle cx="${x}" cy="${y}" r="4.5" fill="#9fb0ba"/>`;else if((i*7%26)/26<steam)o+=`<circle cx="${x}" cy="${f1(y+q*20)}" r="4.5" fill="#fff" stroke="${RC}" stroke-width="2.2"/>`}
 if(n===3&&c>.3)for(let i=0;i<7;i++)o+=drop(X-28+i*41%58,B-H*.55+i*29%70,.7);
 o+=`</g><path d="${path}" fill="none" stroke="#5f7d8d" stroke-width="4.5" stroke-linejoin="round"/>`;
 if(n>=2)o+=`<rect x="${f1(L-3+q*8)}" y="${f1(T-9)}" width="${f1(W+6-q*22)}" height="11" rx="3" fill="${OR}" stroke="${INK}" stroke-width="2"/>`+tx(X,T-20,'ふたをする',INK,13);
 if(n===1)for(let i=0;i<3;i++){const u=(M.s*.7+i/3)%1;o+=`<path d="M${X-22+i*22} ${f1(T-6-u*46)}q8 -9 0 -18q-8 -9 0 -18" fill="none" stroke="#9db4c0" stroke-width="3.5" opacity="${(1-u).toFixed(2)}"/>`}
 // 外からおす力（いつも同じ）・中からおす力
 const iN=n<3?1:1-c*.75;for(const y of[-140,-90,-40]){o+=arrow(L-66+q*14,B+y,L-6+q*20,B+y,BL,7)+arrow(R+66-q*14,B+y,R+6-q*20,B+y,BL,7);o+=arrow(X-6,B+y+8,X-6-28*iN,B+y+8,RC,6*Math.max(.4,iN))+arrow(X+6,B+y+8,X+6+28*iN,B+y+8,RC,6*Math.max(.4,iN))}
 o+=tx(L-46,B-176,'大気圧',BL,15);
 const S=['水を少し入れて加熱する','水蒸気が、中の空気を追い出す','火を止めて、すぐふたをする','冷えると、水蒸気が水にもどる'];
 o+=`<rect x="400" y="20" width="206" height="344" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+S.map((t,i)=>{const y=36+i*62,a=i===n;return`<rect x="410" y="${y}" width="186" height="50" rx="10" fill="${a?'#dff0b4':'#f3f6f8'}" stroke="${a?INK:'#d3dde3'}" stroke-width="2"/>`+(i=>{const k=t.indexOf('、')+1||t.indexOf('入れて')+3;return[t.slice(0,k),t.slice(k)]})().map((l,j)=>`<text x="503" y="${y+21+j*19}" text-anchor="middle" style="font-size:14px;font-weight:900;fill:${a?INK:'#6b7d88'}">${l}</text>`).join('')}).join('');
 o+=`<circle cx="424" cy="300" r="5" fill="#9fb0ba"/>`+tx(436,305,'空気',INK,13,'start')+`<circle cx="500" cy="300" r="5" fill="#fff" stroke="${RC}" stroke-width="2.2"/>`+tx(512,305,'水蒸気',INK,13,'start')+arrow(414,332,440,332,BL,5)+tx(448,337,'外から',BL,13,'start')+arrow(510,332,536,332,RC,5)+tx(544,337,'中から',RC,13,'start');
 return o+strip(n<2?'缶の外と中で、空気がおす力はつり合っている':n===2?'ふたをした直後は、中の水蒸気もおし返している':'中の気圧が下がり、大気圧でつぶれる',n<3?'「次へ」を押して、実験を進めよう':'水蒸気が水にもどると、中からおす力が小さくなる',382,20)};
const step=dt=>{if(M.m==='can'){M.s+=dt;if(M.n===3)M.c=calm?1:Math.min(1,M.c+dt*.7)}
 const k=[G.step({h:M.h},dt),M.h,M.m,M.n,M.c.toFixed(2),M.c%1===0,M.m==='can'&&M.n===1?M.s.toFixed(2):''].join();if(k===M.key)return;M.key=k;
 $('kti1').firstChild.innerHTML=M.m==='mt'?mt():can();const h=$('ktihh');if(M.m==='mt')at('ktihh',PX(G.V.h),Y(G.V.h)-15);else at('ktihh',-200,-200);
 sb();$('ktib').hidden=M.m!=='mt';$('ktin').hidden=M.m==='mt';$('ktiho').textContent=M.h.toLocaleString()+' m';$('ktigo').textContent=M.n===3?'最初から':'次へ';
 put('ktisay',M.m==='mt'?'空気にも重さがあります。上にある空気の重さによって生じる圧力を<b>大気圧（気圧）</b>といい、<b>あらゆる向き</b>からはたらきます。単位は<b>hPa（ヘクトパスカル）</b>で、1hPa＝100Paです。高い所ほど、上にある空気が少ないので、<b>気圧は低く</b>なります。':'ふだんは中からも同じ大きさでおし返しているので、缶はつぶれません。中の水蒸気が水にもどって中の気圧が下がると、<b>外からの大気圧</b>のほうが大きくなり、缶がつぶれます。')};
animate($('kti1'),step);
parts.airpress={get:()=>({v:M.m,h:M.h}),start:d=>{if(d){M.m=d.v;M.h=d.h}M.n=0;M.c=0;M.s=0;G.clear();M.key='';setv('ktih',M.h,1);step(0)}};
}

/* ---- 飽和水蒸気量と湿度：曲線の上に、ふくまれている量の棒を立てる（「溶解度と再結晶」と同じ見せ方）。右の入れ物も縦の目もりは同じ ---- */
{
const M={t:25,w:13,run:false,acc:0,key:''},G=glide(),X0=66,X1=420,Y0=330,Y1=40,YM=40,W=34,gx=t=>X0+(X1-X0)*t/35,gy=v=>Y0-(Y0-Y1)*v/YM,CX=480,CW=100;
inp('ktat',v=>{M.t=v;M.run=false},G.live('t'));inp('ktaw',v=>{M.w=v},G.live('w'));
$('ktago').onclick=()=>{if(M.t<=0)M.t=25;M.run=!M.run;M.acc=0;M.key=''};$('ktare').onclick=()=>{M.run=false;M.t=25;setv('ktat',25,1)};
$('kta1').innerHTML='<g></g><rect id="ktah" fill="transparent" class="grab" width="66"/><rect id="ktal" fill="transparent" class="grab" height="60"/>';
dragOn('kta1','ktah',p=>{const r=clamp((p.x-X0)/(X1-X0)*35,0,35);G.hold('t',r);M.t=Math.round(r);setv('ktat',M.t,1)},()=>{M.run=false},()=>G.free('t'));
dragOn('kta1','ktal',p=>{const r=clamp((Y0-p.y)/(Y0-Y1)*YM,2,30);G.hold('w',r);M.w=Math.round(r*2)/2;setv('ktaw',M.w,1)},null,()=>G.free('w'));
const COL=[0,2,1,3],cv=[...Array(71)].map((_,i)=>`${i?'L':'M'}${f1(gx(i/2))} ${f1(gy(curve(i/2)))}`).join('');
const step=dt=>{
 if(M.run){M.acc+=dt;while(M.acc>.5){M.acc-=.5;M.t--;setv('ktat',M.t,1);if(M.t<=0){M.t=0;M.run=false;break}}}
 const k=[G.step({t:M.t,w:M.w},dt),M.t,M.w,M.run].join();if(k===M.key)return;M.key=k;
 const t=G.V.t,w=G.V.w,S=sat(t),v=Math.min(w,S),x=gx(t),Sn=SV[M.t],vn=Math.min(M.w,Sn),wn=Math.max(0,M.w-Sn),wet=wn>0,hu=vn/Sn*100,d=dewOf(M.w),dg=dewOf(w);
 let o=card();
 for(let i=0;i<=YM;i+=10)o+=ln(X0,gy(i),X1,gy(i),'#dde7ec',1.2,'stroke-dasharray="4 4"')+tx(X0-22,gy(i)+5,i,GY,13,'end');
 for(let i=0;i<=35;i+=5)o+=ln(gx(i),Y0,gx(i),Y1,'#dde7ec',1.2,'stroke-dasharray="4 4"')+tx(gx(i),Y0+19,i,GY,13);
 o+=tx(16,22,'空気1m³にふくまれる水蒸気の量（g）',GY,13,'start')+tx(X1+8,Y0+38,'気温（℃）',GY,13,'end');
 o+=`<path d="${cv}" fill="none" stroke="${RC}" stroke-width="4" stroke-linejoin="round"/>`;
 // 入れ物の高さへの線、露点
 o+=ln(x,gy(S),CX,gy(S),INK,1.6,'stroke-dasharray="3 5"');
 if(dg!==null)o+=ln(x,gy(w),gx(dg),gy(w),OR,2.5,DA)+ln(gx(dg),gy(w),gx(dg),Y0,OR,2.5,DA);
 // 棒（水色＝水蒸気、白＝入りきらずに水滴になった分、点線＝まだふくめる分）
 o+=`<rect x="${f1(x-W/2)}" y="${f1(gy(v))}" width="${W}" height="${f1(Y0-gy(v))}" fill="#bfe0f3"/>`;
 if(w>S){const h=gy(S)-gy(w);o+=`<rect x="${f1(x-W/2)}" y="${f1(gy(w))}" width="${W}" height="${f1(h)}" fill="#fff"/>`+ln(x-W/2,gy(S),x+W/2,gy(S),INK,2);const n=Math.min(10,Math.floor(h/15));for(let i=0;i<n;i++)o+=drop(x+(i%2?7:-7),gy(w)+11+i*(h-16)/Math.max(1,n-1||1),.85)}
 else o+=`<rect x="${f1(x-W/2)}" y="${f1(gy(S))}" width="${W}" height="${f1(gy(w)-gy(S))}" fill="#fff" fill-opacity=".7" stroke="${GY}" stroke-width="2" stroke-dasharray="4 4"/>`;
 o+=`<rect x="${f1(x-W/2)}" y="${f1(gy(w))}" width="${W}" height="${f1(Y0-gy(w))}" fill="none" stroke="${INK}" stroke-width="2.5"/><circle cx="${f1(x)}" cy="${f1(gy(S))}" r="5.5" fill="${RC}" stroke="#fff" stroke-width="2"/>`;
 o+=`<path d="M${X0-14} ${Y1-10}V${Y0}H${X1+20}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
 if(dg!==null)o+=`<circle cx="${f1(gx(dg))}" cy="${f1(gy(w))}" r="6" fill="#fff" stroke="${OR}" stroke-width="3.5"/>`;
 // 吹き出し：上（水滴になる分・まだふくめる分）は曲線の左上、下（水蒸気）は棒の横
 const bw=wet?116:146,left=x-W/2-10-bw>58,bx=left?x-W/2-10-bw:58,re=bx+bw,hi=Math.min(gy(sat(clamp((re-X0)/(X1-X0)*35,0,35)))-12,left?gy(S)+30:gy(Math.max(w,S))-14),by=Math.max(34,hi-46-(wet&&x<160?34:0)),ty=gy((Math.max(w,S)+Math.min(w,S))/2);
 o+=ln(clamp(x-W/2,bx+8,re-4),by+46,x-(left?W/2:0),Math.max(by+46,left?ty:gy(Math.max(w,S))),wet?BL:GY,2);
 o+=wet?box(bx,by,bw,[f1(wn)+'gは','水滴になる'],BL):box(bx,by,bw,['あと '+f1(Sn-vn)+'g','ふくむことができる'],GY);
 const lr=x<311,lw=122,lx=lr?x+W/2+22:x-W/2-27-lw,ly=Math.min(Y0-54,lr?Math.max(Y1,gy(v)+10):Math.max(gy(sat((lx-X0)/(X1-X0)*35))+8,gy(v)+10));
 o+=box(lx,ly,lw,[M.t+'℃：'+f1(vn)+'gは',wet?'水蒸気のまま':'水蒸気']);
 if(dg!==null){const s=`露点 ${Math.abs(d-Math.round(d))<.06?'':'約'}${Math.round(d)}℃`,ax=gx(dg),y=gy(w),T=(q,yy,an)=>tx(q,yy,s,'#b85a12',14,an);
  // 露点の文字は、吹き出し・棒・たて軸と重ならない場所を、順にさがす
  const TW=s.length*13-6,free=(q,yy,an)=>{const l=an==='end'?q-TW:q,r=l+TW,hit=(a,b,c,e)=>l<c+4&&r>a-4&&yy-14<e+3&&yy+4>b-3;return l>=56&&r<474&&!hit(bx,by,bx+bw,by+46)&&!hit(lx,ly,lx+lw,ly+46)&&!hit(x-W/2,Math.min(gy(w),gy(S)),x+W/2,Y0)};
  const C=[[ax-12,y-12,'end'],[ax+12,y+20,'start'],[ax-8,(y+Y0)/2+6,'end'],[ax-8,Y0-8,'end'],[ax+10,Y0-8,'start'],...(ax<170?[[58,y-26,'start'],[58,y-14,'start']]:[]),[Math.min(ax,x-W/2)-8,(y+Y0)/2+6,'end'],[ax+14,y-14,'start'],[ax+14,y-30,'start'],[58,Y0-8,'start'],[ax-14,y+34,'end']];
  o+=T(...(C.find(c=>free(...c))||[58,y-26,'start']))}
 o+=tri(x,Y0-16,'h',INK,W/2+4);
 // 右：入れ物
 o+=`<rect x="${CX}" y="${f1(gy(v))}" width="${CW}" height="${f1(Y0-gy(v))}" fill="#d8edf8"/>`;
 {const n=Math.round(v),q=Y0-gy(v),n2=w>S+.05?Math.max(1,Math.round(w-S)):0,q2=gy(v)-gy(w),X=i=>CX+16+(CW-32)*COL[i%4]/3;for(let i=0;i<n;i++)o+=`<circle cx="${f1(X(i))}" cy="${f1(Y0-10-(q-18)*(n>1?i/(n-1):0))}" r="6" fill="#fff" stroke="#4a9bd0" stroke-width="2.5"/>`;if(q2>8)for(let i=0;i<n2;i++)o+=drop(X(i+1),gy(v)-6-(q2-14)*(n2>1?i/(n2-1):.4),1)}
 o+=`<path d="M${CX} ${f1(gy(S))}V${Y0}H${CX+CW}V${f1(gy(S))}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M${CX+6} ${f1(gy(w))}H${CX+CW-6}" stroke="${w>S?'#2f86d6':OR}" stroke-width="4" stroke-linecap="round"/><circle cx="${CX+CW/2}" cy="${f1(gy(w))}" r="10" fill="${w>S?'#2f86d6':OR}" stroke="#fff" stroke-width="3"/>`+tri(CX+CW/2,gy(w),'v',INK,14);
 o+=tx(CX+CW/2,Y0+20,'空気1m³の入れ物',INK,14)+tx(CX+CW/2,Y0+38,'○1つ＝1g',GY,12);
 o+=wet?strip(`${f1(M.w)}g − ${f1(Sn)}g ＝ ${f1(wn)}g`,`${M.t}℃では、${f1(wn)}gが水滴になって出てくる。湿度は100％。`,382,22):strip(`湿度 ＝ ${f1(vn)} ÷ ${f1(Sn)} × 100 ＝ ${hu>99.95?'100':f1(hu)}％`,'水蒸気の量 ÷ その気温での飽和水蒸気量 × 100',382,21);
 $('kta1').firstChild.innerHTML=o;
 const h=$('ktah'),tp=Math.min(gy(w),gy(S));h.setAttribute('x',f1(x-33));h.setAttribute('y',f1(tp-8));h.setAttribute('height',f1(Y0+10-tp));
 const l=$('ktal');l.setAttribute('x',CX-6);l.setAttribute('width',CW+12);l.setAttribute('y',f1(gy(w)-30));
 $('ktato').textContent=M.t+' ℃';$('ktawo').textContent=f1(M.w)+' g';$('ktago').textContent=M.run?'止める':'冷やしていく';
 cellsV('ktacell',[[M.t+'℃の飽和水蒸気量',f1(Sn)+' g/m³'],['水蒸気の量',f1(vn)+' g/m³'],['湿度',(wet||hu>99.95?'100':f1(hu))+' ％'],['できた水滴',f1(wn)+' g']]);
 put('ktasay',wet?`棒が曲線より上に出た分は、空気がふくみきれずに<b>水滴</b>になります。水滴ができ始める温度が<b>露点</b>です。露点より低い間、湿度は<b>100％</b>のままです。`:hu>99.95?`棒の高さが、ちょうど曲線と同じです。このときの温度が<b>露点</b>で、湿度は<b>100％</b>です。`:`赤い曲線は、空気1m³がふくむことのできる水蒸気の最大の量（<b>飽和水蒸気量</b>）です。気温が低いほど小さくなります。水蒸気の量が同じでも、<b>気温が下がると湿度は上がります</b>。`)};
animate($('kta1'),step);
parts.humid={get:()=>({t:M.t,h:M.w}),start:d=>{if(d){M.t=d.t;M.w=d.h}M.run=false;G.clear();M.key='';setv('ktat',M.t,1);setv('ktaw',M.w,1);step(0)}};
}

/* ---- 露点を調べる：左はコップの実験、右はコップにふれた空気の「入れ物」。水温が下がると入れ物も小さくなる ---- */
{
const HX=270,HY=214,CL=48,CR=206,CT=172,CB=340,L2=66,INX=172,INY=CT+10,M={r:20,d:12,T:20,x:HX,y:HY,in:false,drag:false,lock:false,path:[],found:false,cool:false,key:''};
const ROOMS=[[20,12],[25,15],[18,8],[28,22],[23,13],[15,5],[26,20],[22,10]];
$('ktb1').innerHTML='<g></g>'+hit('ktbh',44);
const again=()=>{M.T=M.r;M.found=false;M.x=HX;M.y=HY;M.in=false;M.path=[];M.key=''},UP=CT-L2-14;
const goIn=()=>{M.path=[[M.x,UP],[INX,UP],[INX,INY]]},goOut=()=>{M.in=false;M.path=[[M.x,UP],[HX,UP],[HX,HY]]};
const over=x=>x>CL+16&&x<CR-16;
dragOn('ktb1','ktbh',p=>{if(M.lock)return;let x=clamp(p.x,30,296),y=clamp(p.y,90,HY);const was=over(M.x);
  if(y>UP){if(was&&M.y>UP){x=clamp(x,146,CR-22);y=Math.min(y,INY)}else if(over(x)&&!was)y=UP;else if(!over(x)&&x<CR+20)y=UP}
  M.x=x;M.y=y;M.in=over(x)&&y>UP+30},()=>{M.drag=true;M.lock=false;M.path=[]},()=>{M.drag=false;if(M.lock)return;if(over(M.x))goIn();else goOut();M.key=''});
$('ktbgo').onclick=()=>{if(M.in||M.path.length&&M.path.at(-1)[0]===INX)goOut();else if(M.T>2)goIn();M.key=''};
$('ktbre').onclick=again;$('ktbnew').onclick=()=>{const L=ROOMS.filter(a=>a[0]!==M.r);[M.r,M.d]=L[Math.floor(Math.random()*L.length)];again()};
const DR=[...Array(70)].map((_,i)=>[CL+8+(i*61)%(CR-CL-16),CT+18+(i*37)%(CB-CT-28),1+(i*7%5)*.35]),COL=[0,2,1,3];
const BX=404,BW=104,B0=318,gy=v=>B0-v*7.3;
const step=dt=>{
 if(M.path.length){let q=dt*520;while(q>0&&M.path.length){const[a,b]=M.path[0],D=Math.hypot(a-M.x,b-M.y);if(D<=q){M.x=a;M.y=b;M.path.shift();q-=D}else{M.x+=(a-M.x)*q/D;M.y+=(b-M.y)*q/D;q=0}}if(!M.path.length)M.in=over(M.x)}
 const min=3;if(M.in&&!M.path.length){const n=M.T-dt*1.6;if(!M.found&&n<=M.d){M.T=M.d;M.found=true;M.lock=true;goOut()}else M.T=Math.max(min,n);if(M.T<=min)goOut()}
 const k=[M.r,M.d,M.T.toFixed(2),M.T%1===0,M.x.toFixed(1),M.y.toFixed(1),M.found,M.in].join();if(k===M.key)return;M.key=k;
 const T=M.T,S=sat(T),w=SV[M.d],Sr=SV[M.r],wet=w-S>.04,hu=Math.round(w/Sr*100),fog=M.found?clamp(.45+(M.d-T)*.14,0,.9):0,cm=(CL+CR)/2,ty=t=>146-(t/35)*84;
 let o=card()+`<defs><linearGradient id="ktbg"><stop offset="0" stop-color="#6f808c"/><stop offset=".2" stop-color="#d3dde3"/><stop offset=".42" stop-color="#8b9ba7"/><stop offset=".78" stop-color="#b3c0c8"/><stop offset="1" stop-color="#667784"/></linearGradient><clipPath id="ktbc"><path d="M${CL} ${CT}V${CB}H${CR}V${CT}Q${cm} ${CT+28} ${CL} ${CT}Z"/></clipPath></defs>`;
 o+=`<path d="M${CR+2} 236L330 24V356L${CR+2} 252Z" fill="#cfe3ee" opacity=".55"/>`;
 o+=`<rect x="16" y="${CB}" width="294" height="9" rx="4" fill="#c9b79a"/>`;
 o+=`<ellipse cx="${cm}" cy="${CT}" rx="${(CR-CL)/2}" ry="14" fill="#6f7f8a" stroke="${INK}" stroke-width="2"/><ellipse cx="${cm}" cy="${CT+5}" rx="${(CR-CL)/2-8}" ry="8" fill="#bfe3f5"/>`;
 o+=`<rect x="84" y="50" width="16" height="170" rx="8" fill="#fff" stroke="#7d93a0" stroke-width="2.5"/>`;for(let t=0;t<=35;t+=5)o+=ln(86,ty(t),t%10?91:95,ty(t),GY,1.6)+(t%10?'':tx(78,ty(t)+4,t,GY,11,'end'));
 o+=`<rect x="89" y="${f1(ty(T))}" width="6" height="${f1(214-ty(T))}" rx="3" fill="${RC}"/>`;
 const tb=(x,y)=>`<path d="M${f1(x-14)} ${f1(y-L2)}V${f1(y+L2-14)}a14 14 0 0 0 28 0V${f1(y-L2)}" fill="#eef8fd" fill-opacity=".9" stroke="#7d93a0" stroke-width="3"/>`+[0,1,2,3,4].map(i=>`<rect x="${f1(x-9+(i%2?1:-1))}" y="${f1(y+L2-26-i*19)}" width="17" height="16" rx="4" fill="#fff" stroke="#6fb3d6" stroke-width="2" transform="rotate(${i%2?9:-8} ${f1(x)} ${f1(y+L2-18-i*19)})"/>`).join('')+ln(x-18,y-L2,x+18,y-L2,'#7d93a0',4);
 const inside=over(M.x);if(inside)o+=tb(M.x,M.y);
 const body=`M${CL} ${CT}V${CB-12}Q${CL} ${CB} ${CL+12} ${CB}H${CR-12}Q${CR} ${CB} ${CR} ${CB-12}V${CT}Q${cm} ${CT+28} ${CL} ${CT}Z`;
 o+=`<path d="${body}" fill="url(#ktbg)" stroke="${INK}" stroke-width="2.5"/>`;
 if(fog>0){o+=`<g clip-path="url(#ktbc)"><path d="${body}" fill="#fff" opacity="${fog.toFixed(2)}"/>`;const n=Math.round(clamp(16+(M.d-T)*14,16,70));for(let i=0;i<n;i++){const[a,b,s]=DR[i];o+=`<circle cx="${a}" cy="${b}" r="${f1(s*1.5)}" fill="#d3ecf9" stroke="#4a94bf" stroke-width="1.2"/>`}o+='</g>'+`<path d="${body}" fill="none" stroke="${INK}" stroke-width="2.5"/>`+tx(cm,270,'くもった！',BL,20)}
 else o+=tx(cm,270,'金属のコップ',INK,15);
 o+=tx(cm,CB+27,'中は、くみ置きの水',INK,13);
 if(!inside)o+=tb(M.x,M.y);
 if(!inside&&!M.path.length)o+=(M.drag?'':tx(HX,HY-L2-28,'氷を入れた',INK,13)+tx(HX,HY-L2-11,'試験管',INK,13))+tri(M.x,M.y-6,'h',INK,20);
 o+=tx(92,36,`水温 ${f1(T)}℃`,RC,19);
 // 右：コップにふれた空気
 o+=`<circle cx="${CR}" cy="244" r="9" fill="none" stroke="${INK}" stroke-width="2.5"/><rect x="330" y="20" width="278" height="342" rx="14" fill="#fff" stroke="#9fb6c3" stroke-width="2.5"/>`;
 o+=tx(469,46,'コップにふれた空気 1m³',INK,16)+tx(469,70,`温度 ${f1(T)}℃`,RC,17);
 const v=Math.min(w,S);o+=`<rect x="${BX}" y="${f1(gy(v))}" width="${BW}" height="${f1(B0-gy(v))}" fill="#d8edf8"/>`;
 o+=`<path d="M${BX} ${f1(gy(Sr))}V${B0}M${BX+BW} ${f1(gy(Sr))}V${B0}" stroke="#b9c8d1" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>`;
 {const n=Math.round(v),q=B0-gy(v),n2=wet?Math.max(1,Math.round(w-S)):0,q2=gy(v)-gy(w),X=i=>BX+17+(BW-34)*COL[i%4]/3;for(let i=0;i<n;i++)o+=`<circle cx="${f1(X(i))}" cy="${f1(B0-10-(q-18)*(n>1?i/(n-1):0))}" r="6" fill="#fff" stroke="#4a9bd0" stroke-width="2.5"/>`;for(let i=0;i<n2;i++)o+=drop(X(i+1),gy(v)-7-Math.max(0,q2-14)*(n2>1?i/(n2-1):.4),1)}
 o+=`<path d="M${BX} ${f1(gy(S))}V${B0}H${BX+BW}V${f1(gy(S))}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`+ln(BX+5,gy(w),BX+BW-5,gy(w),OR,3.5);
 // 入れ物が小さくなる矢印
 if(M.in)o+=arrow(BX-16,gy(Sr),BX-16,Math.min(gy(S)+4,B0-10),RC,4)+arrow(BX+BW+16,gy(Sr),BX+BW+16,Math.min(gy(S)+4,B0-10),RC,4);
 let y1=gy(S),y2=gy(w);if(wet)y2=Math.min(y2,y1-44);else y1=Math.min(y1,y2-44);
 const lx=BX+BW+(M.in?28:10);
 o+=tx(lx,y1-2,'入れ物',INK,13,'start')+tx(lx,y1+16,f1(S)+'g',INK,16,'start')+tx(BX-(M.in?28:10),gy(w)-2,wet?'水と水蒸気':'水蒸気','#b85a12',12,'end')+tx(BX-(M.in?28:10),gy(w)+16,M.found?f1(w)+'g':'？g','#b85a12',16,'end');
 o+=tx(BX+BW/2,B0+24,`入れ物の大きさ ＝ 飽和水蒸気量`,INK,13);
 const st=!M.found?(T>M.r-.05?['① 氷で、コップの水を冷やす','コップにふれている空気も、いっしょに冷える']:['② 空気が冷えて、入れ物が小さくなっていく',`${f1(T)}℃では、${f1(S)}gまで入る`]):T>M.d-.05?[`③ ${M.d}℃で入れ物がいっぱい ＝ 露点`,'これより冷えると、水蒸気が水滴になる。だから、くもり始めた']:['④ あふれた分が、水滴になってコップにつく',`露点（${M.d}℃）より低いので、${f1(w-S)}gが入りきらない`];
 o+=strip(st[0],st[1],380,20);
 $('ktb1').firstChild.innerHTML=o;at('ktbh',M.x,inside?Math.min(M.y,CT-42):M.y);
 const go=M.in||M.path.length&&M.path.at(-1)[0]===INX;$('ktbgo').textContent=go?'氷を取り出す':M.found?'もっと冷やす':'氷を入れて冷やす';$('ktbgo').disabled=!go&&T<=min;
 cellsV('ktbcell',[['室温',M.r+' ℃'],['露点',M.found?M.d+' ℃':'？'],['空気1m³の水蒸気',M.found?f1(w)+' g':'？'],['部屋の湿度',M.found?'約'+hu+' ％':'？']]);
 put('ktbsay',M.found?`<b>露点は${M.d}℃</b>。${M.d}℃の入れ物がいっぱいになったので、部屋の空気1m³には <b>${f1(w)}g</b> の水蒸気があると分かります。室温${M.r}℃の入れ物は ${f1(Sr)}g なので、部屋の湿度は<br><b>${f1(w)} ÷ ${f1(Sr)} × 100 ＝ 約${hu}％</b> です。`:'部屋の空気に水蒸気が何gあるかは、見ただけでは分かりません。そこで、空気を冷やして入れ物を小さくし、<b>ちょうどいっぱいになる温度（露点）</b>をさがします。')};
animate($('ktb1'),step);
parts.dewpoint={get:()=>({r:M.r,d:M.d}),start:d=>{if(d){M.r=d.r;M.d=d.d}M.drag=false;M.lock=false;again();step(0)}};
}

/* ---- 湿度と露点の計算練習：答えると、入れ物（飽和水蒸気量）が動いて確かめられる ---- */
{
const TB=[6,8,10,12,14,16,18,20,22,24,26],M={k:'mix',q:null,st:0,pick:null,hint:false,n:0,ok:0,a:0,key:''},pickOf=a=>a[Math.floor(Math.random()*a.length)];
const make=()=>{const K=M.k==='mix'?pickOf(['hum','dew','drop']):M.k;let Q,g=0;
 do{const T=pickOf(TB.slice(4)),d=pickOf(TB.filter(t=>t<=T-4&&t>=(K==='drop'?10:6))),t2=pickOf(TB.filter(t=>t<=d-2)),v=Math.random()<.5,S=SV[T],w=SV[d],h=Math.round(w/S*100);
  Q={K,T,d,t2,v,S,w,h};
  if(K==='hum'){Q.L=[v?`気温${T}℃で、露点が${d}℃の空気があります。`:`気温${T}℃の空気1m³に、水蒸気が${f1(w)}gふくまれています。`,'この空気の湿度は何％？（小数第1位を四捨五入）'];Q.A=h;Q.u='％';Q.W=[100-h,Math.round(w/SV[Math.min(26,T+2)]*100),Math.round(w/SV[T-2]*100),Math.round(d/T*100),h+9,h-8]}
  else if(K==='dew'){Q.L=[v?`気温${T}℃で、湿度が${h}％の空気があります。`:`気温${T}℃の空気1m³に、水蒸気が${f1(w)}gふくまれています。`,v?'この空気の露点は、およそ何℃？':'この空気の露点は何℃？'];Q.A=d;Q.u='℃';Q.W=[d+2,d-2,d+4,d-4,d+6].filter(x=>x>=6&&x<=T)}
  else{Q.S2=SV[t2];Q.L=[`気温${T}℃の空気1m³に、水蒸気が${f1(w)}gふくまれています。`,`${t2}℃まで冷やすと、水滴は何g出てくる？`];Q.A=+f1(w-Q.S2);Q.u='g';Q.W=[S-w,S-Q.S2,Q.S2,Q.A+1.2,Q.A-1.1,Q.A+2.6].map(x=>+f1(x))}
  const O=[Q.A];for(const x of Q.W.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]))if(O.length<4&&x>0&&!(Q.u==='％'&&x>=100)&&!O.some(y=>Math.abs(y-x)<(Q.u==='g'?.25:1.5)))O.push(x);Q.O=O.sort((a,b)=>a-b)}while((Q.O.length<4||M.q&&Q.T===M.q.T&&Q.d===M.q.d)&&g++<60);
 M.q=Q;M.st=0;M.pick=null;M.hint=false;M.a=0;M.key=''};
const FIRST={K:'hum',T:20,d:12,t2:6,v:false,S:17.3,w:10.7,h:62,L:['気温20℃の空気1m³に、水蒸気が10.7gふくまれています。','この空気の湿度は何％？（小数第1位を四捨五入）'],A:62,u:'％',O:[38,55,62,69]};
const sb=btns('ktuk',[['hum','湿度'],['dew','露点'],['drop','水滴の量'],['mix','まぜて出す']],()=>M.k,k=>{M.k=k;make()});
$('ktuop').onclick=e=>{const b=e.target.closest('button');if(!b||M.st)return;M.pick=+b.dataset.k;M.st=1;M.n++;if(M.pick===M.q.A)M.ok++;M.key=''};
$('ktunext').onclick=make;$('ktuhint').onclick=()=>{if(M.st)return;if(!M.hint)M.hint=true;else{M.st=1;M.pick=null}M.key=''};
const COL=[0,2,1,3],B0=352,gy=v=>B0-v*6.6,BX=112,BW=100;
const step=dt=>{const Q=M.q,go=M.st&&Q.K!=='hum';M.a=go?calm?1:Math.min(1,M.a+dt*.5):0;
 const k=[JSON.stringify(Q),M.st,M.pick,M.hint,M.a.toFixed(3),M.a%1===0,M.k,M.n].join();if(k===M.key)return;M.key=k;
 const{K,T,d,t2,S,w,h}=Q,end=K==='dew'?d:K==='drop'?t2:T,e=sm(M.a,.1,1),tn=T+(end-T)*e,Sn=e>=1?SV[end]:e<=0?S:curve(tn),show=M.st||M.hint,hideW=K==='hum'&&Q.v&&!show||K==='dew'&&Q.v&&!M.st;let o=card();
 // 表
 const CW=47,X0=88,use=show?{[T]:BL}:{};if(show&&(K==='hum'&&Q.v||K==='dew'&&M.st))use[d]=RC;if(show&&K==='drop'){delete use[T];use[t2]=RC}
 o+=`<rect x="8" y="10" width="604" height="70" rx="10" fill="#fff" stroke="#9fb6c3" stroke-width="2"/>`+ln(9,45,611,45,'#d5e1e7',1.6)+ln(X0,11,X0,79,'#d5e1e7',1.6)+tx(48,33,'気温（℃）',INK,13)+tx(48,60,'飽和水蒸気量',INK,11.5).replace('stroke-width:5px','stroke-width:0')+tx(48,75,'（g/m³）',INK,11);
 TB.forEach((t,i)=>{const x=X0+CW*(i+.5),c=use[t];if(c)o+=`<rect x="${x-CW/2+2}" y="12" width="${CW-4}" height="66" rx="8" fill="${c===RC?'#fde3e6':'#dceafb'}" stroke="${c}" stroke-width="2.5"/>`;o+=tx(x,33,t,c||INK,16)+tx(x,67,f1(SV[t]),c||INK,16)});
 // 問題
 o+=`<rect x="8" y="90" width="604" height="64" rx="10" fill="#fff8d9" stroke="#d9b93a" stroke-width="2"/>`+Q.L.map((l,i)=>`<text x="310" y="${116+i*25}" text-anchor="middle" style="font-size:17px;font-weight:900;fill:${INK}">${l}</text>`).join('');
 // 入れ物
 const v=Math.min(w,Sn),over=w-Sn>.04;
 o+=`<path d="M${BX} ${f1(gy(S))}V${B0}M${BX+BW} ${f1(gy(S))}V${B0}" stroke="#b9c8d1" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><rect x="${BX}" y="${f1(gy(v))}" width="${BW}" height="${f1(B0-gy(v))}" fill="#d8edf8"/>`;
 {const n=Math.round(v),q=B0-gy(v),n2=over?Math.max(1,Math.round(w-Sn)):0,q2=gy(v)-gy(w),X=i=>BX+17+(BW-34)*COL[i%4]/3;for(let i=0;i<n;i++)o+=`<circle cx="${f1(X(i))}" cy="${f1(B0-10-(q-18)*(n>1?i/(n-1):0))}" r="5.5" fill="#fff" stroke="#4a9bd0" stroke-width="2.4"/>`;for(let i=0;i<n2;i++)o+=drop(X(i+1),gy(v)-7-Math.max(0,q2-14)*(n2>1?i/(n2-1):.4),.95)}
 o+=`<path d="M${BX} ${f1(gy(Sn))}V${B0}H${BX+BW}V${f1(gy(Sn))}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`+ln(BX+5,gy(w),BX+BW-5,gy(w),OR,3.5);
 let y1=gy(Sn),y2=gy(w);if(over){if(y1-y2<40)y1=y2+40}else if(y2-y1<40)y1=y2-40;y1=Math.min(y1,B0-14);
 o+=tx(BX+BW+10,y1-2,'入れ物',INK,13,'start')+tx(BX+BW+10,y1+16,show?f1(Sn)+'g':'？g',INK,16,'start')+tx(BX-10,gy(w)-2,over?'水と水蒸気':'水蒸気','#b85a12',13,'end')+tx(BX-10,gy(w)+16,hideW?'？g':f1(w)+'g','#b85a12',16,'end')+tx(BX+BW/2,B0+21,`空気1m³（${Math.round(tn)}℃）`,INK,14);
 // 解き方
 const P=K==='hum'?[`${T}℃の飽和水蒸気量は ${f1(S)}g`,Q.v?`露点が${d}℃ → 水蒸気は ${f1(w)}g`:`水蒸気の量は ${f1(w)}g`,`${f1(w)} ÷ ${f1(S)} × 100 ＝ ${f1(w/S*100)}`]:K==='dew'?(Q.v?[`${T}℃の飽和水蒸気量は ${f1(S)}g`,`水蒸気は ${f1(S)} × ${(h/100).toFixed(2)} ＝ 約${f1(S*h/100)}g`,`飽和水蒸気量が約${f1(S*h/100)}g → ${d}℃`]:[`水蒸気の量は ${f1(w)}g`,`入れ物が${f1(w)}gになる温度をさがす`,`表で ${f1(w)}g → ${d}℃`]):[`${t2}℃の飽和水蒸気量は ${f1(Q.S2)}g`,`入れ物に入りきらない分が水滴になる`,`${f1(w)} − ${f1(Q.S2)} ＝ ${f1(w-Q.S2)}`];
 o+=`<rect x="306" y="166" width="306" height="204" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+tx(459,191,'解き方',INK,16);
 P.forEach((s,i)=>{const y=204+i*54,on=M.st||M.hint&&i<1;o+=`<rect x="316" y="${y}" width="286" height="46" rx="10" fill="${on?(i===2?'#dff0b4':'#f3f8fa'):'#f3f6f8'}" stroke="${on?(i===2?INK:'#9fb6c3'):'#d3dde3'}" stroke-width="2"/><text x="459" y="${y+29}" text-anchor="middle" style="font-size:${i===2?17:15}px;font-weight:900;fill:${on?INK:'#a9b7bf'}">${on?s:'？'}</text>`});
 const an=`${K==='drop'?f1(Q.A):Q.A}${Q.u}`;
 o+=M.st?strip((M.pick===null?'':M.pick===Q.A?'正解！　':'おしい！　')+`答えは ${K==='hum'?'約':''}${an}`,K==='hum'?'湿度 ＝ 水蒸気の量 ÷ その気温の飽和水蒸気量 × 100':K==='dew'?'露点 ＝ 入れ物がちょうどいっぱいになる温度':'水滴の量 ＝ 水蒸気の量 − 冷やした温度の飽和水蒸気量',382,21):strip('4つの中から、答えを選ぼう',M.hint?'表で色が付いた所を使おう':'むずかしいときは「ヒント」を押そう',382,20);
 $('ktu1').innerHTML=o;sb();
 put('ktuop',Q.O.map(x=>`<button data-k="${x}" class="${M.st?(x===Q.A?'ok':x===M.pick?'ng':''):''}">${K==='drop'?f1(x):x}${Q.u}</button>`).join(''));
 $('ktuhint').textContent=M.hint&&!M.st?'答えを見る':'ヒント';$('ktuhint').disabled=!!M.st;
 cellsV('ktucell',[['答えた数',M.n+' 問'],['正解',M.ok+' 問']]);
 put('ktusay',K==='hum'?'<b>湿度</b>は、「入れ物の何％まで水蒸気が入っているか」です。割る数は、<b>いまの気温</b>の飽和水蒸気量です。露点が分かっているときは、<b>露点での飽和水蒸気量</b>が、ふくまれている水蒸気の量になります。':K==='dew'?'<b>露点</b>は、冷やしていって入れ物がちょうどいっぱいになる温度です。まず水蒸気の量（g）を求めてから、表で<b>同じ量の飽和水蒸気量</b>をさがします。':'冷やすと入れ物が小さくなり、<b>入りきらない分</b>が水滴になります。引く数は、<b>冷やしたあとの温度</b>の飽和水蒸気量です。')};
animate($('ktu1'),step);
parts.humcalc={get:()=>({v:M.k}),start:d=>{if(d)M.k=d.v;M.n=M.ok=0;if(M.k==='mix'){M.q=FIRST;M.st=0;M.pick=null;M.hint=false;M.a=0}else make();M.key='';step(0)}};
}

/* ---- 雲のでき方：左の空と、右の温度のグラフは、高さの目もりが同じ ---- */
{
const HM=5000,Y0=392,Y5=128,Y=h=>Y0-(Y0-Y5)*h/HM,GX0=398,GX1=600,gx=t=>GX0+(GX1-GX0)*(t+15)/45;
const M={w:'sun',h:0,t:25,d:15,run:false,key:''},G=glide();
const sw=btns('ktcw',[['sun','地面が<br>熱せられる'],['mount','山に<br>ぶつかる'],['front','寒気と<br>ぶつかる']],()=>M.w,k=>{M.w=k;M.key=''});
inp('ktct',v=>{M.t=v;if(M.d>v){M.d=v;setv('ktcd',v,1)}},G.live('t'));inp('ktcd',v=>{M.d=Math.min(v,M.t);if(v>M.t)G.free('d');setv('ktcd',M.d,v>M.t)},v=>v===null?G.free('d'):G.hold('d',Math.min(v,M.t)));
$('ktcd').addEventListener('change',()=>setTimeout(()=>setv('ktcd',M.d,1),60));
$('ktcgo').onclick=()=>{if(M.h>=HM)M.h=0;M.run=!M.run;M.key=''};$('ktcre').onclick=()=>{M.run=false;M.h=0;M.key=''};
$('ktc1').innerHTML='<g></g>'+hit('ktch',40);
const rad=h=>30+22*h/HM,cxOf=(h,w)=>{const r=rad(h),cy=Y(h)-r;return w==='sun'?205:126+((Y0-cy)*200-(r+5)*394)/340};
dragOn('ktc1','ktch',p=>{const h=clamp((Y0-(p.y+rad(M.h)))/(Y0-Y5)*HM,0,HM);M.h=Math.round(h)},()=>{M.run=false},()=>{M.h=Math.round(M.h/100)*100});
const PT=[...Array(18)].map((_,i)=>{const a=i*2.4,r=Math.sqrt((i+.5)/18)*.78;return[Math.cos(a)*r,Math.sin(a)*r]});
const tOf=(h,t,d)=>{const b=(t-d)*100;return h<b?t-h/100:d-(h-b)/200};
const ice=(x,y)=>`<g stroke="#4a8fc0" stroke-width="2.2" stroke-linecap="round">${[0,60,120].map(a=>{const c=Math.cos(a*Math.PI/180)*6,s=Math.sin(a*Math.PI/180)*6;return`<path d="M${f1(x-c)} ${f1(y-s)}L${f1(x+c)} ${f1(y+s)}"/>`}).join('')}</g>`;
const step=dt=>{if(M.run){M.h=Math.min(HM,M.h+dt*700);if(M.h>=HM)M.run=false}
 const k=[G.step({t:M.t,d:M.d},dt),M.h.toFixed(0),M.w,M.run,M.t,M.d].join();if(k===M.key)return;M.key=k;
 const h=M.h,t=G.V.t,d=Math.min(t,G.V.d),bs=(t-d)*100,T=tOf(h,t,d),Tn=tOf(h,M.t,M.d),bn=(M.t-M.d)*100,cl=h>=bn&&(h>0||bn===0),r=rad(h),cx=cxOf(h,M.w),cy=Y(h)-r;
 let o=card('#e3f3fc')+`<defs><clipPath id="ktcc"><rect x="50" y="0" width="318" height="${f1(Y(bs))}"/></clipPath></defs>`;
 // 地面と、空気が上昇するわけ
 o+=`<path d="M50 ${Y0}H368V432H50Z" fill="#b9d58c"/>`;
 if(M.w==='sun')o+=`<circle cx="326" cy="46" r="22" fill="#ffd21f" stroke="${OR}" stroke-width="3"/>`+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return ln(326+Math.cos(a)*28,46+Math.sin(a)*28,326+Math.cos(a)*36,46+Math.sin(a)*36,OR,3.5)}).join('')+`<rect x="130" y="${Y0}" width="150" height="14" rx="7" fill="#f0935a"/>`+tx(205,Y0+32,'熱せられた地面',INK,14);
 // 雲
 if(cl&&h>bs){let g='';const n=Math.max(1,Math.ceil((Y(bs)-cy)/16));for(let i=0;i<=n;i++){const a=bs+(h-bs)*i/n,x=cxOf(a,M.w),y=Y(a)-rad(a)*.8,q=r*(.8+.34*((i*5)%3)/2);g+=`<circle cx="${f1(x+((i*37)%21-10))}" cy="${f1(y)}" r="${f1(q)}"/><circle cx="${f1(x-r*.72)}" cy="${f1(y+10)}" r="${f1(q*.68)}"/><circle cx="${f1(x+r*(M.w==='sun'?.72:.35))}" cy="${f1(y+12)}" r="${f1(q*.66)}"/>`}
  o+=`<g clip-path="url(#ktcc)"><g fill="#b9c9d3" stroke="#b9c9d3" stroke-width="5">${g}</g><g fill="#fff">${g}</g></g>`}
 // 山・寒気（雲の手前）
 if(M.w!=='sun'){const m=M.w==='mount';o+=`<path d="M126 ${Y0}L330 45L368 45V${Y0}Z" fill="${m?'#8fb56a':'#9cc4ea'}" stroke="${m?'#5f8345':BL}" stroke-width="3" stroke-linejoin="round"/>`+tx(300,Y0-40,m?'山':'冷たい空気',m?'#3f5f2a':BL,16)+(m?'':tx(300,Y0-20,'（寒気）',BL,14))+tx(209,Y0+28,m?'風が山の斜面にそって上る':'暖かい空気が寒気の上へ上る',INK,14)}
 // 高さの目もり（左の空と右のグラフで共通）
 for(let i=0;i<=5;i++)o+=ln(50,Y(i*1000),i?56:368,Y(i*1000),INK,i?2:3)+tx(44,Y(i*1000)+5,i*1000,INK,12,'end');
 o+=ln(50,Y0,50,Y5-14,INK,2.5)+tx(6,Y5-24,'高さ（m）',INK,13,'start');
 // 右：高さと温度のグラフ
 o+=`<rect x="380" y="60" width="232" height="382" rx="14" fill="#fff" opacity=".92"/>`;
 for(let i=0;i<=5;i++)o+=ln(GX0,Y(i*1000),GX1,Y(i*1000),'#d5e1e7',1.4);
 for(let i=-10;i<=30;i+=10)o+=ln(gx(i),Y0,gx(i),Y5-10,i?'#d5e1e7':'#8fa3ae',i?1.4:2)+tx(gx(i),Y0+18,i<0?'−'+-i:i,GY,13);
 o+=tx((GX0+GX1)/2,Y0+38,'空気の温度（℃）',GY,13)+ln(GX0,Y0,GX1,Y0,INK,2.5);
 const pth=H=>`M${f1(gx(t))} ${f1(Y(0))}L${f1(gx(tOf(Math.min(H,bs),t,d)))} ${f1(Y(Math.min(H,bs)))}`+(H>bs?`L${f1(gx(tOf(H,t,d)))} ${f1(Y(H))}`:'');
 o+=ln(gx(d),Y0,gx(d),Y5-14,RC,2.5,DA)+tx(clamp(gx(d),GX0+40,GX1-38),Y5-24,`露点 ${M.d}℃`,RC,15);
 o+=`<path d="${pth(HM)}" fill="none" stroke="#b7c6cf" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><path d="${pth(h)}" fill="none" stroke="${BL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
 // 雲ができ始める高さ
 if(cl)o+=ln(50,Y(bs),GX1,Y(bs),RC,2.5,DA)+(bn>0?(L=>tx(L,Y(bs)+(bn<900?-25:20),`雲ができ始める`,RC,13,'end')+tx(L,Y(bs)+(bn<900?-8:37),`${bn}m`,RC,15,'end'))(clamp(gx(d)-(bn<900?30:8),GX0+88,GX1)):'');
 // 空気のかたまり
 o+=ln(cx+r*.4,Y(h),gx(T),Y(h),INK,1.6,'stroke-dasharray="3 5"');
 const f=cl?clamp(1-sat(Tn)/sat(M.d),0,1):0,nd=cl?Math.max(2,Math.round(f*18)):0;
 o+=`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${cl?'#e6f2f9':'#ffe9d2'}" fill-opacity="1" stroke="${cl?BL:OR}" stroke-width="3.5"/>`;
 PT.forEach(([a,b],i)=>{const x=cx+a*r,y=cy+b*r;o+=(i*7)%18<nd?(Tn<0&&i%2?ice(x,y):drop(x,y,.72)):`<circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="#fff" stroke="#4a9bd0" stroke-width="1.8"/>`});
 o+=tri(cx,cy,'v',INK,r+5);
 o+=`<circle cx="${f1(gx(T))}" cy="${f1(Y(h))}" r="8" fill="${BL}" stroke="#fff" stroke-width="3"/>`+tx(gx(T)>GX1-52?gx(T)-12:gx(T)+12,Y(h)+(h>4300?22:-9),f1(Tn).replace('-','−')+'℃',BL,16,gx(T)>GX1-52?'end':'start');
 o+=`<circle cx="402" cy="32" r="5" fill="#fff" stroke="#4a9bd0" stroke-width="2"/>`+tx(412,37,'水蒸気',INK,13,'start')+(cl?drop(482,32,.8)+tx(492,37,'水滴'+(Tn<0?'・氷の粒':''),BL,13,'start'):'');
 $('ktc1').firstChild.innerHTML=o;at('ktch',cx,cy);sw();
 $('ktcto').textContent=M.t+' ℃';$('ktcdo').textContent=M.d+' ℃';$('ktcgo').textContent=M.run?'止める':h>=HM?'もう一度上昇させる':'上昇させる';
 const P=Math.round(1013*Math.pow(1-h/44330,5.255)/10)*10,hu=cl?100:Math.min(99,Math.round(sat(M.d)/sat(Tn)*100));
 cellsV('ktccell',[['高さ',Math.round(h/100)*100+' m'],['まわりの気圧','約'+(h<50?1013:P)+' hPa'],['空気の温度',f1(Tn).replace('-','−')+' ℃'],['湿度',hu+' ％']]);
 put('ktcsay',cl?(bn===0?'地上の気温が露点と同じなので、地面の近くで水滴ができます。これが<b>霧</b>です。':`温度が<b>露点（${M.d}℃）</b>より下がり、水蒸気が<b>水滴</b>${Tn<0?'や<b>氷の粒</b>':''}になりました。これが<b>雲</b>です。雲ができるまでは100m上がるごとに約1℃下がるので、${M.t}℃から${M.d}℃まで${M.t-M.d}℃下がる<b>${bn}m</b>が、雲の底の高さです。`):h<50?'空気のかたまりを、上へ持ち上げてみよう。':'上空ほど<b>気圧が低い</b>ので、空気のかたまりは<b>膨張</b>します。膨張すると、<b>温度が下がります</b>（雲ができるまでは、100mで約1℃）。')};
animate($('ktc1'),step);
parts.cloudrise={get:()=>({v:M.w,r:M.t,d:M.d}),start:d=>{if(d){M.w=d.v;M.t=d.r;M.d=d.d}M.h=0;M.run=false;G.clear();M.key='';setv('ktct',M.t,1);setv('ktcd',M.d,1);step(0)}};
}

/* ---- 雲をつくる実験：フラスコと注射器 ---- */
{
const M={p:0,to:0,v:'n',w:'y',s:'y',drag:false,key:''},FX=180,FY=246,R=92,HX0=506,TR=84;
const s1=btns('ktdw',[['y','入れる'],['n','入れない']],()=>M.w,k=>{M.w=k;M.key=''}),s2=btns('ktds',[['y','入れる'],['n','入れない']],()=>M.s,k=>{M.s=k;M.key=''});
const s3=btns('ktdv',[['n','ふつうの速さ'],['s','スロー']],()=>M.v,k=>{M.v=k;M.key=''});
$('ktdpull').onclick=()=>{if(M.p>.98)M.p=0;M.to=1};$('ktdpush').onclick=()=>{M.to=0};
$('ktd1').innerHTML='<g></g>'+hit('ktdh',40);let gx0=0;
dragOn('ktd1','ktdh',p=>{M.p=M.to=clamp((p.x-gx0-HX0)/TR,0,1)},p=>{gx0=p.x-HX0-M.p*TR;M.drag=true},()=>{M.drag=false});
const FL=`M${FX-24} 100V${FY-R+4}A${R} ${R} 0 1 0 ${FX+24} ${FY-R+4}V100Z`;
const FP=[...Array(90)].map((_,i)=>{const a=i*2.39996,r=Math.sqrt((i+.5)/90)*(R-9);return[FX+Math.cos(a)*r,FY+Math.sin(a)*r,1.2+(i*7%4)*.5]});
const step=dt=>{if(!M.drag)M.p=M.v==='s'?M.p+clamp(M.to-M.p,-dt/8,dt/8):calm?M.to:ease(M.p,M.to,dt,7);
 const k=[M.p.toFixed(3),M.p%1===0,M.w,M.s,M.v].join();if(k===M.key)return;M.key=k;
 const p=M.p,T=25-6*p,dw=M.w==='y'?23:5,under=T<=dw,full=under?clamp((dw-T)/2.6,.12,1):0,fog=full*(M.s==='y'?1:.1),wy=FY+58,ww=Math.sqrt(R*R-58*58);
 let o=card()+`<defs><clipPath id="ktdc"><path d="${FL}"/></clipPath></defs><rect x="28" y="34" width="306" height="318" rx="10" fill="#33444e"/>`+tx(181,372,'後ろに黒い紙を置くと、白いくもりが見やすい',GY,13);
 // フラスコの中
 o+=`<path d="${FL}" fill="#4a5d68"/><g clip-path="url(#ktdc)">`;
 if(M.s==='y')o+=[0,1,2].map(i=>`<path d="M${FX-50+i*42} ${FY+40}q-18 -28 4 -52q22 -24 2 -52" fill="none" stroke="#c7d1d6" stroke-width="9" stroke-linecap="round" opacity="${(.2*(1-p*.6)).toFixed(2)}"/>`).join('');
 o+=`<rect x="60" y="90" width="240" height="260" fill="#fff" opacity="${(fog*.72).toFixed(3)}"/>`;
 if(fog>.02)for(let i=0;i<Math.round(FP.length*Math.min(1,fog*1.1));i++){const[x,y,q]=FP[(i*37)%90];if(y<wy-3)o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(q*1.5)}" fill="#fff" opacity=".95"/>`}
 if(M.w==='y')o+=`<rect x="60" y="${wy}" width="240" height="60" fill="#8fcdea"/>`+ln(FX-ww,wy,FX+ww,wy,'#d9f1fb',3);
 o+=`</g><path d="${FL}" fill="none" stroke="#dbe8ee" stroke-width="5" stroke-linejoin="round"/>`;
 // ゴム栓・管・注射器
 o+=`<path d="M${FX-6} 96V66Q${FX-6} 58 ${FX+4} 58H378" fill="none" stroke="#dbe8ee" stroke-width="11"/><path d="M${FX-6} 96V66Q${FX-6} 58 ${FX+4} 58H378" fill="none" stroke="#6b7d88" stroke-width="5"/>`;
 o+=`<path d="M${FX-30} 82H${FX+30}L${FX+23} 116H${FX-23}Z" fill="#b5563c" stroke="${INK}" stroke-width="2.5"/>`;
 const hx=386+p*TR;
 o+=`<path d="M366 50h16v-14h112v44H382V66H366Z" fill="#fff" stroke="none"/><rect x="382" y="36" width="${f1(hx-382)}" height="44" fill="${fog>.1?'#eef4f7':'#e8f4fb'}"/>`;
 o+=`<rect x="${f1(hx)}" y="38" width="12" height="40" rx="3" fill="${INK}"/><rect x="${f1(hx+12)}" y="51" width="${f1(HX0+p*TR-hx-18)}" height="14" fill="#c4d0d7" stroke="${INK}" stroke-width="2"/><rect x="${f1(HX0+p*TR-6)}" y="32" width="12" height="52" rx="5" fill="${OR}" stroke="${INK}" stroke-width="2.5"/>`;
 o+=`<path d="M366 50h16v-14h112v44H382V66H366Z" fill="none" stroke="#7d93a0" stroke-width="4" stroke-linejoin="round"/>`+tri(HX0+p*TR,58,'h',INK,p>.9?12:13);
 o+=tx(438,102,'注射器',INK,14)+tx(HX0+p*46+26,20,'取っ手',INK,13);
 // ラベル
 o+=(M.w==='y'?tx(FX,FY+82,'ぬるま湯',INK,13):'')+tx(FX+34,130,'ゴム栓',INK,13,'start');
 // 右：順番に進むようす
 o+=`<rect x="350" y="118" width="256" height="234" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+tx(478,146,`フラスコの中 ${f1(T)}℃`,RC,18);
 const on=[p>.05,p>.18,under,fog>.3];
 ['空気が膨張する','温度が下がる',M.w==='y'?'露点より低くなる':'露点まで下がらない',M.w==='n'?'くもらない':M.s==='y'?'水滴ができて白くくもる':'ほとんどくもらない'].forEach((s,i)=>{const y=162+i*47,a=on[i],bad=p>.6&&(i===2&&M.w==='n'||i===3&&fog<=.3);
  o+=`<rect x="364" y="${y}" width="228" height="35" rx="10" fill="${a?'#dff0b4':bad?'#fde8ea':'#f3f6f8'}" stroke="${a?INK:bad?RC:'#d3dde3'}" stroke-width="2"/><text x="478" y="${y+23}" text-anchor="middle" style="font-size:15px;font-weight:900;fill:${a?INK:bad?RC:'#6b7d88'}">${i===2&&M.w==='n'&&!bad?'露点より低くなる':i===3&&!a&&!bad?'水滴ができて白くくもる':s}</text>`+(i<3?`<path d="M471 ${y+36}h14l-7 9Z" fill="#6b7d88"/>`:'')});
 o+=`<rect x="30" y="386" width="560" height="52" rx="12" fill="#eaf4fb" stroke="${BL}" stroke-width="2.5"/>`+tx(310,418,p>.08?'引く ＝ 空気が上昇し、まわりの気圧が下がったときと同じ':'ピストンを引く前。フラスコの中はすき通っている',BL,17);
 $('ktd1').firstChild.innerHTML=o;at('ktdh',HX0+p*TR,58);s1();s2();s3();
 cellsV('ktdcell',[['フラスコの中の気圧',p>.08?'下がった':'もとのまま'],['空気の温度',f1(T)+' ℃']]);
 put('ktdsay',p<=.08?'ピストンを引くと、フラスコの中の空気が<b>膨張</b>して気圧が下がります。':M.w==='n'?'水がないと、空気にふくまれる<b>水蒸気が少ない</b>ので露点が低く、温度が下がってもくもりません。':M.s==='n'?'露点より低くなっても、<b>水滴の中心になる小さな粒</b>がないと、水滴はできにくくなります。線香のけむりを入れると、どうなるかな？':under?'空気が膨張して温度が<b>露点より低く</b>なり、水蒸気が小さな<b>水滴</b>になりました。けむりの粒は、水滴の<b>中心（核）</b>になります。ピストンを押すと、温度が上がって水滴は水蒸気にもどります。':'空気が膨張して、温度が下がり始めました。もっと引いてみよう。')};
animate($('ktd1'),step);
parts.cloudlab={get:()=>({v:M.w,s:M.s,z:M.v}),start:d=>{if(d){M.w=d.v;M.s=d.s;M.v=d.z}M.p=M.to=0;M.drag=false;M.key='';step(0)}};
}

/* ---- 等圧線と風 ---- */
{
const M={a:14,x:300,y:200,ro:'y',q:null,pick:null,run:false,P:[],key:'',iso:'',lk:''},G=glide(),H=[150,130],L=[470,250],S2=2*125*125;
inp('ktja',v=>{M.a=v;M.q=null},G.live('a'));
const sr=btns('ktjr',[['y','考える（実際の風）'],['n','考えない']],()=>M.ro,k=>{M.ro=k;M.P=[];M.key=''});
$('ktjgo').onclick=()=>{M.q=null;M.run=!M.run;M.key=''};
$('ktj1').innerHTML='<defs><clipPath id="ktjc"><rect width="620" height="372" rx="18"/></clipPath></defs><g></g>'+hit('ktjh',36);
const F=(x,y)=>1012+G.V.a*(Math.exp(-((x-H[0])**2+(y-H[1])**2)/S2)-Math.exp(-((x-L[0])**2+(y-L[1])**2)/S2));
// 風：気圧の高い方から低い方へ。地球の自転で少し右にそれる
const wind=(x,y)=>{const e=2,gx=-(F(x+e,y)-F(x-e,y))/(2*e),gy=-(F(x,y+e)-F(x,y-e))/(2*e),q=M.ro==='y'?.6:0,c=Math.cos(q),s=Math.sin(q);return[gx*c-gy*s,gx*s+gy*c]};
dragOn('ktj1','ktjh',p=>{M.x=clamp(p.x,40,580);M.y=clamp(p.y,40,335)},()=>{M.q=null});
// 気圧を読む問題：細い等圧線の上に地点を置く。答えのあと、太い線から1本ずつたどる
const grad=(x,y)=>{const e=1,a=(F(x+e,y)-F(x-e,y))/2,b=(F(x,y+e)-F(x,y-e))/2;return[a,b,Math.hypot(a,b)]};
const trail=(x,y,to)=>{const P=[[x,y]],D=[];let v=Math.round(F(x,y)),up=to>v?1:-1,nx=v+4*up;for(let i=0;i<400;i++){const[a,b,g]=grad(x,y);if(g<1e-3)break;x+=a/g*up*1.5;y+=b/g*up*1.5;P.push([x,y]);if((F(x,y)-nx)*up>=0){D.push([x,y,nx]);if(nx===to)break;nx+=4*up}}return{P,D}};
const ask=()=>{const far=Math.random()<.6;M.run=false;M.P=[];M.a=14+Math.floor(Math.random()*9);G.clear();G.V.a=M.a;setv('ktja',M.a,1);for(let n=0;n<500;n++){let x=60+Math.random()*500,y=95+Math.random()*190;const v=Math.round(F(x,y)/4)*4;if(v%20===0||far&&n<300&&Math.abs(v-Math.round(v/20)*20)<8)continue;for(let i=0;i<12;i++){const[a,b,g]=grad(x,y);if(g<.02)break;const d=(v-F(x,y))/g;x+=a/g*d;y+=b/g*d}
  const b0=Math.round(v/20)*20,T=trail(x,y,b0);if(Math.abs(F(x,y)-v)<.05&&x>60&&x<560&&y>95&&y<290&&Math.abs(x-310)>46&&Math.hypot(x-H[0],y-H[1])>46&&Math.hypot(x-L[0],y-L[1])>46&&T.D.length&&T.D.at(-1)[2]===b0&&T.P.every(p=>p[0]>14&&p[0]<606&&p[1]>14&&p[1]<360)&&Math.hypot(x-M.x,y-M.y)>60){M.x=x;M.y=y;const S=new Set([v]);for(const e of(Math.random()<.5?[4,-4,v>b0?-2*(v-b0):2*(b0-v),8,-8]:[-4,4,v>b0?-(v-b0)/2:(b0-v)/2,-8,8]))if(S.size<4)S.add(v+e);M.q={v,b:b0,T,O:[...S].sort((a,b)=>a-b),d:0};M.pick=null;break}}M.key=''};
$('ktjask').onclick=ask;$('ktjans').onclick=()=>{if(M.q&&!M.q.d){M.q.d=1}else M.q=null;M.key=''};
$('ktjop').onclick=e=>{const b=e.target.closest('button');if(!b||!M.q||M.q.d)return;M.pick=+b.dataset.k;M.q.d=1;M.key=''};
const born=()=>({x:20+Math.random()*580,y:15+Math.random()*340,t:Math.random()*2.5,q:[]});
const step=dt=>{const g=G.step({a:M.a},dt);
 if(M.run){while(M.P.length<70)M.P.push(born());M.P.forEach((p,i)=>{const[u,v]=wind(p.x,p.y);p.q.push([p.x,p.y]);if(p.q.length>22)p.q.shift();p.x+=u*dt*620;p.y+=v*dt*620;p.t+=dt;if(p.t>3||p.x<0||p.x>620||p.y<0||p.y>372||Math.hypot(p.x-L[0],p.y-L[1])<16)M.P[i]={...born(),t:0}})}
 const k=[g,M.x.toFixed(1),M.y.toFixed(1),M.ro,M.q?M.q.v+'/'+M.q.d:'',M.pick,M.run,M.run?M.P[0].t:''].join();if(k===M.key)return;M.key=k;
 if(M.lk!==g){M.lk=g;const C=contour(F,0,0,620,372,62,38,LV);M.iso=isoPath(C)}
 let o=`<rect width="620" height="450" rx="18" fill="#f3f8fa"/><g clip-path="url(#ktjc)"><rect width="620" height="372" fill="#e8f3ea"/><path d="M0 0H620V60Q560 110 600 180T590 372H0Z" fill="#eef6ea"/>${M.iso}</g>`;
 // 太い等圧線の数値：地点や凡例とぶつからない所に書く
 for(const v of[1000,1020]){const c=v>1012?H:L;let bs=null,bd=-1;for(let a=0;a<16;a++){const ux=Math.cos(a*Math.PI/8),uy=Math.sin(a*Math.PI/8);let q=20;while(q<330&&(F(c[0]+ux*q,c[1]+uy*q)-v)*(v>1012?1:-1)>0)q+=2;const x=c[0]+ux*q,y=c[1]+uy*q;if(q>=330||q<42||x<30||x>590||y<20||y>352||(!M.q&&(M.x<250&&M.y>270?x>350:x<272)&&y>290))continue;const D=Math.min(170,Math.hypot(x-M.x,y-M.y))-(a%4?0:-6);if(D>bd){bd=D;bs=[x,y]}}if(bs)o+=tx(bs[0],bs[1]+5,v,INK,16)}
 if(M.run)o+=M.P.map(p=>p.q.length>1?`<path d="${p.q.map((a,i)=>(i?'L':'M')+f1(a[0])+' '+f1(a[1])).join('')}" fill="none" stroke="${BL}" stroke-width="2.6" stroke-linecap="round" opacity="${clamp(Math.min(.8,p.t*2,(3-p.t)*2),0,1).toFixed(2)}"/>`+(([x1,y1],[x2,y2])=>{const L=Math.hypot(x2-x1,y2-y1)||1,a=(x2-x1)/L,b=(y2-y1)/L;return`<path d="M${f1(x2+a*7)} ${f1(y2+b*7)}L${f1(x2-b*4.5)} ${f1(y2+a*4.5)}L${f1(x2+b*4.5)} ${f1(y2-a*4.5)}Z" fill="${BL}" opacity="${clamp(Math.min(.9,p.t*2,(3-p.t)*2),0,1).toFixed(2)}"/>`})(p.q[Math.max(0,p.q.length-4)],p.q.at(-1)):'').join('');
 o+=HL(...H,'高',M.q?'':Math.round(1012+G.V.a*.98)+'hPa')+HL(...L,'低',M.q?'':Math.round(1012-G.V.a*.98)+'hPa');
 const[u,v]=wind(M.x,M.y),sp=Math.hypot(u,v),f=clamp(Math.round(sp*32),0,9),n=sp>1e-4?[u/sp,v/sp]:[0,0],P=F(M.x,M.y),d=(Math.round((Math.atan2(-u,v)/D2R+360)/22.5))%16,len=f?26+f*13:0;
 if(M.q){const Q=M.q,n=(Q.v-Q.b)/4,e0=Q.T.D.at(-1),l0=Math.hypot(e0[0]-M.x,e0[1]-M.y)||1,dx0=(e0[0]-M.x)/l0,dy0=(e0[1]-M.y)/l0,[ax,ay]=[[0,-34],[0,34],[-68,0],[68,0]].map(([u,w])=>{const x=M.x+u,y=M.y+w,D=(p,k=1)=>Math.hypot((p[0]-x)/2.2,p[1]-y)*k;return[Math.min(D(H),D(L),Q.d?D(e0,1.2):99,Q.d?(k=>D([e0[0]+dy0*30*k,e0[1]-dx0*20*k],1.2))(Q.T.D.length%2?1:-1):99,Q.d?D([(e0[0]+M.x)/2,(e0[1]+M.y)/2],1.3):99,x<54||x>566?0:99,u||w>0?34:36),x,y]}).sort((a,b)=>b[0]-a[0])[0].slice(1);
  if(Q.d){o+=`<path d="${Q.T.P.map((p,i)=>(i?'L':'M')+f1(p[0])+' '+f1(p[1])).join('')}" fill="none" stroke="${RC}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/>`;Q.T.D.forEach(([x,y,v],i)=>{const sd=i%2?-1:1,g=dy0*sd,h=-dx0*sd;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="#fff" stroke="${RC}" stroke-width="3.5"/>`+tx(x+g*30,y+h*20+6,v,RC,v===Q.b?18:15)})}
  o+=`<circle cx="${f1(M.x)}" cy="${f1(M.y)}" r="11" fill="${OR}" stroke="#fff" stroke-width="3.5"/>`+box(clamp(ax-46,8,516),ay-14,92,[Q.d?`A：${Q.v}hPa`:'A：？hPa'],Q.d?RC:INK);
  o+=Q.d?strip((M.pick===null?'':M.pick===Q.v?'正解！　':'おしい！　')+`${Q.b} ${n>0?'＋':'−'} 4 × ${Math.abs(n)} ＝ ${Q.v}hPa`,`太い線（${Q.b}hPa）から、気圧の${n>0?'高':'低'}いほうへ ${Math.abs(n)}本目`,382,20):strip('A地点の気圧は何hPa？','太い線の数字から、4hPaごとに数えよう',382,21)}
 else{
 if(f){if(M.ro==='y'){const c=Math.cos(-.6),s=Math.sin(-.6),g0=[n[0]*c-n[1]*s,n[0]*s+n[1]*c],q=len*.95;o+=`<g opacity=".85"><path d="M${f1(M.x)} ${f1(M.y)}L${f1(M.x+g0[0]*q)} ${f1(M.y+g0[1]*q)}" stroke="${INK}" stroke-width="3.5" stroke-dasharray="7 6" fill="none"/></g>`+arrow(M.x+g0[0]*(q-3),M.y+g0[1]*(q-3),M.x+g0[0]*(q+13),M.y+g0[1]*(q+13),INK,4.5);
   const r0=len*.62,sx=M.x+g0[0]*r0,sy=M.y+g0[1]*r0,ex=M.x+n[0]*r0,ey=M.y+n[1]*r0;if(f>=3)o+=`<path d="M${f1(sx)} ${f1(sy)}A${f1(r0)} ${f1(r0)} 0 0 1 ${f1(ex)} ${f1(ey)}" fill="none" stroke="${OR}" stroke-width="4"/>`;}
  o+=arrow(M.x,M.y,M.x+n[0]*(len+8),M.y+n[1]*(len+8),RC,9)}
 o+=`<circle cx="${f1(M.x)}" cy="${f1(M.y)}" r="12" fill="${OR}" stroke="#fff" stroke-width="3.5"/>`+tri(M.x,M.y,'h',INK,18)+tri(M.x,M.y,'v',INK,18);
 {const y=M.ro==='y',h=y?52:30,ly=364-h,q=M.x<250&&M.y>270?374:8;o+=`<rect x="${q}" y="${ly}" width="238" height="${h}" rx="10" fill="#fff" fill-opacity=".93" stroke="#c8d6de" stroke-width="2"/>`+arrow(q+12,ly+15,q+48,ly+15,RC,6)+tx(q+58,ly+20,y?'実際の風':'風',RC,14,'start')+(y?ln(q+12,ly+37,q+36,ly+37,INK,3,'stroke-dasharray="6 5"')+arrow(q+36,ly+37,q+48,ly+37,INK,4)+tx(q+58,ly+42,'気圧の差でおされる向き',INK,14,'start'):'')}
 const bx=clamp(M.x-52,8,508),by=M.y>92?M.y-78:M.y+34;o+=box(bx,by,104,[`${Math.round(P)} hPa`,f?`${DIR[d]}の風 ${f}`:'ほぼ無風']);
 o+=strip(f>=5?'等圧線の間かくがせまい → 風が強い':f>=1?'等圧線の間かくが広い → 風が弱い':'気圧の差がほとんどない → 風がふかない',M.ro==='y'?'気圧の高いほうから低いほうへおされ、地球の自転で右にそれる':'自転を考えないと、等圧線に直角に、高いほうから低いほうへふく',382,20);
 }
 $('ktj1').children[1].innerHTML=o;at('ktjh',M.x,M.y);sr();$('ktjqb').hidden=!M.q;if(M.q)put('ktjop',M.q.O.map(v=>`<button data-k="${v}" class="${M.q.d?(v===M.q.v?'ok':v===M.pick?'ng':''):''}">${v}hPa</button>`).join(''));$('ktjask').textContent=M.q?'次の問題':'気圧を読む問題';$('ktjans').textContent=M.q&&M.q.d?'問題をやめる':'答えを見る';$('ktjans').disabled=!M.q;$('ktjao').textContent=Math.round(M.a*1.96)+' hPa';$('ktjgo').textContent=M.run?'風を止める':'風をふかせる';
 cellsV('ktjcell',M.q&&!M.q.d?[['地点の気圧','？'],['風向と風力','？']]:[['地点の気圧',Math.round(P)+' hPa'],['風向と風力',f?DIR[d]+'・'+f:'風力0']]);
 put('ktjsay','気圧の等しい地点を結んだ線が<b>等圧線</b>です。1000hPaを基準に<b>4hPaごと</b>に引き、<b>20hPaごと</b>に太くします。2地点の気圧の差が大きいほど、等圧線の間かくがせまくなり、強い風がふきます。<br>空気は、気圧の高いほうから低いほうへ<b>等圧線に直角に</b>おされます（黒い点線）。でも実際の風（赤）は、<b>地球の自転</b>のえいきょうで進む向きの<b>右へそれ</b>、等圧線をななめに横切ります。だから低気圧のまわりの風は、<b>反時計回り</b>にふきこみます。（北半球の場合）')};
animate($('ktj1'),step);
parts.isobar={get:()=>({p:M.a,x:M.x,z:M.y,v:M.ro}),start:d=>{if(d){M.a=d.p;M.x=d.x;M.y=d.z;M.ro=d.v}M.run=false;M.q=null;M.pick=null;M.P=[];G.clear();M.key=M.lk='';setv('ktja',M.a,1);step(0)}};
}

/* ---- 高気圧と低気圧：上から見た図と横から見た図で、同じ空気のつぶを動かす ---- */
{
const M={s:.35,run:false,key:''},G=glide(),CX=[160,460],CY=112,GY0=352,RR=84;
inp('ktks',v=>{M.s=v/100;M.run=false},v=>v===null?G.free('s'):G.hold('s',v/100));
$('ktkgo').onclick=()=>{M.run=!M.run;M.key=''};
// s：0〜1。低気圧は「地上で集まる→上昇」、高気圧は「下降→地上で広がる」
const plan=(hi,a0,q)=>{const r=hi?10+(RR-6)*q:10+(RR-6)*(1-q),a=a0+(hi?1.15*q:-1.15*q);return[r*Math.cos(a),r*Math.sin(a)]};
const sec=(hi,sd,s)=>{const c=hi?1-s:s,q=clamp(c/.55,0,1),u=clamp((c-.55)/.45,0,1);return[sd*(118*(1-q)+16*q-0*u),-14-u*88]};
const spiral=(hi,cx)=>[0,1,2,3].map(i=>{const a0=i*Math.PI/2+.5,P=[...Array(15)].map((_,j)=>plan(hi,a0,.08+j/14*.84)),e=P.at(-1),b=P.at(-5);return`<path d="${P.slice(0,-4).map((p,j)=>(j?'L':'M')+f1(cx+p[0])+' '+f1(CY+p[1])).join('')}" fill="none" stroke="${hi?BL:RC}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`+arrow(cx+b[0],CY+b[1],cx+e[0],CY+e[1],hi?BL:RC,5,.75)}).join('');
const step=dt=>{if(M.run){M.s=(M.s+dt*.17)%1;G.V.s=M.s;setv('ktks',M.s*100,1)}
 const k=[M.run?M.s:G.step({s:M.s},dt),M.run].join();if(k===M.key)return;M.key=k;const s0=G.V.s;let o=card();
 const PH=[2/3,1/3,0].map(h=>[(s0+h)%1,h]),fade=s=>(sm(s,0,.09)*(1-sm(s,.9,1))).toFixed(2),ball=(x,y,s,h)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${h?6.5:8}" fill="${h?'#f3b27e':OR}" stroke="#fff" stroke-width="2.5" opacity="${fade(s)}"/>`;
 [1,0].forEach((hi,i)=>{const cx=CX[i],c=hi?BL:RC;
  o+=`<rect x="${cx-146}" y="8" width="292" height="208" rx="14" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+[RR+10,62,32].map((r,j)=>`<circle cx="${cx}" cy="${CY}" r="${r}" fill="none" stroke="#8a9aa3" stroke-width="${j===1?3:1.6}"/>`).join('')+tx(cx-138,28,'上から見た図',GY,12,'start')+tx(cx+130,28,'北↑',GY,12,'end');
  o+=spiral(hi,cx);
  for(const[s,h]of PH){const q=hi?clamp((s-.45)/.55,0,1):clamp(s/.55,0,1);if(hi?s>=.45:s<=.55)for(let j=0;j<4;j++){const p=plan(hi,j*Math.PI/2+.5,q);o+=ball(cx+p[0],CY+p[1],hi?.1+(s-.45)/.55*.9:s/.55*.9,h)}}
  o+=HL(cx,CY,hi?'高':'低');
  // 横から
  o+=`<rect x="${cx-146}" y="222" width="292" height="150" rx="14" fill="${hi?'#d8effb':'#dfe8ed'}" stroke="#c8d6de" stroke-width="2"/><path d="M${cx-146} ${GY0}h292v6a14 14 0 0 1 -14 14h-264a14 14 0 0 1 -14 -14Z" fill="#b9d58c"/>`+tx(cx-138,241,'横から見た図',GY,12,'start');
  if(hi)o+=sunny(cx+108,254,12);else{const w=1;o+=cloud(cx+16,264,124,'#eef2f4','#9dafba')+(w>.02?[0,1,2,3,4,5,6].map(j=>drop(cx-32+j*17,290+j%2*10,.6)).join(''):'')}
  const Y=GY0-14;o+=hi?arrow(cx,264,cx,328,BL,9,.6)+arrow(cx-22,Y,cx-122,Y,BL,7,.6)+arrow(cx+22,Y,cx+122,Y,BL,7,.6):arrow(cx,332,cx,286,RC,9,.6)+arrow(cx-122,Y,cx-22,Y,RC,7,.6)+arrow(cx+122,Y,cx+22,Y,RC,7,.6);
  o+=tx(cx+(hi?-32:-24),hi?296:318,hi?'下降気流':'上昇気流',c,15,'end');
  for(const[s,h]of PH)for(const sd of[-1,1]){const p=sec(hi,sd,s);o+=ball(cx+p[0],GY0+p[1],s,h)}
 });
 o+=tx(160,398,'高気圧',BL,19)+tx(160,420,'時計回りにふき出す・晴れやすい',INK,14)+tx(460,398,'低気圧',RC,19)+tx(460,420,'反時計回りにふきこむ・雲ができやすい',INK,14)+ln(310,384,310,436,'#c8d6de',2);
 $('ktk1').innerHTML=o;$('ktkgo').textContent=M.run?'止める':'空気を動かす';
 put('ktksay','まわりより気圧が高い所を<b>高気圧</b>、低い所を<b>低気圧</b>といいます。<br><b>高気圧</b>：中心の<b>下降気流</b>が、地上で<b>時計回り</b>にふき出します。下降する空気は温度が上がるので、雲が消えて晴れやすくなります。<br><b>低気圧</b>：まわりから<b>反時計回り</b>にふきこんだ空気が、中心で<b>上昇気流</b>になります。上昇した空気は冷えて、雲ができやすくなります。（北半球の場合）')};
animate($('ktk1'),step);
parts.highlow={get:()=>({y:Math.round(M.s*100)}),start:d=>{if(d)M.s=d.y/100;M.run=false;G.clear();M.key='';setv('ktks',M.s*100,1);step(0)}};
}

/* ---- 前線のでき方：水そうの実験 ---- */
{
const M={l:0,to:0,s:0,drag:false,g:0,key:''},X0=56,X1=564,Y1=92,Y0=330,XC=310;
$('ktlgo').onclick=()=>{M.to=1};$('ktlre').onclick=()=>{M.l=M.to=M.s=0;M.key=''};
$('ktl1').innerHTML='<g></g>'+hit('ktlh',40);
dragOn('ktl1','ktlh',p=>{M.l=M.to=clamp((M.g-p.y)/190,0,1)},p=>{M.g=p.y+M.l*190;M.drag=true},()=>{M.drag=false;M.to=M.l>.15?1:0});
const HT=Y0-Y1,ix=z=>XC+M.s*200*(1-2*z)*(1-.18*Math.sin(z*Math.PI)*0)+M.s*14*Math.sin(z*Math.PI*2);
const DOT=[...Array(110)].map((_,i)=>[(i*.61803)%1,(i*.41421)%1]);
const step=dt=>{if(!M.drag)M.l=calm?M.to:ease(M.l,M.to,dt,5);if(M.l>.12)M.s=Math.min(1,M.s+dt*.3*M.l*(1.15-M.s));
 if(M.s>.985)M.s=1;const k=[M.l.toFixed(3),M.l%1===0,M.s.toFixed(3),M.s%1===0].join();if(k===M.key)return;M.key=k;
 const s=M.s,P=[...Array(21)].map((_,i)=>[ix(i/20),Y0-i/20*HT]);let o=card();
 o+=`<rect x="${X0}" y="${Y1}" width="${X1-X0}" height="${HT}" fill="#fbd3b4"/><path d="M${X0} ${Y0}L${P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}L${X0} ${Y1}Z" fill="#9fc8ee"/>`;
 // 空気の粒（それぞれの空気の中に、いつも同じ数だけ散らばる）
 DOT.forEach(([u,z],i)=>{const zz=.05+z*.9,b=ix(zz),cold=i%2===0,x=cold?X0+10+u*(b-X0-20):b+10+u*(X1-b-20);if(cold?b>X0+24:b<X1-24)o+=`<circle cx="${f1(x)}" cy="${f1(Y0-zz*HT)}" r="4" fill="${cold?BL:'#e0602a'}" opacity=".65"/>`});
 if(s>.06)o+=`<path d="M${P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="10 6"/>`;
 // 雲：暖かい空気がもち上げられた所
 // 仕切り
 const ly=Y1-34-M.l*190+190*0,ph=HT+30;o+=`<defs><clipPath id="ktlc"><rect x="0" y="-300" width="620" height="${Y0+300}"/></clipPath></defs>`;
 o+=`<path d="M${X0} ${Y1-18}V${Y0}H${X1}V${Y1-18}" fill="none" stroke="#7d93a0" stroke-width="7" stroke-linejoin="round"/>`;
 const top=Math.max(18,Y1-30-M.l*60),bot=Y0-M.l*(HT+14);if(bot>top)o+=`<rect x="${XC-4}" y="${f1(top)}" width="8" height="${f1(bot-top)}" fill="#5c6f7a"/>`;
 o+=`<rect x="${XC-34}" y="${f1(top-6)}" width="68" height="16" rx="8" fill="${OR}" stroke="${INK}" stroke-width="2.5"/>`+(s<.02?tri(XC,top+2,'v',INK,12)+tx(XC+48,top+8,'仕切り（上へ引く）',INK,14,'start'):'');
 // ラベルと動き
 const mv=s>.02&&s<.97;
 o+=tx(X0+92-s*20,Y0-20,'冷たい空気',BL,17)+tx(X0+92-s*20,Y0-2-0,'',BL,13)+tx(X1-92+s*10,Y1+34,'暖かい空気',"#c4481a",17);
 if(mv)o+=arrow(ix(.12)-70,Y0-46,ix(.12)-4,Y0-46,BL,9)+arrow(ix(.82)+70,Y1+58,ix(.82)+6,Y1+58,'#e0602a',9);
 if(s>.35){const a=sm(s,.35,.6),q=ix(.5);o+=`<g opacity="${a.toFixed(2)}">`+box(q+34,Y0-HT*.5-16,76,['前線面'])+ln(q+4,Y0-HT*.5,q+34,Y0-HT*.5,INK,2)+`<circle cx="${f1(ix(0))}" cy="${Y0}" r="9" fill="${RC}" stroke="#fff" stroke-width="3"/>`+tx(ix(0),Y0+28,'前線（地面と交わる所）',RC,14)+`</g>`}
 o+=tx(X0,Y1-32,'水そう',GY,13,'start');
 o+=strip(s<.02?'仕切りの左は冷たい空気、右は暖かい空気':s<.97?'冷たい空気が、暖かい空気の下にもぐりこむ':'すぐには混じり合わず、境の面（前線面）ができる',s<.02?'仕切りを上げると、どうなるかな？':'冷たい空気のほうが密度が大きい（重い）',382,20);
 $('ktl1').firstChild.innerHTML=o;at('ktlh',XC,top+2);$('ktlgo').disabled=M.to===1;
 put('ktlsay',s<.02?'気温や湿度がほぼ同じ空気の大きなかたまりを<b>気団</b>といいます。この実験では、左が<b>寒気</b>、右が<b>暖気</b>の代わりです。':'性質のちがう空気がふれ合っても、すぐには混じりません。その境の面を<b>前線面</b>、前線面が地面と交わる線を<b>前線</b>といいます。暖かい空気は前線面にそって<b>上へおし上げられる</b>ので、前線の近くでは<b>雲</b>ができやすくなります。')};
animate($('ktl1'),step);
parts.frontform={get:()=>({}),start:()=>{M.l=M.to=M.s=0;M.drag=false;M.key='';step(0)}};
}

/* ---- 寒気と暖気のおし合い：矢印の長さ（強さ）を変えると、前線の種類と動きが変わる ---- */
{
const M={c:3,w:3,x:310,d:0,key:''},G=glide(),X0=14,X1=606,Y0=344,Y1=150,ST=250,XA=170,XB=450;
inp('ktsc',v=>{M.c=v},G.live('c'));inp('ktsw',v=>{M.w=v},G.live('w'));
$('ktsre').onclick=()=>{M.x=310;M.key=''};
$('kts1').innerHTML='<g></g>'+hit('ktsa',34)+hit('ktsb',34);
const LC=v=>24+v*14;
dragOn('kts1','ktsa',p=>{const r=clamp((p.x-24-24)/14,1,5);G.hold('c',r);M.c=Math.round(r);setv('ktsc',M.c,1)},null,()=>G.free('c'));
dragOn('kts1','ktsb',p=>{const r=clamp((596-p.x-24)/14,1,5);G.hold('w',r);M.w=Math.round(r);setv('ktsw',M.w,1)},null,()=>G.free('w'));
const step=dt=>{const g=G.step({c:M.c,w:M.w},dt),df=M.c-M.w;M.d=calm?clamp(df,-2,2)/2:ease(M.d,clamp(df,-2,2)/2,dt,2.2);M.x=clamp(M.x+df*dt*11,XA,XB);
 const k=[g,M.x.toFixed(1),M.d.toFixed(3),M.d%1===0].join();if(k===M.key)return;M.key=k;
 const X=M.x,d=M.d,H=Y0-Y1,cd=clamp(d,0,1),wd=clamp(-d,0,1);
 // 前線面：寒冷前線は急、停滞前線と温暖前線はゆるやか
 const sf=x=>{const u=Math.max(0,X-x);return Y0-((1-cd)*u*(.42-.08*wd)+cd*Math.pow(u,.62)*9.5)};
 let o=card(),P=[];for(let x=X;x>=X0-8;x-=6)P.push([x,sf(x)]);const pp=P.map(p=>f1(p[0])+' '+f1(p[1])).join('L');
 // 上：天気図の記号
 o+=`<defs><clipPath id="ktsk"><rect x="${X0}" y="10" width="${X1-X0}" height="104" rx="12"/></clipPath><clipPath id="ktsl"><rect x="${X0}" y="${Y1}" width="${X1-X0}" height="${H}"/></clipPath></defs><g clip-path="url(#ktsk)"><rect x="${X0}" y="10" width="${f1(X-X0)}" height="104" fill="#a9cdf0"/><rect x="${f1(X)}" y="10" width="${f1(X1-X)}" height="104" fill="#fcdcc2"/>`;
 const rw=cd*56+(1-cd)*170;o+=`<rect x="${f1(X-rw)}" y="10" width="${f1(rw)}" height="104" fill="${BL}" opacity="${(.2+.22*cd).toFixed(2)}"/>`;
 const type=df>0?'cold':df<0?'warm':'stat',L=[...Array(12)].map((_,i)=>[X,8+i*10]);o+=front(L,type,type==='warm'?1:-1,27)+'</g>'+tx(X0+10,30,'天気図（上から見た図）',GY,12,'start')+tx(44,72,'寒気',BL,16)+tx(576,72,'暖気',"#c4481a",16);
 if(df)o+=arrow(X+(df>0?22:-22),62,X+(df>0?22+16+Math.abs(df)*12:-22-16-Math.abs(df)*12),62,OR,8);
 o+=tx(X0+10,Y1-8,'断面（横から見た図）',GY,12,'start')+ln(X,114,X,Y0,INK,1.6,'stroke-dasharray="3 6"');
 // 下：断面
 o+=`<g clip-path="url(#ktsl)"><rect x="${X0}" y="${Y1}" width="${X1-X0}" height="${H}" fill="#fcdcc2"/><path d="M${pp}L${X0-10} ${Y0}Z" fill="#a9cdf0"/>`;
 if(cd<.98)for(let i=0;i<9;i++){const x=X-16-i*(26+6*wd);o+=cloud(x,sf(x)-14,i<6?64:46,i<6?'#dfe5e9':'#fff',i<6?'#9fb0ba':'#c5d2d9',1-cd)}
 if(cd>.02)o+=`<g opacity="${cd.toFixed(2)}">`+[[-8,0,60],[-14,28,66],[-6,56,62],[-16,84,76],[-12,112,104],[-14,146,120]].map(a=>cloud(X+a[0],Y0-40-a[1],a[2],'#e3e9ed','#94a6b1')).join('')+'</g>';
 if(cd<.98)for(let i=0;i<13;i++){const x=X-28-i*12,t=Y0-sf(x);if(t>18&&x>X0)o+=ln(x,Y0-Math.min(26,t-8)+(i*5)%6,x-2,Y0-6,'#5b93c9',1.8,`opacity="${(1-cd).toFixed(2)}"`)}
 if(cd>.02)for(let i=0;i<10;i++){const x=X-48+i*5.2;o+=ln(x,Y0-28+(i*7)%12,x-4,Y0-10+(i*7)%10,BL,3.4,`opacity="${cd.toFixed(2)}"`)}
 o+=`<path d="M${pp}" fill="none" stroke="${type==='cold'?BL:type==='warm'?RC:INK}" stroke-width="4.5"/></g><rect x="${X0}" y="${Y0}" width="${X1-X0}" height="14" rx="4" fill="#a5cc78"/>`;
 o+=type==='cold'?`<path d="M${f1(X-8)} ${Y0+13}l8 -15l8 15Z" fill="${BL}" stroke="#fff" stroke-width="1.5"/>`:type==='warm'?`<path d="M${f1(X-9)} ${Y0+13}a9 9 0 0 1 18 0Z" fill="${RC}" stroke="#fff" stroke-width="1.5"/>`:`<path d="M${f1(X-9)} ${Y0+13}a9 9 0 0 1 9 -9v9Z" fill="${RC}"/><path d="M${f1(X)} ${Y0+13}v-13l9 13Z" fill="${BL}"/>`;
 // 寒気・暖気の強さの矢印（先を引っぱれる）
 const ya=Y0-24,ca=24+LC(G.V.c),wa=596-LC(G.V.w);o+=arrow(24,ya,ca+34,ya,BL,14,.95)+arrow(596,ya,wa-34,ya,'#e0602a',14,.95);
 o+=`<circle cx="${f1(ca)}" cy="${ya}" r="10" fill="#fff" stroke="${BL}" stroke-width="4"/>`+tri(ca,ya,'h','#fff',13).replace('stroke="#fff"','stroke="none"')+`<circle cx="${f1(wa)}" cy="${ya}" r="10" fill="#fff" stroke="#e0602a" stroke-width="4"/>`+tri(wa,ya,'h','#fff',13).replace('stroke="#fff"','stroke="none"')+tx(26,ya-20,'寒気がおす力',BL,14,'start')+tx(594,ya-20,'暖気がおす力',"#c4481a",14,'end');
 // 観測地点
 const cold=ST<X,dist=X-ST,rain=cd>.5?dist>-6&&dist<56:dist>14&&dist<176;
 o+=ln(ST,Y0+2,ST,Y0+2,INK,1)+`<circle cx="${ST}" cy="${Y0}" r="7.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/>`+tx(ST,Y0+29,'観測地点',INK,13);
 const end=M.x<=XA||M.x>=XB,S=type==='cold'?['寒冷前線：寒気が暖気をおし上げながら進む','急な上昇気流 → 積乱雲 → せまい範囲に強い雨']:type==='warm'?['温暖前線：暖気が寒気の上にはい上がりながら進む','ゆるやかな上昇気流 → 乱層雲 → 広い範囲に弱い雨']:['停滞前線：おす力が同じくらいで、ほとんど動かない','同じ所で、雨が長く続く'];
 o+=strip(S[0],S[1],384,19).replace('height="60"','height="58"');
 $('kts1').firstChild.innerHTML=o;at('ktsa',ca,ya);at('ktsb',wa,ya);$('ktsco').textContent=M.c;$('ktswo').textContent=M.w;
 cellsV('ktscell',[['前線の種類',type==='cold'?'寒冷前線':type==='warm'?'温暖前線':'停滞前線'],['前線の動き',df?(end?'はしまで来た':df>0?'暖気のほうへ':'寒気のほうへ'):'ほとんど動かない'],['観測地点の気温',cold?'低い（寒気の中）':'高い（暖気の中）'],['観測地点の天気',rain?(cd>.5?'強い雨':'弱い雨'):'雨はふっていない']]);
 put('ktssay','前線の種類は、<b>寒気と暖気のどちらが強くおすか</b>で決まります。<br>寒気が強い → <b>寒冷前線</b>が暖気のほうへ進む<br>暖気が強い → <b>温暖前線</b>が寒気のほうへ進む<br>同じくらい → <b>停滞前線</b>。まったく動かないわけではなく、強さが少し変わると、ゆっくり動きます。')};
animate($('kts1'),step);
parts.frontpush={get:()=>({n:M.c,m:M.w}),start:d=>{if(d){M.c=d.n;M.w=d.m}M.x=310;M.d=clamp(M.c-M.w,-2,2)/2;G.clear();M.key='';setv('ktsc',M.c,1);setv('ktsw',M.w,1);step(0)}};
}

/* ---- 前線の形：天気図と断面で共通に使う。L は低気圧の中心、yt は閉塞が終わる所 ---- */
const FR={xc:(y,L,k)=>L[0]-k*(1.05*(y-L[1])+.0052*(y-L[1])**2),xw:(y,L,k)=>L[0]+k*(.9*(y-L[1])+.0062*(y-L[1])**2)};
/* 断面：地上の前線の位置 xc（寒冷）・xw（温暖）。h0 は暖気の底の高さ（前線より北側や閉塞のとき） */
const section=(xc,xw,h0,Y0,Y1,x0,x1,id,o2={})=>{const H=Y0-Y1,cf=x=>Y0-h0-Math.min(H+20,Math.pow(Math.max(0,xc-x),.62)*9.5),wf=x=>Y0-h0-Math.min(H+20,(x-xw)*.42),c=[],w=[];for(let x=xc;x>=x0;x-=6)c.push([x,cf(x)]);for(let x=xw;x<=x1;x+=10)w.push([x,wf(x)]);w.push([x1,wf(x1)]);c.push([x0,cf(x0)]);const p=P=>P.map(q=>f1(q[0])+' '+f1(q[1])).join('L');
 let o=`<defs><clipPath id="${id}"><rect x="${x0}" y="${Y1}" width="${x1-x0}" height="${H}"/></clipPath></defs><g clip-path="url(#${id})"><rect x="${x0}" y="${Y1}" width="${x1-x0}" height="${H}" fill="#fcdcc2"/><path d="M${p(c)}L${x0} ${Y0}H${h0>0?(xc+xw)/2:xc}V${f1(Y0-h0)}Z" fill="${h0>0?'#b2d3f2':'#a9cdf0'}"/><path d="M${p(w)}L${x1} ${Y0}H${h0>0?(xc+xw)/2:xw}V${f1(Y0-h0)}Z" fill="${h0>0?'#b2d3f2':'#bcd9f4'}"/>`;
 // 積乱雲（せまく高い）と乱層雲（広くうすい）
 const k=o2.k??1;
 if(o2.cb!==0){const b=Math.max(h0,26);o+=`<g opacity="${k}">`+[[-8,0,60],[-14,26,64],[-6,52,60],[-16,76,72],[-12,96,104]].filter(a=>b+a[1]<H-4).map(a=>cloud(xc+a[0],Y0-b-14-a[1],a[2],'#e3e9ed','#94a6b1')).join('')+'</g>'}
 if(o2.ns!==0){for(let i=0;i<8;i++){const x=xw+22+i*34,y=wf(x)-13;if(x<x1+40)o+=cloud(x,y,i<5?66:46,i<5?'#dfe5e9':'#fff',i<5?'#9fb0ba':'#c5d2d9')}}
 if(o2.cb!==0&&h0<40)for(let i=0;i<9;i++){const x=xc-44+i*5.2,y=Y0-24+i*7%18;if(y>cf(x)+0||1)o+=ln(x,Y0-26+(i*7)%12,x-4,Y0-10+(i*7)%10,BL,3.4)}
 if(o2.ns!==0)for(let i=0;i<13;i++){const x=xw+26+i*12;if(x<x1){const t=wf(x);if(Y0-t>18)o+=ln(x,Y0-Math.min(24,Y0-t-8)+(i*5)%6,x-2,Y0-6,'#5b93c9',1.8)}}
 o+=`<path d="M${p(c)}" fill="none" stroke="${BL}" stroke-width="4"/><path d="M${p(w)}" fill="none" stroke="${RC}" stroke-width="4"/></g>`;return{o,cf,wf}};

/* ---- 寒冷前線と温暖前線 ---- */
{
const M={m:'low',y:128,key:''},Y1=214,Y0=356,MT=8,MB=190;
const sb=btns('ktmm',[['low','温帯低気圧'],['occ','閉塞前線'],['stat','停滞前線']],()=>M.m,k=>{M.m=k;M.y=k==='occ'?92:128;M.key=''});
$('ktm1').innerHTML='<g></g><rect id="ktmh" x="14" width="592" height="44" fill="transparent" class="grab"/>';
dragOn('ktm1','ktmh',p=>{if(M.m!=='stat')M.y=clamp(p.y,24,180)});
const step=()=>{const k=[M.m,M.y.toFixed(1)].join();if(k===M.key)return;M.key=k;
 const occ=M.m==='occ',L=[310,occ?44:58],T=occ?[334,112]:L,kk=occ?1.05:1,y=M.y;let o=card();
 o+=`<defs><clipPath id="ktmc"><rect x="14" y="${MT}" width="592" height="${MB-MT}" rx="12"/></clipPath></defs><g clip-path="url(#ktmc)"><rect x="14" y="${MT}" width="592" height="${MB-MT}" fill="#e6f1fa"/>`;
 if(M.m!=='stat'){
  const C=[],W=[];for(let q=T[1];q<=MB+16;q+=6){C.push([FR.xc(q,T,kk),q]);W.push([FR.xw(q,T,kk),q])}
  // 暖気の部分、雨の範囲
  o+=`<path d="M${C.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}L${[...W].reverse().map(p=>f1(p[0])+' '+f1(p[1])).join('L')}Z" fill="#fcdcc2"/><path d="M${C.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}L${[...C].reverse().map(p=>f1(p[0]-44)+' '+f1(p[1]-4)).join('L')}Z" fill="${BL}" opacity=".42"/><path d="M${W.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}L${[...W].reverse().map(p=>f1(p[0]+Math.min(150,60+(p[1]-T[1])*1.1))+' '+f1(p[1]-10)).join('L')}Z" fill="${BL}" opacity=".22"/>`;
  o+=[34,74,122].map(r=>`<ellipse cx="${L[0]}" cy="${L[1]+r*.12}" rx="${r*1.5}" ry="${r*.86}" fill="none" stroke="#7d909c" stroke-width="1.5"/>`).join('');
  o+=front(C,'cold',-1,30)+front(W,'warm',-1,30);if(occ)o+=front(bez([L[0]+6,L[1]+14],[L[0]+24,L[1]+34],T),'occ',-1,26);
  o+=HL(...L,'低');
  o+=(occ?tx(FR.xc(152,T,kk)-54,172,'寒冷前線',BL,14,'end')+tx(FR.xw(152,T,kk)+34,140,'温暖前線',RC,14,'start'):(q=>tx(FR.xc(q-18,T,kk)+24,q,'寒冷前線',BL,14,'start')+tx(FR.xw(q-18,T,kk)-24,q,'温暖前線',RC,14,'end'))(y>158?152:180))+tx((FR.xc(178,T,kk)+FR.xw(178,T,kk))/2,occ?170:y>120&&y<158?112:138,'暖気',"#c4481a",15)+tx(70,60,'寒気',BL,15)+tx(548,60,'寒気',BL,15)+(occ?tx(362,84,'閉塞前線','#7a3fb0',14,'start'):'');
  // 切る線
  o+=ln(22,y,598,y,INK,3,'stroke-dasharray="9 7"')+`<circle cx="586" cy="${f1(y)}" r="12" fill="${OR}" stroke="#fff" stroke-width="3"/>`+tri(586,y,'v',INK,16)+tx(24,y-8,'ここで切る',INK,13,'start')+'</g>';
  const nor=y<T[1],xc=nor?T[0]-(occ?clamp((T[1]-y)*.35,0,22)*1:(T[1]-y)*.6)-1:FR.xc(y,T,kk),xw=nor?T[0]+(occ?-8:(T[1]-y)*.6)+1:FR.xw(y,T,kk),h0=nor?Math.min(74,(T[1]-y)*(occ?1.05:1.3)):0;
  const S=section(xc,Math.max(xc+2,xw),h0,Y0,Y1,14,606,'ktmd',{cb:nor&&!occ?0:1,k:nor?.95:1});o+=S.o;
  // 地面と、上の図とのつながり
  o+=`<rect x="14" y="${Y0}" width="592" height="14" rx="4" fill="#a5cc78"/>`;
  if(!nor){o+=ln(xc,y,xc,Y0,BL,2,'stroke-dasharray="3 6"')+ln(xw,y,xw,Y0,RC,2,'stroke-dasharray="3 6"')+`<path d="M${f1(xc-8)} ${Y0+13}l8 -15l8 15Z" fill="${BL}" stroke="#fff" stroke-width="1.5"/><path d="M${f1(xw-9)} ${Y0+13}a9 9 0 0 1 18 0Z" fill="${RC}" stroke="#fff" stroke-width="1.5"/>`;
   o+=tx(xc+44,Y1+20,'積乱雲',INK,13,'start');o+=tx(Math.min(xw+130,560),S.wf(xw+90)-36>Y1+14?S.wf(xw+90)-36:Y1+18,'乱層雲',INK,13)}
  else o+=tx(occ?xc+58:302,occ?Math.max(Y1+20,Y0-h0-78):Y1+24,'暖気（上空）',"#c4481a",14);
  o+=tx(48,Y0-16,'寒気',BL,16)+tx(568,Y0-10,'寒気',BL,16)+(!nor&&xw-xc>70?tx((xc+xw)/2+10,Y0-14,'暖気',"#c4481a",16):'')+tx(20,Y1+16,'西',GY,13,'start')+tx(600,Y1+16,'東',GY,13,'end');
  o+=nor?strip(occ?'閉塞前線：寒冷前線が、温暖前線に追いついた所':'前線より北側：地上はずっと寒気',occ?'暖気は上空におし上げられ、地上は寒気におおわれる':'暖気は寒気の上にのっている。切る線を下へ動かそう',382,19):strip('寒冷前線：寒気が暖気をおし上げる　温暖前線：暖気がはい上がる','せまい範囲に強い雨（積乱雲）　　　　広い範囲に弱い雨（乱層雲）',382,17);
 }else{
  const P=[...Array(30)].map((_,i)=>[14+i*20.4,112+8*Math.sin(i/4.6)]);
  o+=`<path d="M14 190V${P[0][1]}L${P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}V190Z" fill="#fcdcc2"/><path d="M${P.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}L${[...P].reverse().map(p=>f1(p[0])+' '+f1(p[1]-52)).join('L')}Z" fill="${BL}" opacity=".25"/>`+front(P,'stat',1,36)+tx(80,46,'寒気',BL,17)+tx(80,170,'暖気',"#c4481a",17)+arrow(440,34,440,86,BL,8,.8)+arrow(440,178,440,132,'#e0602a',8,.8)+tx(300,150,'停滞前線',INK,15)+tx(300,86,'雨の範囲',BL,14)+tx(594,28,'北↑',GY,13,'end')+ln(520,20,520,184,INK,3,'stroke-dasharray="9 7"')+tx(528,176,'ここで切る',INK,13,'start')+'</g>';
  // 南北の断面（左が北）：寒気の上を暖気がはい上がる
  const gx=400,sf=x=>Y0-Math.max(0,gx-x)*.34;let q='';for(let x=gx;x>=0;x-=10)q+='L'+x+' '+f1(sf(x));
  o+=`<defs><clipPath id="ktme"><rect x="14" y="${Y1}" width="592" height="${Y0-Y1}"/></clipPath></defs><g clip-path="url(#ktme)"><rect x="14" y="${Y1}" width="592" height="${Y0-Y1}" fill="#fcdcc2"/><path d="M${gx} ${Y0}${q}L0 ${Y0}Z" fill="#a9cdf0"/>`;for(let i=0;i<9;i++){const x=gx-14-i*32;o+=cloud(x,sf(x)-14,70,'#dfe5e9','#9fb0ba')}for(let i=0;i<20;i++){const x=gx-24-i*12,t=sf(x);if(Y0-t>14)o+=ln(x,Y0-Math.min(26,Y0-t-6),x-2,Y0-6,'#5b93c9',2)}
  o+=`<path d="M${gx} ${Y0}${q}" fill="none" stroke="${INK}" stroke-width="4"/></g><rect x="14" y="${Y0}" width="592" height="14" rx="4" fill="#a5cc78"/>`+arrow(560,Y0-30,452,Y0-30,'#e0602a',8,.85)+arrow(98,Y0-19,190,Y0-19,BL,8,.85)+tx(66,Y0-14,'寒気',BL,16)+tx(505,Y0-48,'暖気',"#c4481a",16)+tx(20,Y1+16,'北',GY,13,'start')+tx(600,Y1+16,'南',GY,13,'end')+`<path d="M${gx-8} ${Y0+13}l8 -14l8 14Z" fill="${INK}" stroke="#fff" stroke-width="1.5"/>`;
  o+=strip('停滞前線：寒気と暖気の強さが同じくらいで、ほとんど動かない','同じ所に、長い間雨がふる（つゆの梅雨前線、秋の秋雨前線）',382,18)}
 $('ktm1').firstChild.innerHTML=o;$('ktmh').setAttribute('y',f1(M.m==='stat'?-100:M.y-22));sb();
 put('ktmsay',M.m==='low'?'日本付近の低気圧（温帯低気圧）は、西側に<b>寒冷前線</b>、東側に<b>温暖前線</b>をともなうことが多いです。<br><b>寒冷前線</b>：寒気が暖気を激しくおし上げ、<b>積乱雲</b>が発達します。<b>短い時間に強い雨</b>がふり、通過後は気温が下がります。<br><b>温暖前線</b>：暖気が寒気の上にはい上がり、<b>乱層雲</b>などが広がります。<b>長い時間、弱い雨</b>がふり、通過後は気温が上がります。':M.m==='occ'?'寒冷前線は温暖前線より<b>速く進む</b>ので、やがて追いつきます。追いついた所が<b>閉塞前線</b>です。地上が寒気だけになると、暖気の上昇がおとろえ、低気圧はしだいに消えていきます。':'寒気と暖気がぶつかり合って、ほとんど動かない前線です。記号は、寒冷前線と温暖前線の記号を、<b>反対向きに交互に</b>かきます。')};
animate($('ktm1'),step);
parts.frontcut={get:()=>({v:M.m,p:M.y}),start:d=>{if(d){M.m=d.v;M.y=d.p}M.key='';step(0)}};
}

/* ---- 前線の通過と天気：低気圧を西から東へ動かす ---- */
{
const M={t:5,run:false,g:0,px:0,key:''},G=glide(),SX=318,SY=136,LY=40,X0=62,X1=586,Y0=362,Y1=258,gx=h=>X0+(X1-X0)*h/24,gy=v=>Y0-(Y0-Y1)*(v-8)/16;
// 観測地点を、8時に温暖前線、16時に寒冷前線が通る
const A=FR.xw(SY,[0,LY],1),B=-FR.xc(SY,[0,LY],1),V=(A+B)/8,LX=t=>SX-A+V*(t-8);
const T=h=>12+.9*sm(h,0,8)+7*sm(h,7.7,9.6)+1.2*Math.sin(sm(h,9.6,14)*Math.PI)-9.5*sm(h,15.8,17.4)-1.2*sm(h,17.4,24);
const WX=h=>h<2?['cloud',135,2]:h<7.8?['rain',135,3]:h<15.6?['sun',210,3]:h<17.8?['rain',315,5]:['sun',315,4];
inp('ktnt',v=>{M.t=v;M.run=false},G.live('t'));
$('ktngo').onclick=()=>{if(M.t>=24)M.t=0;M.run=!M.run;M.key=''};
$('ktn1').innerHTML='<g></g><rect id="ktnh" x="14" y="8" width="592" height="176" fill="transparent" class="grab"/>';
dragOn('ktn1','ktnh',p=>{const r=clamp(M.g+(p.x-M.px)/V,0,24);G.hold('t',r);M.t=Math.round(r*2)/2;setv('ktnt',M.t,1)},p=>{M.px=p.x;M.g=G.V.t;M.run=false},()=>G.free('t'));
const step=dt=>{if(M.run){M.t=Math.min(24,M.t+dt*2.2);setv('ktnt',M.t,1);if(M.t>=24)M.run=false}
 const k=[G.step({t:M.t},dt),M.run].join();if(k===M.key)return;M.key=k;const t=G.V.t,L=[LX(t),LY];let o=card();
 o+=`<defs><clipPath id="ktnc"><rect x="14" y="8" width="592" height="176" rx="12"/></clipPath></defs><g clip-path="url(#ktnc)"><rect x="14" y="8" width="592" height="176" fill="#e6f1fa"/>`;
 const C=[],W=[];for(let q=LY;q<=200;q+=6){C.push([FR.xc(q,L,1),q]);W.push([FR.xw(q,L,1),q])}const pp=P=>P.map(p=>f1(p[0])+' '+f1(p[1])).join('L');
 const rw=V*5.8;o+=`<path d="M${pp(C)}L${pp([...W].reverse())}Z" fill="#fcdcc2"/><path d="M${pp(C)}L${pp([...C].reverse().map(p=>[p[0]-V*2,p[1]-3]))}Z" fill="${BL}" opacity=".45"/><path d="M${pp(W)}L${pp([...W].reverse().map(p=>[p[0]+Math.min(rw,50+(p[1]-LY)*1.4),p[1]-6]))}Z" fill="${BL}" opacity=".22"/>`+[30,66,112].map(r=>`<ellipse cx="${f1(L[0])}" cy="${L[1]+r*.14}" rx="${r*1.5}" ry="${r*.9}" fill="none" stroke="#7d909c" stroke-width="1.5"/>`).join('')+front(C,'cold',-1,30)+front(W,'warm',-1,30)+HL(...L,'低');
 if(L[0]<500)o+=arrow(L[0]+28,L[1]-14,L[0]+78,L[1]-14,OR,7);
 o+=tx(FR.xc(172,L,1)-V*2-8,172,'寒気',BL,14,'end')+tx((q=>Math.abs(q-SX)<64?q+(q<SX?-64:64):q)((FR.xc(176,L,1)+FR.xw(176,L,1))/2),176,'暖気',"#c4481a",14)+tx(FR.xw(80,L,1)+rw*.8+20,60,'寒気',BL,14,'start');
 o+='</g>';const[w,dr,f]=WX(t);
 o+=ln(SX,SY,SX,196,INK,2,'stroke-dasharray="3 5"')+`<circle cx="${SX}" cy="${SY}" r="9" fill="#fff" stroke="${INK}" stroke-width="4"/>`+tx(SX,SY+28,'観測地点',INK,14);
 // グラフ
 o+=`<rect x="14" y="192" width="592" height="184" rx="12" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`+tx(22,208,'天気・風',GY,12,'start')+tx(22,264,'気温（℃）',RC,12,'start');
 for(let i=10;i<=20;i+=5)o+=ln(X0,gy(i),X1,gy(i),'#d5e1e7',1.4)+tx(X0-8,gy(i)+5,i,RC,12,'end');
 for(let i=0;i<=24;i+=3)o+=tx(gx(i),Y0+12,i+(i===24?'時':''),GY,11);
 const seen=(a,b,c,op)=>{const e=Math.min(b,t);return e>a?`<rect x="${f1(gx(a))}" y="${Y1-0}" width="${f1(gx(e)-gx(a))}" height="${Y0-Y1}" fill="${c}" opacity="${op}"/>`:''};
 o+=seen(2,7.8,BL,.14)+seen(15.6,17.8,BL,.36);if(t>5)o+=tx(gx(4.9),Y1+18,'弱い雨・長い',BL,13);if(t>17.6)o+=tx(gx(18)+4,Y1+18,'強い雨・短い',BL,13,'start');
 for(let i=0;i<=24;i+=3)if(i<=t+.01){const[a,b,c]=WX(i+.001);o+=wsym(gx(i),225,b,c,a,.21)}
 const P=[];for(let h=0;h<=t+.001;h+=.2)P.push([gx(h),gy(T(h))]);P.push([gx(t),gy(T(t))]);
 for(const[h,c,s]of[[8,RC,'温暖前線'],[16,BL,'寒冷前線']])if(t>=h)o+=ln(gx(h),Y1-4,gx(h),Y0,c,2.5,'stroke-dasharray="6 5"')+tx(gx(h===8?8:18)+(h===8?6:4),h===8?Y0-8:Y1+40,s+'が通過',c,13,'start');
 o+=`<path d="M${pp(P)}" fill="none" stroke="${RC}" stroke-width="4" stroke-linejoin="round"/>`+ln(X0,Y0,X1,Y0,INK,2)+ln(gx(t),200,gx(t),Y0,INK,1.6)+`<circle cx="${f1(gx(t))}" cy="${f1(gy(T(t)))}" r="7" fill="${RC}" stroke="#fff" stroke-width="2.5"/>`;
 const S=t<2?['温暖前線が近づいてくる','雲が広がり始める']:t<7.8?['温暖前線の前：弱い雨が長くふる','寒気の中なので、気温は低い']:t<9.6?['温暖前線が通過：気温が上がり、風が南寄りに変わる','これから暖気の中に入る']:t<15.6?['2つの前線の間：暖気の中で、暖かい','雨はやんでいる']:t<17.8?['寒冷前線が通過：気温が急に下がり、風が北寄りに変わる','積乱雲による強い雨が、短い時間にふる']:['寒冷前線の通過後：寒気の中で、寒い','天気は回復する'];
 o+=strip(S[0],S[1],384,18);
 $('ktn1').firstChild.innerHTML=o;const hh=Math.floor(t+.01),mm=Math.round((t-hh)*60);$('ktnto').textContent=`${hh}時${mm?String(mm).padStart(2,'0')+'分':''}`;$('ktngo').textContent=M.run?'止める':'時間を進める';
 cellsV('ktncell',[['気温',f1(T(t))+' ℃'],['天気',{cloud:'くもり',rain:'雨',sun:'晴れ'}[w]],['風向',DIR[Math.round(dr/22.5)]],['地点をおおう空気',t<8||t>=16?'寒気':'暖気']]);
 put('ktnsay','<b>温暖前線の通過</b>：弱い雨が長くふったあと、気温が<b>上がり</b>、風は<b>南寄り</b>になります。<br><b>寒冷前線の通過</b>：短い時間に強い雨がふり、気温が<b>急に下がり</b>、風は<b>北寄り</b>になります。<br>グラフで<b>気温が急に下がり、風向が南寄りから北寄りに変わった時刻</b>を見つければ、寒冷前線が通過した時刻が分かります。')};
animate($('ktn1'),step);
parts.frontpass={get:()=>({h:M.t}),start:d=>{if(d)M.t=d.h;M.run=false;G.clear();M.key='';setv('ktnt',M.t,1);step(0)}};
}

/* ---- 海陸風 ---- */
{
const M={t:13,run:false,key:''},G=glide(),GY0=262,XB=300;
const TL=h=>25+7*Math.cos((h-13.5)/12*Math.PI),TS=h=>25+1.1*Math.cos((h-15.5)/12*Math.PI),X0=62,X1=440,gx=h=>X0+(X1-X0)*h/24,gy=v=>436-(v-16)*6.2;
inp('ktot',v=>{M.t=v;M.run=false},G.live('t'));
$('ktogo').onclick=()=>{if(M.t>=24)M.t=0;M.run=!M.run;M.key=''};
$('kto1').innerHTML='<g></g><rect id="ktoh" fill="transparent" class="grab" x="50" y="318" width="404" height="128"/>'+hit('ktos',34);
const mv=r=>{r=clamp(r,0,24);G.hold('t',r);M.t=Math.round(r*2)/2;setv('ktot',M.t,1)};
dragOn('kto1','ktoh',p=>mv((p.x-X0)/(X1-X0)*24),p=>{M.run=false;mv((p.x-X0)/(X1-X0)*24)},()=>G.free('t'));
dragOn('kto1','ktos',p=>{const a=(p.x-40)/540*12;mv(G.V.t>=6&&G.V.t<=18?clamp(6+a,6,18):G.V.t<6?clamp(a-6,0,5.9):clamp(18+a,18.1,24))},()=>{M.run=false},()=>G.free('t'));
const step=dt=>{if(M.run){M.t=Math.min(24,M.t+dt*2);setv('ktot',M.t,1);if(M.t>=24)M.run=false}
 const k=[G.step({t:M.t},dt),M.run].join();if(k===M.key)return;M.key=k;
 const t=G.V.t,a=TL(t),b=TS(t),d=a-b,day=sm(t,5,7)*(1-sm(t,17.3,19)),w=clamp(d/6,-1,1),calmW=Math.abs(d)<1.3,sea=d>0;let o=`<rect width="620" height="450" rx="18" fill="#f3f8fa"/><defs><clipPath id="ktoc"><path d="M0 18A18 18 0 0 1 18 0H602A18 18 0 0 1 620 18V308H0Z"/></clipPath></defs><g clip-path="url(#ktoc)"><rect width="620" height="308" fill="${mix('#263d57','#c9ebfb',day)}"/>`;
 const isDay=t>=6&&t<=18,ph=isDay?(t-6)/12:((t+6)%24)/12,sx=40+540*ph,sy=96-60*Math.sin(ph*Math.PI);
 if(day<.5)for(let i=0;i<22;i++)o+=`<circle cx="${f1(14+(i*.618%1)*592)}" cy="${f1(12+(i*.414%1)*130)}" r="1.8" fill="#fff" opacity="${(1-day*2).toFixed(2)}"/>`;
 o+=isDay?sunny(sx,sy+10,17):`<circle cx="${f1(sx)}" cy="${f1(sy+10)}" r="16" fill="#f7edc0"/><circle cx="${f1(sx+7)}" cy="${f1(sy+6)}" r="13" fill="${mix('#263d57','#c9ebfb',day)}"/>`;
 // 海と陸
 o+=`<path d="M0 ${GY0+6}H${XB+4}L${XB-36} 308H0Z" fill="#5aa9d6"/><path d="M${XB-40} 308L${XB+6} ${GY0+6}Q${XB+30} ${GY0-2} ${XB+60} ${GY0}H620V308Z" fill="${mix('#7d9b62','#b9d58c',day)}"/>`;
 for(let i=0;i<5;i++)o+=`<path d="M${20+i*52} ${GY0+22+i%2*12}q9 -6 18 0t18 0" fill="none" stroke="#d3ecf8" stroke-width="2.5"/>`;
 o+=`<g stroke="${INK}" stroke-width="2.5"><path d="M536 ${GY0}v-32h52v32Z" fill="#fff"/><path d="M528 ${GY0-30}l34 -26l34 26Z" fill="#e8735c"/><path d="M554 ${GY0}v-18h14v18Z" fill="#b98b5e"/></g>`;
 // 温まった所の色
 o+=`<ellipse cx="455" cy="${GY0+22}" rx="120" ry="13" fill="${d>0?'#f0703a':'#4f8fd0'}" opacity="${(Math.min(1,Math.abs(d)/6)*.6).toFixed(2)}"/></g>`;
 // 空気の流れ（循環）
 if(!calmW){const op=.35+.65*Math.abs(w),W=6+5*Math.abs(w),cR=RC,cB=BL,up=sea?455:140,dn=sea?140:455,s=sea?1:-1;
  o+=arrow(dn+s*30,GY0-30,up-s*30,GY0-30,OR,W+3,op)+arrow(up,GY0-54,up,152,cR,W,op*.8)+arrow(up-s*30,136,dn+s*30,136,'#8fb3c7',W-1,op*.9)+arrow(dn,152,dn,GY0-52,cB,W,op*.8);
  o+=tx(298,GY0-46,sea?'海風（海 → 陸）':'陸風（陸 → 海）',OR,19)+tx(up+(sea?14:-14),206,'上昇気流',cR,13,sea?'start':'end')+tx(dn+(sea?-14:14),206,'下降気流',cB,13,sea?'end':'start');
  o+=HL(up,GY0-28,'低')+HL(dn,GY0-28,'高')}
 else o+=tx(298,GY0-46,'なぎ（風がほとんどない）',INK,19);
 o+=tx(120,300,`海 ${f1(b)}℃`,BL,18)+tx(470,300,`陸 ${f1(a)}℃`,RC,18);
 // グラフ
 o+=`<rect x="14" y="314" width="440" height="130" rx="12" fill="#fff" stroke="#c8d6de" stroke-width="2"/>`;for(let i=20;i<=30;i+=10)o+=ln(X0,gy(i),X1,gy(i),'#d5e1e7',1.4)+tx(X0-8,gy(i)+4,i+'℃',GY,11,'end');for(let i=0;i<=24;i+=6)o+=ln(gx(i),334,gx(i),426,'#d5e1e7',1.4)+tx(gx(i),440,i+'時',GY,11);
 const line=(f,c)=>`<path d="${[...Array(49)].map((_,i)=>(i?'L':'M')+f1(gx(i/2))+' '+f1(gy(f(i/2)))).join('')}" fill="none" stroke="${c}" stroke-width="3.5"/>`;
 o+=line(TS,BL)+line(TL,RC)+ln(gx(t),328,gx(t),426,INK,2)+`<circle cx="${f1(gx(t))}" cy="${f1(gy(a))}" r="6.5" fill="${RC}" stroke="#fff" stroke-width="2.5"/><circle cx="${f1(gx(t))}" cy="${f1(gy(b))}" r="6.5" fill="${BL}" stroke="#fff" stroke-width="2.5"/>`+tri(gx(t),420,'h',INK,9);
 o+=box(464,322,142,[`${Math.floor(t+.01)}時${t%1>.4?'半':''}`,calmW?'温度がほぼ同じ':sea?'陸のほうが暖かい':'海のほうが暖かい',calmW?'→ 風がやむ':sea?'→ 陸で空気が上昇':'→ 海で空気が上昇',calmW?(t<13?'朝なぎ':'夕なぎ'):sea?'→ 海から風がふく':'→ 陸から風がふく']);
 o+=tx(535,430,'陸は、海より',GY,13)+tx(535,447-1,'温まりやすく冷めやすい',GY,12);
 $('kto1').firstChild.innerHTML=o;at('ktos',sx,sy+10);const hh=Math.floor(t+.01),mm=Math.round((t-hh)*60);$('ktoto').textContent=`${hh}時${mm?String(mm).padStart(2,'0')+'分':''}`;$('ktogo').textContent=M.run?'止める':'時間を進める';
 put('ktosay','<b>陸は海より温まりやすく、冷めやすい</b>です。暖かい空気は上昇するので、暖かいほうの気圧が低くなり、そこへ向かって風がふきます。<br><b>昼</b>：陸のほうが暖かい → 海から陸へ<b>海風</b><br><b>夜</b>：海のほうが暖かい → 陸から海へ<b>陸風</b><br>朝と夕方に、陸と海の温度がほぼ同じになって風がやむことを<b>なぎ</b>といいます。')};
animate($('kto1'),step);
parts.seabreeze={get:()=>({h:M.t}),start:d=>{if(d)M.t=d.h;M.run=false;G.clear();M.key='';setv('ktot',M.t,1);step(0)}};
}

/* ---- 季節風と冬の雪 ---- */
{
const M={m:'win',x:0,run:false,key:''},G0=330,sb=btns('ktpm',[['win','冬'],['sum','夏']],()=>M.m,k=>{M.m=k;M.x=0;M.run=false;M.key=''});
$('ktpgo').onclick=()=>{if(M.x>=1)M.x=0;M.run=!M.run;M.key=''};$('ktpre').onclick=()=>{M.x=0;M.run=false;M.key=''};
// 地面の高さ：大陸 0〜118、日本海 118〜318、日本列島 318〜506、太平洋 506〜620
const gr=x=>x<118?G0-26*(1-sm(x,70,118)):x<318?G0:x<506?G0-96*Math.exp(-(((x-412)/44)**2))-10*sm(x,318,336)*(1-sm(x,490,506)):G0;
$('ktp1').innerHTML='<g></g>'+hit('ktph',38);
const px=u=>M.m==='win'?62+u*496:558-u*496,py=x=>gr(x)-44-(M.m==='win'?22*sm(x,130,318)*(1-sm(x,440,540)):26*Math.exp(-(((x-412)/60)**2)));
dragOn('ktp1','ktph',p=>{M.x=clamp(M.m==='win'?(p.x-62)/496:(558-p.x)/496,0,1)},()=>{M.run=false});
// 空気のかたまりがふくむ水蒸気（0〜1）
const vap=x=>M.m==='win'?.12+.78*sm(x,130,312)-.72*sm(x,336,424):.95-.3*sm(520-x,60,140);
const step=dt=>{if(M.run){M.x=Math.min(1,M.x+dt*.17);if(M.x>=1)M.run=false}
 const k=[M.m,M.x.toFixed(3),M.x%1===0,M.run].join();if(k===M.key)return;M.key=k;
 const w=M.m==='win',x=px(M.x),y=py(x),v=vap(x),rch=q=>w?x>=q:x<=q;let o=`<rect width="620" height="450" rx="18" fill="#f3f8fa"/><defs><clipPath id="ktpc"><path d="M0 18A18 18 0 0 1 18 0H602A18 18 0 0 1 620 18V372H0Z"/></clipPath></defs><g clip-path="url(#ktpc)"><rect width="620" height="372" fill="${w?'#dcebf4':'#cfeefb'}"/>`;
 // 風
 for(const q of[84,118]){o+=w?arrow(40,q,580,q,'#9cc4ea',9,.55):arrow(580,q,40,q,'#f3a57c',9,.55)}
 o+=tx(310,64,w?'北西の季節風（冷たくて、かわいている）':'南東の季節風（暖かくて、しめっている）',w?BL:"#c4481a",18);
 // 雲（通ったあとに残る）
 if(w)for(let i=0;i<9;i++){const a=190+i*27,op=sm(x,a,a+20);if(op>0&&a<415)o+=cloud(a,py(a)-12,48+i*5,'#f4f7f8','#a9bac4',op)}
 else{const op=sm(520-x,60,130);if(op>0)o+=cloud(424,150,92,'#fff','#b4c5ce',op)+cloud(434,176,80,'#fff','#b4c5ce',op)}
 // 海と陸
 let g='';for(let q=318;q<=506;q+=4)g+=`L${q} ${f1(gr(q))}`;
 o+=`<path d="M0 304H70Q100 306 118 ${G0+4}V372H0Z" fill="${w?'#e9eef0':'#c9b98a'}" stroke="#8f9b86" stroke-width="2"/><rect x="117" y="${G0}" width="202" height="42" fill="#5aa9d6"/><rect x="505" y="${G0}" width="115" height="42" fill="#5aa9d6"/><path d="M318 372${g}V372Z" fill="#8fb56a" stroke="#5f8345" stroke-width="2.5"/>`;
 if(w){const s=sm(x,340,430);if(s>0){let q='M324 '+f1(gr(324));for(let a=328;a<=422;a+=4)q+=`L${a} ${f1(gr(a))}`;for(let a=422;a>=324;a-=4)q+=`L${a} ${f1(gr(a)-11*s)}`;o+=`<path d="${q}Z" fill="#fff" stroke="#b9c9d3" stroke-width="1.5"/>`;for(let i=0;i<26;i++){const a=326+(i*.618%1)*92,b=(i*.414%1)*62;o+=`<circle cx="${a}" cy="${f1(gr(a)-16-b*.8)}" r="3" fill="#fff" stroke="#8fb3c7" stroke-width="1" opacity="${s.toFixed(2)}"/>`}}
  if(x>505)o+=sunny(530,196,15)}
 else o+=sunny(480,150,16);
 // 海からの水蒸気
 if(w&&x>124&&x<322)for(let i=-1;i<2;i++)o+=arrow(x+i*22,G0-3,x+i*22,y+30,'#3f9bd0',4,.9);
 o+='</g>';
 o+=tx(54,356,'大陸',INK,16)+tx(218,356,'日本海',"#fff",16).replace('stroke:#fff','stroke:#2f7fae')+tx(412,356,'日本列島',INK,16)+tx(562,356,'太平洋','#fff',16).replace('stroke:#fff','stroke:#2f7fae');
 o+=w?HL(38,196,'高','冷える')+HL(590,150,'低','暖かい'):HL(38,196,'低','熱くなる')+HL(575,160,'高','すずしい');
 o+=(w&&x>360?tx(336,272,'雪',BL,19):'')+(w&&x>505?tx(540,240,'かわいた晴れ',"#b85a12",14):'');
 // 空気のかたまり：中の水滴の数＝水蒸気の量
 o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="27" fill="${w?'#e3f1fb':'#ffe6d6'}" stroke="${w?BL:"#e0602a"}" stroke-width="3.5"/>`;for(let i=0;i<Math.round(v*14);i++){const a=i*2.4,r=Math.sqrt((i+.5)/14)*20;o+=`<circle cx="${f1(x+Math.cos(a)*r)}" cy="${f1(y+Math.sin(a)*r)}" r="3.4" fill="#fff" stroke="#4a9bd0" stroke-width="2"/>`}
 o+=tri(x,y,'h',INK,33);
 const S=w?(x<124?['大陸でできた、冷たくてかわいた空気','日本海へ向かってふき出す']:x<318?['日本海の上で、水蒸気をたくさんふくむ','海面から水が蒸発し、雲ができる']:x<424?['山にぶつかって上昇 → 日本海側に雪','雪をふらせて、水蒸気が減っていく']:['山をこえた空気は、かわいている','太平洋側は、晴れてかわいた天気になる']):(x>500?['太平洋の上の、暖かくしめった空気','日本列島へ向かってふく']:x>330?['日本列島は、むし暑い晴れの日が続く','強い日ざしで上昇気流ができ、夕立になることもある']:['大陸は、海より温まりやすい','暖かい大陸の気圧が低くなり、海から風がふきこむ']);
 o+=strip(S[0],S[1],382,20);
 $('ktp1').firstChild.innerHTML=o;at('ktph',x,y);sb();$('ktpgo').textContent=M.run?'止める':M.x>=1?'もう一度ふかせる':'風をふかせる';
 cellsV('ktpcell',[['空気がふくむ水蒸気',v>.6?'多い':v>.3?'中くらい':'少ない'],['気圧の高いほう',w?'大陸':'太平洋']]);
 put('ktpsay','大陸は海より温まりやすく、冷めやすいので、季節によって決まった向きの風がふきます。これが<b>季節風</b>です。海陸風と同じしくみが、大きなスケールで起こっています。<br>'+(w?'<b>冬</b>：冷えた大陸の気圧が高くなり、<b>北西</b>の風がふきます。日本海側は<b>雪</b>、太平洋側は<b>かわいた晴れ</b>が多くなります。':'<b>夏</b>：暖かい大陸の気圧が低くなり、太平洋から<b>南東</b>の風がふきます。日本列島は<b>高温で湿度が高く</b>なります。'))};
animate($('ktp1'),step);
parts.monsoon={get:()=>({v:M.m}),start:d=>{if(d)M.m=d.v;M.x=0;M.run=false;M.key='';step(0)}};
}

/* ---- 気団と四季の天気図（実際の日付のものではなく、特徴が分かる図） ---- */
{
const M={m:1,run:false,u:1,key:''},G=glide(),MP=mapOf(108,162,52.5),bump=(m,c,w)=>{let d=Math.abs(m-c);d=Math.min(d,12-d);return d>=w?0:.5+.5*Math.cos(d/w*Math.PI)};
const S={sib:m=>bump(m,1,4),oga:m=>bump(m,8,3.4),okh:m=>Math.max(bump(m,6.3,1.6),.85*bump(m,9.2,1)),mov:m=>Math.max(bump(m,4,2.4),bump(m,10.8,1.9)),bai:m=>bump(m,6.3,1.4),aki:m=>bump(m,9.2,1)};
const g2=(lo,la,a,b,c,d)=>Math.exp(-(((lo-a)/c)**2)-(((la-b)/d)**2));
const F=m=>{const s=S.sib(m),o=S.oga(m),k=S.okh(m),v=S.mov(m);return(x,y)=>{const lo=MP.lon(x),la=MP.lat(y);return 1012+34*s*g2(lo,la,104,49,22,17)-32*s*g2(lo,la,163,47,17,14)+14*o*g2(lo,la,157,30,24,10)-13*o*g2(lo,la,116,45,16,12)+11*k*g2(lo,la,147,51,11,8)+7*k*g2(lo,la,158,25,20,8)-5*k*g2(lo,la,128,31.5,30,4.5)+v*(11*g2(lo,la,131,35,8,8)-13*g2(lo,la,149,41,8,8)-10*g2(lo,la,114,38,7,8)+4*g2(lo,la,160,26,12,8))}};
const sb=btns('ktqb',[[1,'冬'],[4,'春'],[6,'つゆ'],[8,'夏'],[9,'秋雨'],[11,'秋']],()=>String(M.m),k=>{M.run=false;M.m=+k;setv('ktqm',M.m,1);M.key=''});
inp('ktqm',v=>{M.m=v;M.run=false},G.live('m'));
$('ktqgo').onclick=()=>{M.run=!M.run;M.u=M.m;M.key=''};
$('ktq1').innerHTML=`<defs><clipPath id="ktqc"><rect width="620" height="372" rx="18"/></clipPath></defs><rect width="620" height="450" rx="18" fill="#f3f8fa"/><g clip-path="url(#ktqc)"><rect width="620" height="372" fill="#d9edf8"/><path d="${MP.svg}" fill="#e9efd9" stroke="#a4b48a" stroke-width="1.5" stroke-linejoin="round"/></g><g></g>`;
const mass=(lo,la,k,n,a,c,rx,ry)=>{if(k<.2)return'';const x=MP.X(lo),y=MP.Y(la),q=.62+.38*k;return`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx*q)}" ry="${f1(ry*q)}" fill="${c}" opacity="${((.2+.42*k)*sm(k,.38,.5)).toFixed(2)}"/>`+(k>.38?`<g opacity="${sm(k,.38,.5).toFixed(2)}">${tx(clamp(x,130,530),clamp(y,34,340),n,c,17)}${tx(clamp(x,130,530),clamp(y,34,340)+20,a,INK,13)}</g>`:'')};
const step=dt=>{let g;if(M.run){M.u+=dt*.42;if(M.u>=13)M.u-=12;M.m=(Math.round(M.u)-1)%12+1;G.V.m=M.u;setv('ktqm',M.m,1);g=M.u}else{if((G.V.m??0)>12)G.V.m-=12;g=G.step({m:M.m},dt)}
 const k=[g,M.m,M.run].join();if(k===M.key)return;M.key=k;const m=G.V.m,f=F(m);
 const C=contour(f,0,0,620,372,62,38,LV);let o=`<g clip-path="url(#ktqc)">`;
 o+=`<g><rect x="14" y="320" width="86" height="40" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>${tx(57,348,M.m+'月',INK,22)}</g>`;const mon=o.slice(o.indexOf('<g><rect'));o=o.replace(mon,'');
 o+=isoPath(C,'#5d7280',.75)+mass(117,49,S.sib(m),'シベリア気団','冷たい・かわいている',BL,150,92)+mass(150,49.5,S.okh(m),'オホーツク海気団','冷たい・しめっている','#1f8a6c',104,56)+mass(150,29.6,Math.max(S.oga(m),.8*S.bai(m)),'小笠原気団','暖かい・しめっている',"#d2502a",156,78);
 const pt=(lo,la)=>[MP.X(lo),MP.Y(la)];
 if(S.bai(m)>.45)o+=front(bez(pt(119,30),pt(134,32.6),pt(149,35.4)),'stat',1,30)+tx(...pt(127,34.6),'梅雨前線',INK,15);
 if(S.aki(m)>.55&&S.bai(m)<.45)o+=front(bez(pt(124,33.4),pt(138,36.4),pt(154,38.6)),'stat',1,30)+tx(...pt(129,37.4),'秋雨前線',INK,15);
 if(S.mov(m)>.6){const L=pt(149,41);o+=front(bez([L[0]-4,L[1]+12],[L[0]-20,L[1]+50],[L[0]-62,L[1]+84]),'cold',-1,26)+front(bez([L[0]+8,L[1]+10],[L[0]+40,L[1]+26],[L[0]+72,L[1]+56]),'warm',-1,26)+HL(...pt(131,35),'高')+HL(...L,'低')+HL(...pt(114,38),'低')+tx(...pt(131.5,31.4),'移動性高気圧',BL,14)+arrow(pt(136,36.5)[0],pt(0,44.5)[1],pt(143,0)[0],pt(0,44.5)[1],OR,7)}
 if(S.sib(m)>.45)o+=HL(26,pt(0,49)[1],'高')+HL(...pt(158,46),'低')+arrow(...pt(124,43),...pt(134,37.5),BL,11,.85)+tx(...pt(122.5,38),'北西の季節風',BL,14);
 if(S.oga(m)>.7)o+=HL(...pt(156,34),'高')+tx(pt(156,0)[0],pt(0,34)[1]-26,'太平洋高気圧',BL,14)+HL(...pt(117,45),'低')+(S.oga(m)>.9?arrow(...pt(140.5,27.6),...pt(135.5,32.4),"#d2502a",11,.85)+tx(...pt(131,29),'南東の季節風',"#c4481a",14):'');
 if(S.okh(m)>.6&&S.sib(m)<.3)o+=HL(...pt(143,46.6),'高');
 o+=mon+'</g>';
 const n=M.m,A=n===12||n<=2?['冬：西高東低 の気圧配置','縦じまの等圧線。北西の季節風で、日本海側は雪、太平洋側は晴れ','シベリア気団']:n===3?['春先：シベリア気団が弱まっていく','寒い日と暖かい日が、くり返しおとずれる','シベリア気団（弱い）']:n<=5?['春：移動性高気圧と低気圧が、交互に通る','4〜7日くらいの周期で、天気が変わる','移動性高気圧']:n===6?['つゆ：2つのしめった気団がぶつかる','梅雨前線（停滞前線）ができ、雨の日が続く','オホーツク海・小笠原気団']:n===7?['つゆ明け：小笠原気団が、前線を北へおし上げる','日本列島が、小笠原気団におおわれていく','小笠原気団']:n===8?['夏：南高北低 の気圧配置','小笠原気団におおわれ、むし暑い晴れの日が続く','小笠原気団']:n===9?['秋雨：夏の気団が弱まり、前線ができる','秋雨前線で雨が続く。台風も近づきやすい','オホーツク海・小笠原気団']:['秋：移動性高気圧と低気圧が、交互に通る',n===10?'秋雨が終わり、さわやかな晴れの日がふえる':'春と同じように、天気が周期的に変わる','移動性高気圧'];
 o+=strip(A[0],A[1],382,20);
 $('ktq1').lastChild.innerHTML=o;sb();$('ktqgo').textContent=M.run?'止める':'1年を自動で進める';$('ktqmo').textContent=M.m+'月';
 cellsV('ktqcell',[['天気を決めるもの',A[2]]]);
 put('ktqsay','大陸の上でできる気団は<b>かわいて</b>いて、海の上でできる気団は<b>しめって</b>います。北でできる気団は<b>冷たく</b>、南でできる気団は<b>暖かい</b>です。この4つの組み合わせで覚えよう。季節によって、どの気団が強くなるかが変わり、日本の天気も変わります。')};
animate($('ktq1'),step);
parts.airmass={get:()=>({n:M.m}),start:d=>{if(d)M.m=d.n;M.run=false;G.clear();M.key='';setv('ktqm',M.m,1);step(0)}};
}

/* ---- 偏西風と天気の移り変わり・台風 ---- */
{
const M={v:'spr',t:0,s:0,mo:8,run:false,g:0,px:0,key:''},G=glide(),MA=mapOf(112,156,49),MB=mapOf(102,170,46);
const sb=btns('ktrv',[['spr','春の天気'],['typ','台風']],()=>M.v,k=>{M.v=k;M.run=false;M.key=''}),sm2=btns('ktrm',[[7,'7月ごろ'],[8,'8月ごろ'],[9,'9月ごろ']],()=>String(M.mo),k=>{M.mo=+k;M.s=0;M.run=false;setv('ktrs',0,1);M.key=''});
inp('ktrt',v=>{M.t=v;M.run=false},G.live('t'));inp('ktrs',v=>{M.s=v/100;M.run=false},v=>v===null?G.free('s'):G.hold('s',v/100));
$('ktrgo').onclick=()=>{if(M.v==='spr'){if(M.t>=6)M.t=0}else if(M.s>=1)M.s=0;M.run=!M.run;M.key=''};
$('ktr1').innerHTML='<defs><clipPath id="ktrc"><rect width="620" height="372" rx="18"/></clipPath></defs><g></g><rect id="ktrh" width="620" height="372" fill="transparent" class="grab"/>';
const VX=9.5; // 1日に進む経度
const SYS=[[142,36,1],[127,37,-1],[111,35,1],[95,38,-1],[79,35,1]];
const F=t=>{const S=SYS.map(([a,b,s])=>[a+VX*t,b,s]);return(x,y)=>{const lo=MA.lon(x),la=MA.lat(y);let p=1012;for(const[a,b,s]of S)p+=s*(s>0?12:14)*Math.exp(-(((lo-a)/7)**2)-(((la-b)/8)**2));return p}};
const CT=[['福岡',130.4,33.6,1],['大阪',135.5,34.7,1],['東京',139.7,35.7,1]];
const wxAt=(lo,t)=>{let w='sun';for(const[a,,s]of SYS){const d=lo-(a+VX*t);if(s<0&&d>-3.6&&d<6.2)return'rain';if(s<0&&d>=6.2&&d<8.6)w='cloud'}return w};
// 台風の進む道（経度・緯度）
const TR={7:[[145,14.5],[125,19],[114,29]],8:[[146,16],[121,25],[131,44]],9:[[147,16],[119,27],[149,43]]},HI={7:[146,31,17,8],8:[153,31,13,9],9:[158,30,11,8]};
const tp=(m,s)=>{const[a,b,c]=TR[m];return[0,1].map(i=>(1-s)**2*a[i]+2*s*(1-s)*b[i]+s*s*c[i])};
dragOn('ktr1','ktrh',p=>{if(M.v==='spr'){const r=clamp(M.g+(p.x-M.px)/(MA.X(VX)-MA.X(0)),0,6);G.hold('t',r);M.t=Math.round(r*4)/4;setv('ktrt',M.t,1)}else{let b=0,bd=1e9;for(let i=0;i<=100;i++){const q=tp(M.mo,i/100),d=(MB.X(q[0])-p.x)**2+(MB.Y(q[1])-p.y)**2+(Math.abs(i/100-M.s)*300)**2*.3;if(d<bd){bd=d;b=i/100}}M.s=b;setv('ktrs',b*100,1)}},p=>{M.px=p.x;M.g=G.V.t;M.run=false},()=>G.free('t'));
const base=(P)=>`<rect width="620" height="450" rx="18" fill="#f3f8fa"/><g clip-path="url(#ktrc)"><rect width="620" height="372" fill="#d9edf8"/><path d="${P.svg}" fill="#e9efd9" stroke="#a4b48a" stroke-width="1.5" stroke-linejoin="round"/>`;
const jet=(P,la,op=.6)=>{let o='';for(let i=0;i<3;i++)o+=arrow(30+i*195,P.Y(la)+10*Math.sin(i*2),190+i*195,P.Y(la)+10*Math.sin(i*2+1.6),'#e9a23b',11,op);return o};
const spr=t=>{let o=base(MA)+isoPath(contour(F(t),0,0,620,372,50,30,LV),'#5d7280',.75)+jet(MA,45.8,.7)+tx(310,MA.Y(45.8)-16,'偏西風（1年中、西から東へふく）','#b06f10',15);
 for(const[a,b,s]of SYS){const x=MA.X(a+VX*t),y=MA.Y(b);if(x>-60&&x<720){if(s<0)o+=front(bez([x-4,y+12],[x-18,y+48],[x-64,y+84]),'cold',-1,26)+front(bez([x+8,y+10],[x+42,y+24],[x+76,y+56]),'warm',-1,26);o+=HL(x,y,s>0?'高':'低')}}
 CT.forEach(([n,lo,la],i)=>{const x=MA.X(lo),y=MA.Y(la),w=wxAt(lo,t),bx=[330,418,506][i],by=286;o+=ln(x,y,bx+38,by,INK,1.8)+`<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="${OR}" stroke="#fff" stroke-width="2.5"/><rect x="${bx}" y="${by}" width="78" height="76" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>`+tx(bx+39,by+68,n,INK,14)+(w==='sun'?sunny(bx+39,by+28,11):cloud(bx+39,by+26,50,w==='rain'?'#aebbc4':'#eef2f4','#8b9ca7')+(w==='rain'?[0,1,2].map(j=>drop(bx+25+j*14,by+45,.6)).join(''):''))});
 return o+'</g>'+strip('低気圧や高気圧は、西から東へ動く','だから日本の天気は、西のほうから変わっていくことが多い',382,20)};
const typ=s=>{const m=M.mo,H=HI[m],q=tp(m,s),x=MB.X(q[0]),y=MB.Y(q[1]),st=.55+.45*Math.sin(Math.min(1,s*1.5)*Math.PI*.6);let o=base(MB);
 o+=jet(MB,41.5,q[1]>28?.85:.45)+tx(110,MB.Y(41.5)-20,'偏西風','#b06f10',16);
 const hx=MB.X(H[0]),hy=MB.Y(H[1]),kx=MB.X(H[2])-MB.X(0),ky=MB.Y(0)-MB.Y(H[3]);
 o+=[1,.72,.42].map((r,i)=>`<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="${f1(kx*r)}" ry="${f1(ky*r)}" fill="#f2a27e" fill-opacity=".2" stroke="#8a6a5c" stroke-width="${i===1?3:1.6}"/>`).join('')+HL(clamp(hx,40,560),hy,'高','太平洋高気圧');
 for(const n of[7,8,9]){const P=[...Array(41)].map((_,i)=>tp(n,i/40));o+=`<path d="${P.map((p,i)=>(i?'L':'M')+f1(MB.X(p[0]))+' '+f1(MB.Y(p[1]))).join('')}" fill="none" stroke="${n===m?RC:'#8a9aa3'}" stroke-width="${n===m?4:2}" stroke-dasharray="${n===m?'2 9':'2 7'}" stroke-linecap="round" opacity="${n===m?1:.55}"/>`}
 const D=[...Array(31)].map((_,i)=>tp(m,s*i/30));if(s>0)o+=`<path d="${D.map((p,i)=>(i?'L':'M')+f1(MB.X(p[0]))+' '+f1(MB.Y(p[1]))).join('')}" fill="none" stroke="${RC}" stroke-width="5" stroke-linecap="round"/>`;
 // 台風：反時計回りのうず
 o+=[56,43,31,20].map((r,i)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*st*.85+5)}" fill="#fff" fill-opacity="${.22}" stroke="#5d7280" stroke-width="${i===1?3:1.6}"/>`).join('');
 for(let a=0;a<4;a++){let p='';for(let j=0;j<=14;j++){const u=j/14,r=(43-31*u)*st+4,an=a*Math.PI/2-u*2.3-s*9;p+=(j?'L':'M')+f1(x+r*Math.cos(an))+' '+f1(y+r*Math.sin(an))}o+=`<path d="${p}" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`}
 o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="16" fill="${RC}" stroke="#fff" stroke-width="3"/><text x="${f1(x)}" y="${f1(y+6)}" text-anchor="middle" style="fill:#fff;font-size:17px;font-weight:900">台</text>`;
 const S=q[1]<22?['南の海の上で発生し、水蒸気をもらって発達する','熱帯低気圧のうち、最大風速が約17m/s以上のものが台風']:m===7?['太平洋高気圧の南側を、西へ進む','高気圧が日本の近くまではり出しているので、大陸へ向かいやすい']:q[1]<31?['太平洋高気圧のふちにそって、北へ進む','太平洋高気圧が弱まると、日本に近づきやすい']:['偏西風に流されて、東寄りに速く進む','海からの水蒸気が減ると、おとろえていく'];
 return o+'</g>'+strip(S[0],S[1],382,19)};
const step=dt=>{if(M.run){if(M.v==='spr'){M.t=Math.min(6,M.t+dt*.7);setv('ktrt',M.t,1);if(M.t>=6)M.run=false}else{M.s=Math.min(1,M.s+dt*.16);setv('ktrs',M.s*100,1);if(M.s>=1)M.run=false}}
 const k=[G.step({t:M.t,s:M.s},dt),M.v,M.mo,M.run].join();if(k===M.key)return;M.key=k;const a=M.v==='spr';
 $('ktr1').children[1].innerHTML=a?spr(G.V.t):typ(G.V.s);sb();sm2();$('ktra').hidden=!a;$('ktrb').hidden=a;$('ktrc2').hidden=a;$('ktrto').textContent=`${Math.floor(M.t+.01)}日目${Math.round((M.t%1)*24)?`　${Math.round((M.t%1)*24)}時間後`:''}`;$('ktrgo').textContent=M.run?'止める':a?'日にちを進める':'台風を進める';
 put('ktrsay',a?'日本の上空には、1年中、西から東へ<b>偏西風</b>がふいています。春や秋は、<b>移動性高気圧</b>と低気圧が偏西風に流されて交互に通るので、天気が<b>周期的に</b>変わります。福岡 → 大阪 → 東京の順に、天気が変わるようすを見よう。':'台風は、あたたかい南の海の上で発生した<b>熱帯低気圧</b>が発達したものです。前線はなく、等圧線は<b>円に近い形</b>で、間かくがせまいので強い風がふきます。中心には、雲の少ない<b>台風の目</b>ができることがあります。はじめは西へ、日本の近くでは<b>偏西風</b>に流されて東寄りに進みます。')};
animate($('ktr1'),step);
parts.westerly={get:()=>({v:M.v,p:M.t,q:Math.round(M.s*100),n:M.mo}),start:d=>{if(d){M.v=d.v;M.t=d.p;M.s=d.q/100;M.mo=d.n}M.run=false;G.clear();M.key='';setv('ktrt',M.t,1);setv('ktrs',M.s*100,1);step(0)}};
}

}

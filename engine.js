/* V3 experimental transparent Zi Ping heuristic, not a validated classical authority. */
function analyze(p){
const elements=['木','火','土','金','水'], stems='甲乙丙丁戊己庚辛壬癸', hidden={子:[['癸',1]],丑:[['己',.6],['癸',.3],['辛',.1]],寅:[['甲',.6],['丙',.3],['戊',.1]],卯:[['乙',1]],辰:[['戊',.6],['乙',.3],['癸',.1]],巳:[['丙',.6],['戊',.3],['庚',.1]],午:[['丁',.7],['己',.3]],未:[['己',.6],['丁',.3],['乙',.1]],申:[['庚',.6],['壬',.3],['戊',.1]],酉:[['辛',1]],戌:[['戊',.6],['辛',.3],['丁',.1]],亥:[['壬',.7],['甲',.3]]};

const idx=s=>Math.floor(stems.indexOf(s)/2), mod=i=>(i+5)%5, day=idx(p[2][0]), bs=p.map(x=>x[1]), ss=p.map(x=>x[0]), month=bs[1], season=idx(hidden[month][0][0]), resource=mod(day-1), output=mod(day+1), wealth=mod(day+2), officer=mod(day+3);
const raw=[0,0,0,0,0], roots=[], exposed=[];
p.forEach((x,i)=>{if(i!==2){raw[idx(x[0])]+=i===1?1.3:1;exposed.push(idx(x[0]));}hidden[x[1]].forEach(([s,w])=>{raw[idx(s)]+=w*[1,2.6,1.6,1.2][i];if(idx(s)===day)roots.push({branch:x[1],w,i});});});
const mult=elements.map((_,i)=>i===season?1.5:i===mod(season+1)?1.2:i===mod(season-1)?.85:i===mod(season+2)?.65:.75);
const weighted=raw.map((v,i)=>v*mult[i]),total=weighted.reduce((a,b)=>a+b,0),percent=weighted.map(v=>100*v/total);
const support=(weighted[day]+weighted[resource])/total;
const order=season===day||season===resource, rootStrength=roots.reduce((a,x)=>a+x.w*(x.i===1?1.5:x.i===2?1.2:1),0), allies=exposed.filter(i=>i===day||i===resource).length;
const strength=support+(order?.04:-.04)+Math.min(rootStrength,2)*.035+(allies-1)*.025;
const strong=strength>=.58, weak=strength<=.42;
const status=strong?'偏強':weak?'偏弱':'中和附近';
const clashes=['子午','丑未','寅申','卯酉','辰戌','巳亥'].filter(x=>[...x].every(b=>bs.includes(b)));
const patterns=[], flags=[];
const stemPairs=[['甲己',2],['乙庚',3],['丙辛',4],['丁壬',0],['戊癸',1]];
const branchPairs=[['子丑',2],['寅亥',0],['卯戌',1],['辰酉',3],['巳申',4],['午未',2]];
const triples=[['申子辰',4],['亥卯未',0],['寅午戌',1],['巳酉丑',3]];
const meetings=[['寅卯辰',0],['巳午未',1],['申酉戌',3],['亥子丑',4]];
function record(kind,pair,target,adjacent){
const seasonal=season===target||season===mod(target-1), visible=ss.some(s=>idx(s)===target), conflict=kind==='天干五合'?false:clashes.some(c=>[...pair].some(b=>c.includes(b)));
const possible=seasonal&&visible&&!conflict&&adjacent;
patterns.push(kind+' '+pair+' → '+elements[target]+'：'+(possible?'具部分合化條件，待核實':'有合象，未確認合化'));
if(possible)flags.push('合化可能改變旺衰：'+pair);
}
for(const [pair,t] of stemPairs)if([...pair].every(s=>ss.includes(s)))record('天干五合',pair,t,ss.some((s,i)=>i<3&&pair.includes(s)&&pair.includes(ss[i+1])&&s!==ss[i+1]));
for(const [pair,t] of branchPairs)if([...pair].every(s=>bs.includes(s)))record('地支六合',pair,t,bs.some((s,i)=>i<3&&pair.includes(s)&&pair.includes(bs[i+1])&&s!==bs[i+1]));
for(const [pair,t] of triples)if([...pair].every(s=>bs.includes(s)))record('地支三合',pair,t,true);
for(const [pair,t] of meetings)if([...pair].every(s=>bs.includes(s)))record('地支三會',pair,t,true);
if(clashes.length)flags.push('地支六沖：'+clashes.join('、'));
if(patterns.length)flags.push('存在合局，須核實合而不化、爭合及破局');
// Seasonal screening table: illustrative priorities, not a transcription of Qiong Tong Bao Jian.
const climateTable={
甲:['丙','丙癸','庚丁','庚丁','丙癸','癸庚','癸','癸','丁庚','丁庚','庚丁','丙'],
乙:['丙','丙','丙癸','丙癸','癸丙','癸','癸','癸','丙癸','癸丙','癸丙','丙'],
丙:['甲壬','甲','壬','壬','壬甲','壬','壬','壬','壬','壬','甲壬','甲'],
丁:['甲庚','甲','甲庚','甲庚','甲','壬庚','壬','甲壬','甲庚','甲庚','甲','甲'],
戊:['丙甲','丙甲','丙甲','丙甲','甲癸','甲癸','癸','癸','丙癸','丙癸','甲癸','丙甲'],
己:['丙','丙','丙甲','丙甲','丙癸','癸丙','癸','癸','丙癸','丙癸','甲癸','丙'],
庚:['丁丙','丙丁','丙甲','丁甲','丁甲','壬','壬癸','丁甲','丁甲','丁甲','丁甲','丁丙'],
辛:['丙壬','丙壬','壬','壬','壬甲','壬','壬癸','壬','壬','壬','壬甲','丙壬'],
壬:['丙戊','丙','庚丙','庚','甲庚','庚癸','癸庚','庚癸','戊丁','甲庚','甲','戊丙'],
癸:['丙','丙','辛丙','庚辛','辛甲','辛庚','庚辛','庚辛','庚辛','辛','辛甲','庚辛']};
const climateStems=climateTable[ss[2]]['子丑寅卯辰巳午未申酉戌亥'.indexOf(month)], climate=[...new Set([...climateStems].map(idx))];
const urgent=('亥子丑'.includes(month)&&percent[1]<12)||('巳午未'.includes(month)&&percent[4]<12);
const climateMissing=climate.filter(i=>percent[i]<12);
let special='';
if(support>.83&&rootStrength>=2&&allies>=2)special='從強／專旺候選';
if(support<.19&&rootStrength===0&&allies===0){const dominant=[output,wealth,officer].sort((a,b)=>weighted[b]-weighted[a])[0];special=dominant===wealth?'從財候選':dominant===officer?'從殺候選':'從兒／從弱候選';}
if(special)flags.push(special+'，不自動定格');
if(!strong&&!weak)flags.push('旺衰接近中和，取用需辨格局');
const candidates=strong?[output,wealth,officer]:weak?[resource,day]:[];
const bridges=elements.map((_,i)=>i).filter(i=>percent[mod(i-1)]>=22&&percent[mod(i+1)]>=22);
const ranks=candidates.map(i=>{let points=0,reasons=[];
if(strong){if(i===output){points=3;reasons.push('食傷泄秀');if(percent[officer]>20)points-=2;}if(i===wealth){points=2;reasons.push('財星耗身');if(percent[output]>15)points+=1;}if(i===officer){points=2.5;reasons.push('官殺制身');if(percent[output]>20)points-=1.5;}}
else{if(i===resource){points=3;reasons.push('印星生身');if(percent[officer]>20)points+=1.5;if(percent[wealth]>25)points-=1;}else{points=2.5;reasons.push('比劫扶身');if(percent[wealth]>25)points+=1;}}
if(climate.includes(i)){points+=urgent&&climateMissing.includes(i)?3:1;reasons.push('兼顧月令調候');}
if(bridges.includes(i)){points+=1.5;reasons.push('生化通關候選');}
if(percent[i]>35)points-=1.5;
return {i,points,reasons};}).sort((a,b)=>b.points-a.points);
if(urgent&&climateMissing.some(i=>!candidates.includes(i)))flags.push('調候與扶抑可能衝突，不強行取用');
if(ranks.length>1&&ranks[0].points-ranks[1].points<.6)flags.push('取用排序接近');
const primary=ranks[0], joy=primary&&ranks.slice(1).find(x=>x.i===mod(primary.i-1)||x.i===mod(primary.i+1));
if(primary&&!joy)flags.push('未找到相生的輔助喜神');
const review=flags.length>0, hold=!!special||!primary||patterns.length>0||clashes.length>0||(urgent&&climateMissing.some(i=>!candidates.includes(i)))||(ranks.length>1&&ranks[0].points-ranks[1].points<.6);
const use=hold?'待複核':elements[primary.i], happy=hold||!joy?'待複核':elements[joy.i];
const avoid=hold?[]:(strong?[day,resource]:[output,wealth,officer]).filter(i=>!climate.includes(i)).map(i=>elements[i]);
const details=['月令：'+month+'；'+(order?'得令或得月令生扶':'未得月令直接生扶'),'通根：'+(roots.map(x=>x.branch+'（'+(x.w>=.6?'主氣':'中餘氣')+'）').join('、')||'未見同類藏干根'),'得地：'+(roots.some(x=>x.i===2)?'日支有根':'日支未見同類根'),'得勢：'+allies+' 個非日主天干生扶','透干：'+[...new Set(ss.filter(s=>hidden[month].some(([t])=>t===s)))].join('、'),'調候參考：'+climateStems+'（自訂季節篩查表）','通關候選：'+(bridges.map(i=>elements[i]).join('、')||'未見明顯條件'),'合沖：'+(patterns.concat(clashes.map(x=>'六沖 '+x)).join('；')||'未見完整合局或六沖'),'格局：'+(special||'未見本模型的極端從格條件'),'扶抑排序：'+(ranks.map(x=>elements[x.i]+'（'+x.reasons.join('、')+'）').join('；')||'待辨格局')];
return {elements,percent,day:elements[day],status,use,joy:happy,avoid,review,candidates:hold?[]:[use,...(joy?[happy]:[])],reason:primary?primary.reasons.join('、'):'需先辨格局',note:review?flags.join('；'):'扶抑與調候初步相容，仍非確定命理結論。',details,gems:{木:'祖母綠、綠碧璽',火:'紅寶石、粉色尖晶石',土:'黃水晶、黃色藍寶石',金:'白鑽、白色藍寶石',水:'藍寶石、海藍寶'}};
}

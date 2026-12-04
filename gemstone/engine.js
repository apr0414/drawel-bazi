/* V3 experimental transparent Zi Ping heuristic, not a validated classical authority. */
function analyze(p,extra=[]){
p=p.concat(extra);
const elements=['木','火','土','金','水'], stems='甲乙丙丁戊己庚辛壬癸', hidden={子:[['癸',1]],丑:[['己',.6],['癸',.3],['辛',.1]],寅:[['甲',.6],['丙',.3],['戊',.1]],卯:[['乙',1]],辰:[['戊',.6],['乙',.3],['癸',.1]],巳:[['丙',.6],['戊',.3],['庚',.1]],午:[['丁',.7],['己',.3]],未:[['己',.6],['丁',.3],['乙',.1]],申:[['庚',.6],['壬',.3],['戊',.1]],酉:[['辛',1]],戌:[['戊',.6],['辛',.3],['丁',.1]],亥:[['壬',.7],['甲',.3]]};

const idx=s=>Math.floor(stems.indexOf(s)/2), mod=i=>(i+5)%5, day=idx(p[2][0]), bs=p.map(x=>x[1]), ss=p.map(x=>x[0]), month=bs[1], season=idx(hidden[month][0][0]), resource=mod(day-1), output=mod(day+1), wealth=mod(day+2), officer=mod(day+3);
const raw=[0,0,0,0,0], roots=[], exposed=[];
p.forEach((x,i)=>{if(i!==2){raw[idx(x[0])]+=i===1?1.3:i===4?1.2:i===5?.8:1;exposed.push(idx(x[0]));}hidden[x[1]].forEach(([s,w])=>{raw[idx(s)]+=w*([1,2.6,1.6,1.2,1.2,.8][i]||.8);if(idx(s)===day)roots.push({branch:x[1],w,i});});});

const clashes=['子午','丑未','寅申','卯酉','辰戌','巳亥'].filter(x=>[...x].every(b=>bs.includes(b)));
const patterns=[], flags=[];
const stemPairs=[['甲己',2],['乙庚',3],['丙辛',4],['丁壬',0],['戊癸',1]];
const branchPairs=[['子丑',2],['寅亥',0],['卯戌',1],['辰酉',3],['巳申',4],['午未',2]];
const triples=[['申子辰',4],['亥卯未',0],['寅午戌',1],['巳酉丑',3]];
const meetings=[['寅卯辰',0],['巳午未',1],['申酉戌',3],['亥子丑',4]];

const groups=[], occupied=new Set(), stemFactor=p.map(()=>1), branchFactor=p.map(()=>1);
const stemWeight=i=>i===2?0:i===1?1.3:i===4?1.2:i===5?.8:1;
const branchWeight=i=>([1,2.6,1.6,1.2,1.2,.8][i]||.8);
function add(kind,pair,target,arr,layer){
 const positions=arr.map((s,i)=>pair.includes(s)?i:-1).filter(i=>i>=0);
 if(![...pair].every(s=>arr.includes(s)))return;
 const duplicate=positions.length>pair.length;
 const adjacent=pair.length>2||positions.some(i=>positions.includes(i+1)&&arr[i]!==arr[i+1]);
 const broken=layer==='b'&&clashes.some(c=>[...pair].some(b=>c.includes(b)));
 const seasonal=season===target||season===mod(target-1);
 const visible=ss.some((s,i)=>idx(s)===target&&(layer!=='s'||!positions.includes(i)));
 const rooted=bs.some(b=>hidden[b].some(([s,w])=>idx(s)===target&&w>=.3));
 groups.push({kind,pair,target,positions,layer,duplicate,adjacent,broken,seasonal,visible,rooted});
}
for(const [p,t] of stemPairs)add('天干五合',p,t,ss,'s');
for(const [p,t] of meetings)add('地支三會',p,t,bs,'b');
for(const [p,t] of triples)add('地支三合',p,t,bs,'b');
for(const [p,t] of branchPairs)add('地支六合',p,t,bs,'b');
for(const g of groups){
 const {kind,pair,target,positions,layer,duplicate,adjacent,broken,seasonal,visible,rooted}=g;
 const competing=groups.some(x=>x!==g&&x.layer===layer&&x.target!==target&&x.positions.some(i=>positions.includes(i)));
 const used=positions.some(i=>occupied.has(layer+i));
 const dayInvolved=layer==='s'&&positions.includes(2);
 let rate=0, label='';
 if(broken){label='沖破合局，保留原氣';}
 else if(duplicate||competing){label='爭合／競合，降低合絆作用';rate=adjacent?.08:0;flags.push(pair+' 存在競合，權重僅為估算');}
 else if(used){label='同向合局重疊，不重複計權';}
 else if(seasonal&&visible&&rooted&&adjacent&&!dayInvolved){label='符合模型合化條件，部分轉移原氣';rate=layer==='s'?.55:.65;}
 else{label='合而不化，保留原氣並計合絆';rate=adjacent?.18:0;if(dayInvolved)flags.push(pair+' 涉及日主合化，需複核化氣格');}
 if(rate>0&&!used){
  for(const i of positions){
   if(layer==='s'){
    const w=stemWeight(i)*rate;raw[idx(ss[i])]-=w;
    if(label.includes('部分轉移'))raw[target]+=w;else stemFactor[i]*=1-rate;
   }else{
    for(const [s,w] of hidden[bs[i]]){const v=w*branchWeight(i)*rate;raw[idx(s)]-=v;if(label.includes('部分轉移'))raw[target]+=v;}
    branchFactor[i]*=1-rate;
   }
   occupied.add(layer+i);
  }
 }
 patterns.push(kind+' '+pair+' → '+elements[target]+'：'+label+(rate&&!used?'（模型調整 '+Math.round(rate*100)+'%）':''));
}
for(const c of clashes)for(let i=0;i<p.length;i++)if(c.includes(bs[i])){
 const rate=.12*branchFactor[i];for(const [s,w] of hidden[bs[i]])raw[idx(s)]-=w*branchWeight(i)*rate;branchFactor[i]*=.88;
}
if(clashes.length)flags.push('六沖已納入根氣折減：'+clashes.join('、'));
const mult=elements.map((_,i)=>i===season?1.5:i===mod(season+1)?1.2:i===mod(season-1)?.85:i===mod(season+2)?.65:.75);
const weighted=raw.map((v,i)=>v*mult[i]),total=weighted.reduce((a,b)=>a+b,0),percent=weighted.map(v=>100*v/total);
const support=(weighted[day]+weighted[resource])/total;
const order=season===day||season===resource, rootStrength=roots.reduce((a,x)=>a+x.w*branchFactor[x.i]*(x.i===1?1.5:x.i===2?1.2:1),0), allies=ss.reduce((n,s,i)=>n+(i!==2&&(idx(s)===day||idx(s)===resource)?stemFactor[i]:0),0);
const strength=support+(order?.04:-.04)+Math.min(rootStrength,2)*.035+(allies-1)*.025;
const strong=strength>=.58, weak=strength<=.42;
const status=strong?'偏強':weak?'偏弱':'中和附近';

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
if(support<.19&&rootStrength===0&&allies<.1){const dominant=[output,wealth,officer].sort((a,b)=>weighted[b]-weighted[a])[0];special=dominant===wealth?'從財候選':dominant===officer?'從殺候選':'從兒／從弱候選';}
if(special)flags.push(special+'，不自動定格，暫列一般取用候選');
if(!strong&&!weak)flags.push('旺衰接近中和，取用需辨格局');
// All five elements remain eligible; seasonal and structural needs can override simple strength.
const candidates=[0,1,2,3,4];
const bridges=elements.map((_,i)=>i).filter(i=>percent[mod(i-1)]>=22&&percent[mod(i+1)]>=22);
const fullWoodMeeting=bs.includes('寅')&&bs.includes('卯')&&bs.includes('辰');
const earthPressure=percent[2]>=25;
const springWoodMoisture=day===0&&month==='辰'&&fullWoodMeeting&&earthPressure;
// Structural screening: candidates, not confirmed classical patterns.
const structure=[];
const visibleGod=(rel,same)=>ss.some((s,i)=>i!==2&&idx(s)===rel&&(stems.indexOf(s)%2===stems.indexOf(ss[2])%2)===same);
const hasHurt=visibleGod(output,false), hasFood=visibleGod(output,true), hasKill=visibleGod(officer,true), hasSeal=ss.some((s,i)=>i!==2&&idx(s)===resource);
const wealthHeavy=weak&&percent[wealth]>=28;
const hurtSeal=hasHurt&&hasSeal&&percent[output]>=15&&percent[resource]>=8;
const foodKill=hasFood&&hasKill&&percent[output]>=12&&percent[officer]>=12;
if(wealthHeavy)structure.push('財多身弱候選：先檢查印比救應及是否真從財');
if(hurtSeal)structure.push('傷官配印候選：須核實印星根氣、財星破印及傷印平衡');
if(foodKill)structure.push('食神制殺候選：須核實食神與七殺力量及日主承受力');
if(special)structure.push(special+'：須核實逆勢根氣，不直接定格');
if(urgent)structure.push('寒暖調候優先複核');
if(patterns.some(x=>x.includes('合而不化')))structure.push('合而不化：不得直接視為化神成格');
if(patterns.some(x=>x.includes('部分轉移')))structure.push('合化候選：模型部分轉移不等於古法成格');
const ranks=candidates.map(i=>{let points=0,reasons=[];
if(strong){if(i===output){points+=3;reasons.push('食傷泄秀');}if(i===wealth){points+=2;reasons.push('財星耗身');}if(i===officer){points+=2.5;reasons.push('官殺制身');}if(i===day||i===resource)points-=1;}
else if(weak){if(i===resource){points+=3;reasons.push('印星生身');}if(i===day){points+=2.5;reasons.push('比劫扶身');}if(i===officer||i===wealth)points-=1;}
else points+=1;
if(climate.includes(i)){points+=urgent&&climateMissing.includes(i)?4:2;reasons.push('月令調候候選');}
if(bridges.includes(i)){points+=1.5;reasons.push('生化通關候選');}
if(percent[i]>35)points-=2;
if(wealthHeavy&&!special){if(i===day)points+=1.5;if(i===resource)points+=1;if(i===wealth)points-=2;}
if(hurtSeal&&i===resource&&percent[resource]<25){points+=1.5;reasons.push('傷官配印候選：印星制傷');}
if(foodKill&&i===output&&!weak&&percent[output]<30){points+=1.5;reasons.push('食神制殺候選');}
if(urgent&&climateMissing.includes(i)){points+=2;reasons.push('寒暖調候優先複核');}

if(springWoodMoisture){if(i===4){points+=9;reasons.push('辰月木會局且土氣偏重：依人工校正規則優先潤木');}if(i===1){points+=5;reasons.push('火為泄秀及調候輔助候選');}if(i===2){points-=5;reasons.push('土氣偏重，不再優先增土');}}
return {i,points,reasons};}).sort((a,b)=>b.points-a.points);
if(ranks[0].points-ranks[1].points<.6)flags.push('取用排序接近');
if(springWoodMoisture)flags.push('辰月木會局潤木規則依人工案例校正，仍須核實合化及寒暖燥濕');
const primary=ranks[0], joy=ranks[1];
const use=elements[primary.i], happy=elements[joy.i];
const avoidRanks=candidates.filter(i=>i!==primary.i&&i!==joy.i).map(i=>({i,score:percent[i]+(strong&&(i===day||i===resource)?8:0)+(weak&&[wealth,officer,output].includes(i)?8:0)+(springWoodMoisture&&i===2?30:0)})).sort((a,b)=>b.score-a.score);
const avoid=[elements[avoidRanks[0].i]];
if(structure.length)flags.push(...structure);const review=flags.length>0;
const details=['格局篩查：'+(structure.join('；')||'未觸發新增格局條件'),'月令：'+month+'；'+(order?'得令或得月令生扶':'未得月令直接生扶'),'通根：'+(roots.map(x=>x.branch+'（'+(x.w>=.6?'主氣':'中餘氣')+'）').join('、')||'未見同類藏干根'),'得地：'+(roots.some(x=>x.i===2)?'日支有根':'日支未見同類根'),'得勢：'+allies.toFixed(2)+'（非日主天干生扶有效權重）','透干：'+[...new Set(ss.filter(s=>hidden[month].some(([t])=>t===s)))].join('、'),'調候參考：'+climateStems+'（自訂季節篩查表）','通關候選：'+(bridges.map(i=>elements[i]).join('、')||'未見明顯條件'),'合沖：'+(patterns.concat(clashes.map(x=>'六沖 '+x)).join('；')||'未見完整合局或六沖'),'格局：'+(special||'未見本模型的極端從格條件'),'扶抑排序：'+(ranks.map(x=>elements[x.i]+'（'+x.reasons.join('、')+'）').join('；')||'待辨格局')];
return {elements,percent,day:elements[day],status,use,joy:happy,avoid,review,candidates:[use,happy],reason:primary?primary.reasons.join('、'):'需先辨格局',note:review?flags.join('；'):'扶抑與調候初步相容，仍非確定命理結論。',details,gems:{木:'祖母綠、綠碧璽',火:'紅寶石、粉色尖晶石',土:'黃水晶、黃色藍寶石',金:'白鑽、白色藍寶石',水:'藍寶石、海藍寶'}};
}

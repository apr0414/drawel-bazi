/* V3 experimental transparent Zi Ping heuristic, not a validated classical authority. */
function analyze(p,extra=[]){p=p.concat(extra);
const elements=['木','火','土','金','水'], stems='甲乙丙丁戊己庚辛壬癸', hidden={子:[['癸',1]],丑:[['己',.6],['癸',.3],['辛',.1]],寅:[['甲',.6],['丙',.3],['戊',.1]],卯:[['乙',1]],辰:[['戊',.6],['乙',.3],['癸',.1]],巳:[['丙',.6],['戊',.3],['庚',.1]],午:[['丁',.7],['己',.3]],未:[['己',.6],['丁',.3],['乙',.1]],申:[['庚',.6],['壬',.3],['戊',.1]],酉:[['辛',1]],戌:[['戊',.6],['辛',.3],['丁',.1]],亥:[['壬',.7],['甲',.3]]};

const idx=s=>Math.floor(stems.indexOf(s)/2), mod=i=>(i+5)%5, day=idx(p[2][0]), bs=p.map(x=>x[1]), ss=p.map(x=>x[0]), month=bs[1], season=idx(hidden[month][0][0]), resource=mod(day-1), output=mod(day+1), wealth=mod(day+2), officer=mod(day+3);
const raw=[0,0,0,0,0], roots=[], exposed=[];
p.forEach((x,i)=>{if(i!==2){raw[idx(x[0])]+=i===1?1.3:1;exposed.push(idx(x[0]));}hidden[x[1]].forEach(([s,w])=>{raw[idx(s)]+=w*([1,2.6,1.6,1.2,1.2,.8,.5][i]||.5);if(idx(s)===day)roots.push({branch:x[1],w,i});});});

const clashes=['子午','丑未','寅申','卯酉','辰戌','巳亥'].filter(x=>[...x].every(b=>bs.includes(b)));
const patterns=[], flags=[];
const stemPairs=[['甲己',2],['乙庚',3],['丙辛',4],['丁壬',0],['戊癸',1]];
const branchPairs=[['子丑',2],['寅亥',0],['卯戌',1],['辰酉',3],['巳申',4],['午未',2]];
const triples=[['申子辰',4],['亥卯未',0],['寅午戌',1],['巳酉丑',3]];
const meetings=[['寅卯辰',0],['巳午未',1],['申酉戌',3],['亥子丑',4]];

const groups=[], occupied=new Set(), stemFactor=p.map(()=>1), branchFactor=p.map(()=>1);
const stemWeight=i=>i===2?0:i===1?1.3:1;
const branchWeight=i=>([1,2.6,1.6,1.2,1.2,.8,.5][i]||.5);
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
const extended=[];
const pairPresent=q=>[...q].every(b=>bs.includes(b));
for(const [q,t] of triples){for(const pair of [q.slice(0,2),q.slice(1),q[0]+q[2]])if(pairPresent(pair)&&!pairPresent(q)){const arch=pair===q[0]+q[2];extended.push((arch?'拱合':'半三合')+' '+pair+' → '+elements[t]);if(!arch&&!clashes.some(c=>[...pair].some(b=>c.includes(b)))&&(season===t||season===mod(t-1))&&ss.some(x=>idx(x)===t))raw[t]+=.2;}}
for(const [q,t] of meetings)if(pairPresent(q[0]+q[2])&&!pairPresent(q))extended.push('拱會 '+q[0]+q[2]+'（待引動）');
for(const q of ['寅丑','午亥','卯申'])if(pairPresent(q))extended.push('暗合候選 '+q);
for(const q of ['甲庚','乙辛','丙壬','丁癸'])if([...q].every(x=>ss.includes(x))){extended.push('天干相沖 '+q);for(let i=0;i<p.length;i++)if(q.includes(ss[i])){raw[idx(ss[i])]=Math.max(0,raw[idx(ss[i])]-stemWeight(i)*stemFactor[i]*.08);}}
for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){if(p[i]===p[j])extended.push('伏吟 '+p[i]);if(clashes.some(c=>c.includes(bs[i])&&c.includes(bs[j])&&bs[i]!==bs[j])&&[2,3].includes(mod(idx(ss[i])-idx(ss[j]))))extended.push('天剋地沖／反吟候選 '+p[i]+'／'+p[j]);}
for(const b of ['辰','戌','丑','未'])if(bs.includes(b)){const t={辰:4,戌:1,丑:3,未:0}[b];extended.push(b+'庫（'+elements[t]+'）'+(t===wealth?'／財庫':'')+'：'+(clashes.some(c=>c.includes(b))?'逢沖，開庫候選，亦可能傷庫':groups.some(g=>g.layer==='b'&&g.pair.includes(b))?'逢合，閉庫候選':'未見直接沖合'));}
for(const g of groups)if(g.positions.some(i=>i>=4))extended.push('歲運引動 '+g.kind+' '+g.pair);
if(groups.some(g=>g.adjacent&&!g.broken))extended.push('貪合忘剋候選：已依合絆折減原氣');
if(clashes.length&&groups.some(g=>g.layer==='b'&&g.broken))extended.push('沖解合候選：沖破合局不轉氣');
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

// 格局取用：保守條件篩查，非古法定格保證。
const godOf=s=>{const k=stems.indexOf(s),rel=mod(idx(s)-day),same=k%2===stems.indexOf(ss[2])%2;return [['比肩','劫財'],['食神','傷官'],['偏財','正財'],['七殺','正官'],['偏印','正印']][rel][same?0:1];};
const regularNames={正官:'正官格',七殺:'七殺格',正財:'正財格',偏財:'偏財格',正印:'正印格',偏印:'偏印格',食神:'食神格',傷官:'傷官格'};
const monthHidden=hidden[month], exposedMonth=monthHidden.filter(([s])=>ss.some((t,i)=>i!==2&&t===s));
const chosen=exposedMonth.find(([s])=>regularNames[godOf(s)])||monthHidden.find(([s])=>regularNames[godOf(s)]);
const mainGod=chosen?godOf(chosen[0]):godOf(monthHidden[0][0]);
const regular=regularNames[mainGod]||'月令比劫（建祿／月劫另辨）';
const G={};p.forEach((x,i)=>{if(i!==2)G[godOf(x[0])]=(G[godOf(x[0])]||0)+stemWeight(i)*stemFactor[i];hidden[x[1]].forEach(([s,w])=>G[godOf(s)]=(G[godOf(s)]||0)+w*branchWeight(i)*branchFactor[i]);});
const g=k=>G[k]||0, has=k=>g(k)>=.6;
let patternUse=[], formation=[], damage=[], rescue=[];
const enough=i=>percent[i]>=12;
switch(mainGod){
case '正官':patternUse=[resource,wealth];if(has('傷官'))damage.push('傷官見官');if(has('七殺'))damage.push('官殺混雜');if(enough(resource))rescue.push('印星制傷、生身');if(enough(wealth))formation.push('財生官');break;
case '七殺':patternUse=weak?[resource]:[output,resource];if(enough(output)&&!weak)formation.push('食傷制殺');if(enough(resource))rescue.push('殺印相生');if(!enough(output)&&!enough(resource))damage.push('七殺缺制化');break;
case '正財':case '偏財':patternUse=weak?[resource,day]:[output,wealth];if(enough(output))formation.push('食傷生財');if(weak)damage.push('身弱承財不足');if(percent[day]>percent[wealth]+percent[output]*.5)damage.push('比劫爭財');if(enough(output))rescue.push('食傷通關');break;
case '正印':case '偏印':patternUse=strong?[output,wealth]:[officer,resource];if(enough(officer))formation.push('官殺生印');if(percent[wealth]>percent[resource]&&enough(wealth))damage.push('財破印');if(enough(officer))rescue.push('官殺通關');if(mainGod==='偏印'&&has('食神')&&percent[resource]>percent[output])damage.push('梟印奪食');break;
case '食神':patternUse=weak?[resource,day]:[wealth,output];if(enough(wealth))formation.push('食神生財');if(has('七殺')&&!weak)formation.push('食神制殺');if(has('偏印')&&percent[resource]>percent[output])damage.push('梟印奪食');if(enough(wealth))rescue.push('財星制梟');break;
case '傷官':patternUse=weak?[resource,day]:[wealth,output];if(enough(wealth))formation.push('傷官生財');if(enough(resource)){formation.push('傷官配印條件');rescue.push('印星制傷');}if(has('正官'))damage.push('傷官見官');break;
}
if(clashes.some(c=>c.includes(month)))damage.push('月令逢沖');
let specialName='',specialUse=[],specialAvoid=[];
const dominant=[output,wealth,officer].sort((a,b)=>weighted[b]-weighted[a])[0];
const follow=support<.19&&rootStrength===0&&allies<.1&&percent[dominant]>=45;
if(follow){specialName=dominant===wealth?'從財格':dominant===officer?'從殺格':'從兒格';specialUse=[dominant,mod(dominant+1)];specialAvoid=[day,resource];}
const meeting=groups.some(v=>v.layer==='b'&&v.target===day&&v.positions.length>=3&&!v.broken);
if(support>.83&&rootStrength>=2&&allies>=2&&percent[officer]<8){specialName=meeting&&percent[day]>=55?['曲直格','炎上格','稼穡格','從革格','潤下格'][day]+'（專旺格）':'從強格';specialUse=[day,resource];specialAvoid=[officer,wealth];}
const transform=groups.find(v=>v.layer==='s'&&v.positions.includes(2)&&v.seasonal&&v.visible&&v.rooted&&v.adjacent&&!v.duplicate&&!groups.some(z=>z!==v&&z.layer==='s'&&z.positions.some(i=>v.positions.includes(i)))&&rootStrength<.3&&percent[v.target]>=45&&!clashes.length);
if(transform){specialName='化氣格（化'+elements[transform.target]+'）';specialUse=[transform.target,mod(transform.target-1)];specialAvoid=[mod(transform.target+3)];}
const patternState=damage.length?(rescue.length?'有破格因素及救應候選':'有破格因素，救應不足'):formation.length?'具成格條件候選':'取格候選，成格條件待核';
const priority=specialName?'特殊格局取用優先（候選）':urgent?'急迫調候優先，再辨格局與扶抑':damage.length&&!rescue.length?'扶抑與救應優先，再辨格局、調候':'格局取用與扶抑並衡，調候校正';
structure.push('月令取格：'+regular+'；'+patternState+'；成格因素：'+(formation.join('、')||'未見明顯條件')+'；破格因素：'+(damage.join('、')||'未見本表條件')+'；救應：'+(rescue.join('、')||'未見本表條件'));
if(specialName)structure.push(specialName+'：符合保守篩查門檻，仍需人工定格');
structure.push('取用優先：'+priority+'；格局用神候選：'+(patternUse.map(i=>elements[i]).join('、')||'待辨')+'；調候候選：'+climate.map(i=>elements[i]).join('、'));

const disease=percent.indexOf(Math.max(...percent)), medicine=mod(disease+3), drain=mod(disease+1), remedy=percent[disease]>=35?(weak&&disease===officer?resource:weak&&disease===wealth?day:percent[medicine]>=25?drain:medicine):-1;
if(remedy>=0)structure.push('病藥候選：'+elements[disease]+'偏旺；藥神 '+elements[remedy]+'；'+(percent[remedy]<8?'藥力不足':'具一定救應力量'));
if(!specialName&&support<.28&&percent[dominant]>=40)structure.push('假從候選：仍有印比或殘根，暫按一般取用');
if(specialName&&follow)structure.push('真從候選：未見有效根氣及透干印比');
if(bridges.length)extended.push('貪生忘剋／通關候選：'+bridges.map(i=>elements[i]).join('、'));
structure.push(...extended);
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
if(remedy===i&&!specialName){points+=1;reasons.push('病藥救應候選');}if(patternUse.includes(i)){points+=damage.length&&!rescue.length?.5:2;reasons.push('正格取用候選');}
if(specialName){if(specialUse.includes(i)){points+=i===specialUse[0]?12:9;reasons.push('特殊格局順勢取用候選');}if(specialAvoid.includes(i))points-=10;}
return {i,points,reasons};}).sort((a,b)=>b.points-a.points);
if(ranks[0].points-ranks[1].points<.6)flags.push('取用排序接近');
if(springWoodMoisture)flags.push('辰月木會局潤木規則依人工案例校正，仍須核實合化及寒暖燥濕');
const primary=ranks[0], joy=ranks[1];
const use=elements[primary.i], happy=elements[joy.i];
const avoidRanks=candidates.filter(i=>i!==primary.i&&i!==joy.i).map(i=>({i,score:percent[i]+(strong&&(i===day||i===resource)?8:0)+(weak&&[wealth,officer,output].includes(i)?8:0)+(springWoodMoisture&&i===2?30:0)+(specialAvoid.includes(i)?40:0)})).sort((a,b)=>b.score-a.score);
const avoid=[elements[avoidRanks[0].i]];
if(structure.length)flags.push(...structure);const review=flags.length>0;
const details=['格局篩查：'+(structure.join('；')||'未觸發新增格局條件'),'月令：'+month+'；'+(order?'得令或得月令生扶':'未得月令直接生扶'),'通根：'+(roots.map(x=>x.branch+'（'+(x.w>=.6?'主氣':'中餘氣')+'）').join('、')||'未見同類藏干根'),'得地：'+(roots.some(x=>x.i===2)?'日支有根':'日支未見同類根'),'得勢：'+allies.toFixed(2)+'（非日主天干生扶有效權重）','透干：'+[...new Set(ss.filter(s=>hidden[month].some(([t])=>t===s)))].join('、'),'調候參考：'+climateStems+'（自訂季節篩查表）','通關候選：'+(bridges.map(i=>elements[i]).join('、')||'未見明顯條件'),'合沖：'+(patterns.concat(clashes.map(x=>'六沖 '+x)).join('；')||'未見完整合局或六沖'),'格局：'+(special||'未見本模型的極端從格條件'),'扶抑排序：'+(ranks.map(x=>elements[x.i]+'（'+x.reasons.join('、')+'）').join('；')||'待辨格局')];
return {structure,regular,patternState,priority,specialName,elements,percent,day:elements[day],status,use,joy:happy,avoid,review,candidates:[use,happy],reason:primary?primary.reasons.join('、'):'需先辨格局',note:review?flags.join('；'):'扶抑與調候初步相容，仍非確定命理結論。',details,gems:{木:'祖母綠、綠碧璽',火:'紅寶石、粉色尖晶石',土:'黃水晶、黃色藍寶石',金:'白鑽、白色藍寶石',水:'藍寶石、海藍寶'}};
}

/* Transparent preliminary balancing heuristic; not a definitive Yong Shen engine. */
function analyze(p){
const elements=['木','火','土','金','水'], stems='甲乙丙丁戊己庚辛壬癸', hidden={子:[['癸',1]],丑:[['己',.6],['癸',.3],['辛',.1]],寅:[['甲',.6],['丙',.3],['戊',.1]],卯:[['乙',1]],辰:[['戊',.6],['乙',.3],['癸',.1]],巳:[['丙',.6],['戊',.3],['庚',.1]],午:[['丁',.7],['己',.3]],未:[['己',.6],['丁',.3],['乙',.1]],申:[['庚',.6],['壬',.3],['戊',.1]],酉:[['辛',1]],戌:[['戊',.6],['辛',.3],['丁',.1]],亥:[['壬',.7],['甲',.3]]};
const idx=s=>Math.floor(stems.indexOf(s)/2), score=[0,0,0,0,0];
p.forEach((x,i)=>{if(i!==2)score[idx(x[0])]+=1;hidden[x[1]].forEach(([s,w])=>score[idx(s)]+=w*(i===1?2.5:1.2));});
const day=idx(p[2][0]), season=idx(hidden[p[1][1]][0][0]), mult=[1,1,1,1,1];mult[season]=1.5;mult[(season+1)%5]=1.2;mult[(season+2)%5]=.75;mult[(season+3)%5]=.85;
const weighted=score.map((v,i)=>v*mult[i]),total=weighted.reduce((a,b)=>a+b,0),percent=weighted.map(v=>100*v/total), support=(weighted[day]+weighted[(day+4)%5])/total;
let status=support>.58?'初判偏強':support<.42?'初判偏弱':'初判接近平衡', candidates=support>.58?[(day+1)%5,(day+2)%5,(day+3)%5]:support<.42?[(day+4)%5,day]:[];

// Version 2: explicit ranked heuristic, not a classical rule table.
const cold='亥子丑'.includes(p[1][1]), hot='巳午未'.includes(p[1][1]);
const climate=cold?1:hot?4:null;
const clashPairs=['子午','丑未','寅申','卯酉','辰戌','巳亥'];
const branches=p.map(x=>x[1]);
const clashes=clashPairs.filter(pair=>branches.includes(pair[0])&&branches.includes(pair[1]));
const extreme=support>.85||support<.15;
const ranks=candidates.map(i=>{
 let points=0, reasons=[];
 if(support>.58){
 if(i===(day+1)%5){points+=3;reasons.push('泄秀疏導日主');}
 if(i===(day+3)%5){points+=2;reasons.push('官殺制衡日主');}
 if(i===(day+2)%5){points+=1;reasons.push('財星耗身');}
 }else{
 if(i===(day+4)%5){points+=3;reasons.push('印星生扶日主');}
 if(i===day){points+=2;reasons.push('比劫扶身');}
 }
 points+=(20-percent[i])/15;
 if(i===climate){points+=2;reasons.push(cold?'冬月暖局參考':'夏月潤燥參考');}
 // A generating intermediary between two substantial controlling elements.
 if(percent[(i+4)%5]>=22&&percent[(i+1)%5]>=22){points+=1;reasons.push('生化通關參考');}
 return {i,points,reasons};
}).sort((a,b)=>b.points-a.points);
const review=extreme||clashes.length>0||ranks.length<2||(ranks.length>1&&ranks[0].points-ranks[1].points<.35)||(climate!==null&&!candidates.includes(climate));
const primary=ranks[0], secondary=ranks.slice(1).find(x=>x.i===(primary.i+4)%5||x.i===(primary.i+1)%5);
const joy=secondary||ranks[1];
const avoid=(support>.58?[day,(day+4)%5]:support<.42?[(day+1)%5,(day+2)%5,(day+3)%5]:[]).filter(i=>i!==climate);
return {elements,percent,day:elements[day],status,candidates:primary?[elements[primary.i],...(joy?[elements[joy.i]]:[])]:[],use:primary?elements[primary.i]:'待判讀',joy:joy?elements[joy.i]:'待判讀',avoid:avoid.map(i=>elements[i]),review,reason:primary?primary.reasons.join('、'):'日主接近平衡',note:review?'命局存在接近平衡、極端旺衰、沖支、調候衝突或排序接近等情形，建議人工複核，不宜直接定論。':'依簡化扶抑、季節與通關權重排序；仍需完整格局判讀確認。',gems:{木:'祖母綠、綠碧璽',火:'紅寶石、粉色尖晶石',土:'黃水晶、黃色藍寶石',金:'白鑽、白色藍寶石',水:'藍寶石、海藍寶'}};}

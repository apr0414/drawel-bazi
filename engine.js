/* Transparent preliminary balancing heuristic; not a definitive Yong Shen engine. */
function analyze(p){
const elements=['木','火','土','金','水'], stems='甲乙丙丁戊己庚辛壬癸', hidden={子:[['癸',1]],丑:[['己',.6],['癸',.3],['辛',.1]],寅:[['甲',.6],['丙',.3],['戊',.1]],卯:[['乙',1]],辰:[['戊',.6],['乙',.3],['癸',.1]],巳:[['丙',.6],['戊',.3],['庚',.1]],午:[['丁',.7],['己',.3]],未:[['己',.6],['丁',.3],['乙',.1]],申:[['庚',.6],['壬',.3],['戊',.1]],酉:[['辛',1]],戌:[['戊',.6],['辛',.3],['丁',.1]],亥:[['壬',.7],['甲',.3]]};
const idx=s=>Math.floor(stems.indexOf(s)/2), score=[0,0,0,0,0];
p.forEach((x,i)=>{if(i!==2)score[idx(x[0])]+=1;hidden[x[1]].forEach(([s,w])=>score[idx(s)]+=w*(i===1?2.5:1.2));});
const day=idx(p[2][0]), season=idx(hidden[p[1][1]][0][0]), mult=[1,1,1,1,1];mult[season]=1.5;mult[(season+1)%5]=1.2;mult[(season+2)%5]=.75;mult[(season+3)%5]=.85;
const weighted=score.map((v,i)=>v*mult[i]),total=weighted.reduce((a,b)=>a+b,0),percent=weighted.map(v=>100*v/total), support=(weighted[day]+weighted[(day+4)%5])/total;
let status=support>.58?'初判偏強':support<.42?'初判偏弱':'初判接近平衡', candidates=support>.58?[(day+1)%5,(day+2)%5,(day+3)%5]:support<.42?[(day+4)%5,day]:[];
return {elements,percent,day:elements[day],status,candidates:candidates.map(i=>elements[i]),note:candidates.length?'依日主及月令權重提供候選方向，尚未區分主用神與輔助喜神。極端旺衰、合沖刑害與調候可能改變結論。':'接近平衡，建議人工判讀，不強行指定喜用神。',gems:{木:'祖母綠、綠碧璽',火:'紅寶石、粉色尖晶石',土:'黃水晶、黃色藍寶石',金:'白鑽、白色藍寶石',水:'藍寶石、海藍寶'}};}

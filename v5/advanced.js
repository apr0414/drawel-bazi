/* V4.0: traditional chart and luck-cycle display; interpretive screening only. */
function advancedReport(ec,p,a,gender,year){
 const stems='甲乙丙丁戊己庚辛壬癸', branches='子丑寅卯辰巳午未申酉戌亥', els=['木','火','土','金','水'];
 const hidden=['癸','己癸辛','甲丙戊','乙','戊乙癸','丙戊庚','丁己','己丁乙','庚壬戊','辛','戊辛丁','壬甲'];
 const day=stems.indexOf(p[2][0]), mod=(x,n)=>((x%n)+n)%n;
 const element=s=>els[Math.floor(stems.indexOf(s)/2)];
 function god(s){const i=stems.indexOf(s), rel=mod(Math.floor(i/2)-Math.floor(day/2),5),same=i%2===day%2;return [['比肩','劫財'],['食神','傷官'],['偏財','正財'],['七殺','正官'],['偏印','正印']][rel][same?0:1];}
 const stages=['長生','沐浴','冠帶','臨官','帝旺','衰','病','死','墓','絕','胎','養'], starts=[11,6,2,9,2,9,5,0,8,3];
 const stage=b=>stages[mod((branches.indexOf(b)-starts[day])*(day%2?-1:1),12)];
 const rows=[['十神',...p.map((x,i)=>i===2?'日主':god(x[0]))],['天干',...p.map(x=>x[0])],['地支',...p.map(x=>x[1])],['藏干',...p.map(x=>hidden[branches.indexOf(x[1])].split('').join(' '))],['藏干十神',...p.map(x=>hidden[branches.indexOf(x[1])].split('').map(god).join(' '))],['十二長生',...p.map(x=>stage(x[1]))],['納音',ec.getYearNaYin(),ec.getMonthNaYin(),ec.getDayNaYin(),ec.getTimeNaYin()],['旬空',ec.getYearXunKong(),ec.getMonthXunKong(),ec.getDayXunKong(),ec.getTimeXunKong()]];
 let out='<h3>進階四柱資料</h3><table class="bazi-table" style="overflow-wrap:anywhere"><thead><tr>'+['','年柱','月柱','日柱','時柱'].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,i)=>i===0?'<th>'+x+'</th>':'<td style="font-size:14px">'+(['藏干','藏干十神'].includes(row[0])?'<div style="display:grid;grid-template-columns:repeat('+x.split(' ').length+',minmax(0,1fr));align-items:start;gap:0">'+x.split(' ').map(v=>'<span style="display:block;text-align:center;line-height:1.45">'+(row[0]==='藏干十神'?[...v].join('<br>'):v)+'</span>').join('')+'</div>':x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const yun=ec.getYun(gender,2), start=yun.getStartSolar(), cycles=yun.getDaYun(12).filter(d=>d.getGanZhi());
 const date=new Date(), today=date.getFullYear()*10000+(date.getMonth()+1)*100+date.getDate();
 const first=start.getYear()*10000+start.getMonth()*100+start.getDay();
 const boundary=i=> (start.getYear()+i*10)*10000+start.getMonth()*100+start.getDay();
 const active=cycles.findIndex((d,i)=>today>=boundary(i)&&today<boundary(i+1));
 out+='<h3>你的十年大運</h3><p>'+ (yun.isForward()?'順行':'逆行')+'｜起運：'+yun.getStartYear()+'年 '+yun.getStartMonth()+'個月 '+yun.getStartDay()+'日 '+yun.getStartHour()+'小時（出生後）<br>交運起始：'+start.toYmd()+'</p><p>目前大運：'+(active>=0?cycles[active].getGanZhi():today<first?'尚未起運':'超出列表')+'</p><div style="display:flex;overflow:auto;gap:8px">'+cycles.map((d,i)=>'<div style="min-width:100px;border:1px solid #bca689;padding:10px;text-align:center;background:'+(i===active?'#e9dbc3':'#fffaf1')+'"><small>'+d.getStartYear()+'–'+d.getEndYear()+'</small><h3>'+d.getGanZhi()+'</h3><small>'+god(d.getGanZhi()[0])+'</small></div>').join('')+'</div>';
 function stars(x,context='natal',others=p,yearBranch=''){
 const found=[], b=x[1], st=x[0], ds=p[2][0];
 const add=(name,desc,source)=>{if(!found.some(v=>v.name===name&&v.source===source))found.push({name,desc,source});};
 const noble={甲:'丑未',戊:'丑未',庚:'丑未',乙:'子申',己:'子申',丙:'亥酉',丁:'亥酉',壬:'卯巳',癸:'卯巳',辛:'寅午'};
 const wen='巳午申酉申酉亥子寅卯', lu='寅卯巳午巳午申酉亥子', blade={甲:'卯',丙:'午',戊:'午',庚:'酉',壬:'子'};
 if(noble[ds].includes(b))add('天乙貴人','象徵協助與支持，可主動尋求可靠資源。','日干');
 if(wen[day]===b)add('文昌貴人','象徵學習、文字與技能整理。','日干');
 if(lu[day]===b)add('祿神（干祿）','象徵既有能力與資源的運用。','日干');
 const carriage='辰巳未申未申戌亥丑寅', kitchen='巳午巳午申酉亥子寅卯';
 if(carriage[day]===b)add('金輿','象徵生活資源、交通與物質安排。','日干');
 if(kitchen[day]===b)add('天廚','象徵飲食、生活照料與技藝。','日干');
 const blood='午子丑未寅申卯酉辰戌巳亥';
 if(blood[branches.indexOf(p[1][1])]===b)add('血刃','象徵行動與安全意識，宜遵守日常安全規範。','月支（寅月起丑法）');
 if(blade[ds]===b)add('羊刃','象徵自主與力度，宜留意決策節奏及界線。','日干');
 const sets=[['申子辰','寅','酉','辰','子'],['寅午戌','申','卯','戌','午'],['巳酉丑','亥','午','丑','酉'],['亥卯未','巳','子','未','卯']];
 [0,2].forEach(i=>{const z=sets.find(v=>v[0].includes(p[i][1])),source=i===0?'年支':'日支';if(b===z[1])add('驛馬','象徵移動、變化與新環境。',source);if(b===z[2])add('桃花','象徵社交與審美表達，不等同戀情。',source);if(b===z[3])add('華蓋','象徵獨立思考、藝術與專注。',source);if(b===z[4])add('將星','象徵組織、責任及領導主題。',source);});
 const hong='卯寅丑子亥戌酉申未午巳辰', hi=branches.indexOf(p[0][1]);if(b===hong[hi])add('紅鸞','象徵人際及關係議題，不預測婚期。','年支');if(branches.indexOf(b)===mod(branches.indexOf(hong[hi])+6,12))add('天喜','象徵慶祝與人際交流。','年支');
 if(ec.getDayXunKong().includes(b))add('旬空','象徵落實條件需再確認，不直接判吉凶。','日柱');
 const mb=branches.indexOf(p[1][1]), td='巳庚丁申壬辛亥甲癸寅丙乙'[mb], md='壬庚丙甲壬庚丙甲壬庚丙甲'[mb];
 if(st===td||b===td)add('天德貴人','象徵協調與修復資源。','月支');
 if(st===md)add('月德貴人','象徵合作與緩和摩擦。','月支');
 const tai=['子午','子午','卯酉','卯酉','辰戌丑未','辰戌丑未','寅亥','寅亥','巳申','巳申'], fu=['寅子','卯丑','寅子','亥','申','未','午','巳','辰','卯'], guo='戌亥丑寅丑寅辰巳未申';
 [0,2].forEach(i=>{const k=stems.indexOf(p[i][0]), src=i===0?'年干':'日干';if(tai[k].includes(b))add('太極貴人','象徵探索、理解與專注。',src);if(fu[k].includes(b))add('福星貴人','象徵支持與資源安排。',src);if(guo[k]===b)add('國印貴人','象徵制度、責任與文書。',src);});
 const ny=ec.getYearNaYin().slice(-1), school={金:'巳',木:'亥',水:'申',火:'寅',土:'申'}, hall={金:'申',木:'寅',水:'亥',火:'巳',土:'亥'};
 if(school[ny]===b)add('學堂','象徵學習與知識累積。','年柱納音（長生支法）');
 if(hall[ny]===b)add('詞館','象徵文字與表達。','年柱納音（臨官支法）');
 const lone=[['亥子丑','寅','戌'],['寅卯辰','巳','丑'],['巳午未','申','辰'],['申酉戌','亥','未']].find(v=>v[0].includes(p[0][1]));
 if(b===lone[1])add('孤辰','象徵獨處與自主需求，不代表孤獨終身。','年支');
 if(b===lone[2])add('寡宿','象徵私人空間與關係界線。','年支');
 const moving=[['申子辰','巳','亥'],['寅午戌','亥','巳'],['巳酉丑','寅','申'],['亥卯未','申','寅']];
 [0,2].forEach(i=>{const z=moving.find(v=>v[0].includes(p[i][1])),src=i===0?'年支':'日支';if(b===z[1])add('劫煞','象徵資源競合，需留意確認風險。',src);if(b===z[2])add('亡神','象徵注意力與安排的調整。',src);});
 if(branches.indexOf(b)===mod(branches.indexOf(p[0][1])+4,12))add('官符','象徵文書、規範及程序議題，宜核對合約與申報資料。','年支（歲前五位法）');
 const annualBase=yearBranch||p[0][1], offset=mod(branches.indexOf(b)-branches.indexOf(annualBase),12);
 if(offset===4&&yearBranch)add('官符','象徵文書、規範及程序議題，宜核對合約與申報資料。','流年支（歲前五位法）');
 if(offset===4)add('五鬼','象徵疑慮與溝通落差，宜核實資訊。',yearBranch?'流年支（歲前五位法）':'年支（歲前五位法）');
 if(offset===6){add('大耗','象徵資源耗用與支出安排，宜檢視預算。',yearBranch?'流年支':'年支');add('歲破','與基準年支相沖，象徵安排調整。',yearBranch?'流年支':'年支');}
 if(context==='day'){
 if(['庚辰','庚戌','壬辰','戊戌'].includes(x))add('魁罡','特殊日柱象徵，須配合格局，不單獨論吉凶。','日柱');
 if('丙子 丁丑 戊寅 辛卯 壬辰 癸巳 丙午 丁未 戊申 辛酉 壬戌 癸亥'.split(' ').includes(x))add('陰陽差錯','象徵感情緣分、相處期待與現實條件之間容易出現落差，亦可能涉及伴侶溝通及姻親關係的磨合。','日柱');
 if('甲辰 乙巳 丙申 丁亥 戊戌 己丑 庚辰 辛巳 壬申 癸亥'.split(' ').includes(x))add('十惡大敗','傳統日柱標記，不代表財務損失。','日柱');
 }
 return found;
 }
 function branchMeaning(x,y,source,target,label,context=p){
 const spouse=gender===0?['正官','七殺']:['正財','偏財'], wealth=['正財','偏財'];
 const pair=[x[1],y[1]].join(''), combine=['子丑','寅亥','卯戌','辰酉','巳申','午未'], k=combine.findIndex(z=>[...pair].every(b=>z.includes(b)));
 const describe=(v,n)=>{const hs=hidden[branches.indexOf(v[1])].split('');return hs.map((st,i)=>{const g=god(st), roles=[spouse.includes(g)?'配偶星':'',wealth.includes(g)?'財星':''].filter(Boolean);return roles.length?(n.endsWith(v)?n:n+v[1])+'藏'+st+'（'+g+'，'+roles.join('兼')+'，'+(i===0?'本氣':'非本氣')+'）':'';}).filter(Boolean);};
 const affected=[...describe(x,source),...describe(y,target)], palace=source==='日柱'||target==='日柱';const marriage=palace||affected.some(v=>v.includes('配偶星')), finance=affected.some(v=>v.includes('財星'));const domain=marriage&&finance?'婚姻與財務皆涉及':marriage?'婚姻／感情議題':finance?'財務議題':'未見直接婚姻或財務星象';const clean=(n,v)=>n.endsWith(v)?n:n+v[1];
 const both=combine.some(z=>[...pair].every(b=>z.includes(b)))&&['子酉','丑辰','寅亥','卯午','巳申','未戌'].some(z=>[...pair].every(b=>z.includes(b)));
 const el=['土','木','火','金','水','土'][k], all=[...p,...context,x,y], monthEl=element(hidden[branches.indexOf(p[1][1])][0]), seasonal=monthEl===el||els[mod(els.indexOf(monthEl)+1,5)]===el, visible=all.some(v=>element(v[0])===el), rooted=all.some(v=>hidden[branches.indexOf(v[1])].split('').some(st=>element(st)===el)), clash=all.some(v=>[x,y].some(w=>mod(branches.indexOf(v[1])-branches.indexOf(w[1]),12)===6)), externalBreak=all.some(v=>[x,y].some(w=>v[1]!==w[1]&&['子酉','丑辰','寅亥','卯午','巳申','未戌'].some(t=>t.includes(v[1])&&t.includes(w[1]))));const ok=seasonal&&visible&&rooted&&!clash&&!externalBreak;const verdict=ok?'偏向合化'+el:clash?'合受沖，合絆不穩，未達合化條件':externalBreak?'合中帶破，偏向合絆而不化':'偏向合絆而不化';const evidence=[seasonal?'原局月令支持化神':'原局月令不支持化神',visible?'化神透干':'化神未透干',rooted?'化神有根':'化神無根',clash?'有六沖干擾':'未見六沖干擾',externalBreak?'有六破干擾':'未見六破干擾'].join('、');
 return clean(source,x)+'與'+clean(target,y)+(label==='六合'?'六合（合化方向：'+['土','木','火','金','水','土'][k]+'）':'六破')+' ➤<br>'+(palace?'涉及夫妻宮。'+(label==='破'?'►象徵相處節奏、共同安排或溝通可能需要調整，可能出現感情緊繃或情緒緊張。':'►象徵伴侶互動及共同安排受到牽動。')+'<br>':'')+(affected.length?(label==='六合'?'合住候選：':'受破候選：')+'<br>· '+affected.join('<br>· ')+'<br>':'兩支藏干未見配偶星或財星。<br>')+(both?'此組同時有六合與六破，須並看。<br>':'')+(label==='六合'?'判斷：'+verdict+'。<br>判讀依據：'+evidence+'。':'六破不等於合住。影響分類：'+domain+'');
 }
 function assessFive(x,y,source,target,others,otherNames,el){
 const monthEl=element(hidden[branches.indexOf(p[1][1])][0]), seasonal=monthEl===el||els[mod(els.indexOf(monthEl)+1,5)]===el;
 const all=[x,...others], visible=all.some(v=>element(v[0])===el), rooted=all.some(v=>hidden[branches.indexOf(v[1])].split('').some(st=>element(st)===el));
 const competing=all.filter(v=>v[0]===x[0]).length>1||all.filter(v=>v[0]===y[0]).length>1;
 const i=names.indexOf(source),j=names.indexOf(target), adjacent=i<0||j<0||Math.abs(i-j)===1, dayInvolved=i===2||j===2;
 const clash=all.some(v=>v!==x&&v!==y&&[x,y].some(w=>mod(branches.indexOf(v[1])-branches.indexOf(w[1]),12)===6));
 const ok=seasonal&&visible&&rooted&&!competing&&adjacent&&!dayInvolved&&!clash;
 return '判斷：<strong>'+(ok?'具備合化條件，偏向化'+el+'。':'合而不化'+(competing?'（競合）':'')+'，保留原五行。')+'</strong>';
 }
 function assessAdverse(x,y,label,source,target,others){
 const main=v=>els.indexOf(element(hidden[branches.indexOf(v[1])][0]));
 const context=[x,...others], seasonal=source.startsWith('流月')?main(x):main(p[1]);
 const strength=[0,0,0,0,0];
 context.forEach(v=>{strength[els.indexOf(element(v[0]))]+=1;const hs=hidden[branches.indexOf(v[1])].split('');hs.forEach((t,i)=>strength[els.indexOf(element(t))]+=(hs.length===1?1:hs.length===2?[.7,.3][i]:[.6,.3,.1][i]));});
 const effective=strength.map((v,i)=>v*(i===seasonal?1.5:i===mod(seasonal+1,5)?1.2:i===mod(seasonal+2,5)?.65:.85));
 const relief=[x,y].some(v=>others.some(w=>w!==x&&w!==y&&['子丑','寅亥','卯戌','辰酉','巳申','午未'].some(t=>v[1]!==w[1]&&t.includes(v[1])&&t.includes(w[1]))));
 const roles=[...new Set([main(x),main(y)])], changes=roles.map(i=>{const pressure=effective[mod(i+3,5)], support=effective[i]+effective[mod(i+4,5)]*.5;const delta=pressure-support;return {e:els[i],delta,weak:delta>.35,strong:delta<-.35};});
 let score=0;changes.forEach(v=>{const role=[a.use,a.joy].includes(v.e)?1:a.avoid.includes(v.e)?-1:0;score+=role*(v.weak?-1:v.strong?1:0);});if(relief)score*=.5;
 const verdict=score>.25?'偏吉':score<-.25?'偏凶':'吉凶參半／作用未明';
 const meanings=[
 ['自主性、執行力及主導意識增強。','同業競爭、合作分潤及資源分配議題增加。','容易堅持自己的想法，不願受到他人限制。','個人主見增強，雙方容易各持己見。'],
 ['創意、表達及成果產出受到重視。','產品與技能變現的議題增加。','表達意願及交流需求提升。','較重視情感表達與互動。'],
 ['經營、資源配置與務實執行受到重視。','收入、支出及資產管理議題增加。','較重視互惠與實際承諾。','較重視共同生活與責任分配。'],
 ['制度、責任及工作要求受到重視。','合約與風險管理議題增加。','較重視規則與界線。','較重視承諾與相處規範。'],
 ['學習、研究與資源支持受到重視。','較重視知識投入與資源取得。','較重視支持及信任。','較重視理解與安全感。']];
 const detail=changes.map(v=>{const i=els.indexOf(v.e),rel=mod(i-Math.floor(day/2),5),role=[a.use,a.joy].includes(v.e)?'（喜用）':a.avoid.includes(v.e)?'（忌神）':'';
 const heading='<strong>'+v.e+role+(v.weak?'受制傾向較強':v.strong?'生扶及同類力量較強':'生剋力量接近')+'。</strong>';
 if(source.startsWith('流月')){
 if(v.strong)return '<div class="monthly-adverse-detail">'+heading+'<br>'+meanings[rel].map((t,j)=>'· '+['事業','財運','人際','感情'][j]+'：'+t).join('<br>')+'</div>';
 }
 if(v.strong)return '<div style="margin-top:8px">'+heading+'<ul style="margin:4px 0;padding-left:22px">'+meanings[rel].map((t,j)=>'<li><strong>'+['事業','財運','人際','感情'][j]+'：</strong>'+t+'</li>').join('')+'</ul></div>';
 if(v.weak){const attacker=mod(i+3,5),bridge=mod(attacker+1,5);const flow=effective[bridge]>=Math.max(.5,effective[attacker]*.2);const moderate=flow||v.delta<=effective[i]*.5;const wealth=rel===2,avoid=a.avoid.includes(v.e);const explanation=wealth?(moderate?(avoid?'象徵財務負擔減輕、資源牽制狀況減輕及經營壓力減輕。':'財星受到適度牽制，宜調整資源與收支配置。'):'可能出現比劫爭財的象徵，例如利益分配不均、競爭加劇、資金留存不易。'):(moderate?(avoid?'忌神作用受到適度限制，象徵相關壓力減輕。':'相關十神作用受到適度限制，宜調整安排。'):'相關十神力量受制較重，宜留意'+['自主與合作','表達與成果','資源與財務','責任與規範','學習與支持'][rel]+'方面的調整。');return source.startsWith('流月')?'<div class="monthly-adverse-detail">'+heading+'<br>➤ '+(moderate?'適度剋制':'過度剋制')+'：'+explanation+'</div>':'<div style="margin-top:8px">'+heading+'<br><strong>'+(moderate?'適度剋制':'過度剋制')+'：</strong>'+explanation+'</div>';}
 return '<div '+(source.startsWith('流月')?'class="monthly-adverse-detail"':'style="margin-top:8px"')+'>'+heading+'</div>';}).join('');
 return (source.endsWith(x)?source:source+x[1])+'與'+(target.endsWith(y)?target:target+y[1])+label+'：<strong>'+verdict+'。</strong>'+detail+(relief?'另有六合牽制，作用幅度下調。':'');
 }
 function starText(v,x,others,source='本柱',otherNames=[],showInteractions=true){const hs=x&&showInteractions?interactions(x,others||p):[], labels=[...new Set(hs.map(z=>z.label))];const fiveRaw=hs.filter(z=>z.label==='天干五合').map(z=>{const y=(others||p)[z.i], pair=['甲己','乙庚','丙辛','丁壬','戊癸'].find(t=>t.includes(x[0])&&t.includes(y[0])), target=['土','金','水','木','火'][['甲己','乙庚','丙辛','丁壬','戊癸'].indexOf(pair)];return source+x[0]+element(x[0])+'與'+(otherNames[z.i]||names[z.i]||'歲運')+y[0]+element(y[0])+'相合（'+pair+'合'+target+'） ➤ '+assessFive(x,y,source,otherNames[z.i]||names[z.i]||'歲運',others||p,otherNames,target);});const grouped=new Map();for(const line of fiveRaw){const [heading,...rest]=line.split(' ➤ '), conclusion=rest.join(' ➤ ');if(!grouped.has(conclusion))grouped.set(conclusion,[]);grouped.get(conclusion).push(heading);}const five=[...grouped].map(([conclusion,headings])=>[...new Set(headings)].join('<br>')+'<br> ➤ '+conclusion);const branchDetails=hs.filter(z=>['六合','破'].includes(z.label)).map(z=>branchMeaning(x,(others||p)[z.i],source,otherNames[z.i]||names[z.i]||'歲運',z.label,others||p));const es=x?[element(x[0]),element(hidden[branches.indexOf(x[1])][0])]:[];const favor=es.map((e,i)=>a.candidates.includes(e)?(i?'地支':'天干')+'：為命局所需要的喜神或用神':a.avoid.includes(e)?(i?'地支':'天干')+'：為命局所需要的忌神':'').filter(Boolean);return '<span>'+v.map(z=>'<br><strong>'+z.name+'（'+z.source+'）：</strong>'+z.desc).join('')+(favor.length?'<span style="display:block;margin-top:6px">'+favor.join('／')+'</span>':'')+(five.length?'<span style="display:block;margin-top:4px">'+five.join('<br>')+'</span>':'')+(branchDetails.length?'<span style="display:block;margin-top:4px">'+branchDetails.join('<br>')+'</span>':'')+(hs.filter(z=>['沖','刑','害','自刑'].includes(z.label)).map(z=>'<span style="display:block;margin-top:4px">'+assessAdverse(x,(others||p)[z.i],z.label,source,otherNames[z.i]||names[z.i]||'歲運',others||p)+'</span>').join(''))+'</span>';}

 const annual=stems[mod(year-4,10)]+branches[mod(year-4,12)];
 const pad=n=>String(n).padStart(2,'0');
 function boundaryText(i){const y=start.getYear()+i*10,m=start.getMonth(),d=Math.min(start.getDay(),new Date(Date.UTC(y,m,0)).getUTCDate());return y+'-'+pad(m)+'-'+pad(d);}
 const relevant=cycles.map((d,i)=>({d,i})).filter(({i})=>year>=start.getYear()+i*10&&year<=start.getYear()+(i+1)*10);
 const rules=[['沖',['子午','丑未','寅申','卯酉','辰戌','巳亥'],'兩支對立，象徵變動、調整與拉扯，不必然為凶。'],['六合',['子丑','寅亥','卯戌','辰酉','巳申','午未'],'象徵連結與牽制，是否合化仍須核實月令及透干。'],['害',['子未','丑午','寅巳','卯辰','申亥','酉戌'],'象徵隱性摩擦，宜確認期待與溝通。'],['破',['子酉','丑辰','寅亥','卯午','巳申','未戌'],'象徵既有安排可能需要修整。'],['刑',['子卯','寅巳','巳申','寅申','丑戌','戌未','丑未'],'象徵規則與關係的摩擦；三刑是否完整另須核實。']];
 const groups=[['三合',['申子辰','亥卯未','寅午戌','巳酉丑']],['三會',['寅卯辰','巳午未','申酉戌','亥子丑']]];
 const names=['年柱','月柱','日柱','時柱'];
 function interactions(x,others){let result=[];others.forEach((y,i)=>{rules.forEach(([label,pairs,desc])=>{if(pairs.some(z=>z.includes(x[1])&&z.includes(y[1])&&x[1]!==y[1]))result.push({i,label,desc,text:x[1]+'與'+y[1]+label});});if(x[1]===y[1]&&'辰午酉亥'.includes(x[1]))result.push({i,label:'自刑',desc:'同支重疊，傳統上視為反覆與自我調整的象徵。',text:x[1]+'自刑'});const pairs=['甲己','乙庚','丙辛','丁壬','戊癸'];if(pairs.some(z=>z.includes(x[0])&&z.includes(y[0])&&x[0]!==y[0]))result.push({i,label:'天干五合',desc:'天干有合象，不直接視為合化。',text:x[0]+'與'+y[0]+'合'});});return result;}
 function groupHits(x,others){const all=x[1]+others.map(y=>y[1]).join('');return groups.flatMap(([label,sets])=>sets.filter(z=>z.includes(x[1])&&[...z].every(b=>all.includes(b))).map(z=>z+label+'齊備；僅確認組合存在，合化及破局須另判。'));}
 const tags={比肩:'自主與合作分工：適合釐清自己的責任及合作權限，避免所有事情都由自己承擔。',劫財:'資源分配與界線：留意共同支出、合作條件及彼此責任，重要約定宜書面確認。',食神:'創作與技能累積：可安排學習、作品整理及長期計畫，重視穩定輸出。',傷官:'表達與規則協調：重視創意、專業表達與自主性，同時確認制度、合約及溝通方式，避免因急於表達而忽略他人立場。',偏財:'機會與資源管理：評估新合作的成本與風險，避免把機會等同確定收益。',正財:'預算與穩定安排：整理收支及長期承諾，重視可持續的節奏。',七殺:'責任與壓力管理：釐清優先順序及可控範圍，避免過度承擔。',正官:'制度與承諾：重視流程、責任及長期合作的明確性。',偏印:'學習與調整：留出探索及整理資訊的時間。',正印:'支持與知識累積：善用可靠資源，建立穩定的學習與支持系統。'};
 out+='<h3>原局神煞</h3>'+p.map((x,i)=>'<p><span style="display:inline-block;border:3px double #bca689;background:#eee7d9;padding:4px 12px">'+names[i]+'</span><br>'+starText(stars(x,i===2?'day':'natal'),x,p.filter((_,j)=>i!==j),names[i],names.filter((_,j)=>i!==j))+'</p>').join('');
 const hits=interactions(annual,p), g=god(annual[0]);
 out+='<h3>'+year+' 年流年｜'+annual+'</h3><p>以立春後干支為準。流年天干十神：'+g+'；地支藏干：'+hidden[branches.indexOf(annual[1])]+'。</p>';
 out+='<h4>當年大運與交運日期</h4>'+ (relevant.length?relevant.map(({d,i})=>'<p>'+d.getGanZhi()+'：'+boundaryText(i)+' 起，至 '+boundaryText(i+1)+' 交下一運（日期初估）</p>').join(''):'<p>未起運或超出列表。</p>');
 const annualContext=p.concat(relevant.map(v=>v.d.getGanZhi())), annualNames=names.concat(relevant.map(v=>'大運 '+v.d.getGanZhi()));
 out+='<h4>原局與流年合沖刑害</h4><p>'+starText([],annual,annualContext,'流年 '+annual,annualNames)+'</p>'+groupHits(annual,annualContext).map(x=>'<p>'+x+'</p>').join('')+(interactions(annual,annualContext).length?'':'<p>未見本表所列直接作用。</p>');
 function annualSynthesis(luck){
 const extra=luck?[luck]:[], base=analyze(p,extra), next=analyze(p,[...extra,annual]), ctx=p.concat(extra), labels=names.concat(luck?['大運 '+luck]:[]);
 const starMap=new Map();[[annual,'annual','流年'],...(luck?[[luck,'luck','大運']]:[])].forEach(([x,c,n])=>stars(x,c,p,annual[1]).forEach(z=>{if(!starMap.has(z.name))starMap.set(z.name,[]);const q=starMap.get(z.name);if(!q.includes(n))q.push(n);}));
 const has=n=>starMap.has(n), noble=[...starMap.keys()].filter(n=>n.includes('貴人')||n==='福星貴人'), risks=[...starMap.keys()].filter(n=>['官符','五鬼','大耗','歲破','劫煞','亡神','羊刃','旬空','血刃'].includes(n));
 const roles={比肩:'自主經營與合作',劫財:'合作及資源分配',食神:'創作與技能輸出',傷官:'創意、專業表達與自主發展',偏財:'新合作與商務機會',正財:'穩定收入與資源管理',七殺:'責任與競爭',正官:'制度與職務發展',偏印:'研究與策略調整',正印:'學習與支持資源'};
 const es=element(annual[0]), eb=element(hidden[branches.indexOf(annual[1])][0]), fav=e=>[base.use,base.joy].includes(e), bad=e=>base.avoid.includes(e);
 const delta=e=>next.percent[els.indexOf(e)]-base.percent[els.indexOf(e)];
 const acts=interactions(annual,ctx), adverse=acts.filter(z=>['沖','刑','害','破','自刑'].includes(z.label)), joins=acts.filter(z=>['六合','天干五合'].includes(z.label));
 const luckActs=luck?interactions(luck,p).filter(z=>['沖','刑','害','破','自刑'].includes(z.label)):[];
 const main=v=>element(hidden[branches.indexOf(v[1])][0]);
 const favorable=[base.use,base.joy].filter(Boolean), unfavorable=base.avoid;
 const change=favorable.reduce((n,e)=>n+delta(e),0)-unfavorable.reduce((n,e)=>n+delta(e),0);
 const favorableStem=fav(es), unfavorableBranch=bad(eb);
 const combined=change>=3?'五行氣勢變化偏向有利':change<=-3?'五行氣勢變化偏向牽制':'五行氣勢淨變化不明顯';
 const verdict=favorableStem&&unfavorableBranch?'發揮能力有助力，但落實成果須管理資源與負擔':favorableStem?'以發揮'+roles[g]+'為主要有利方向':bad(es)?'以調整'+roles[g]+'相關壓力為優先':'以'+roles[g]+'為主要年度議題';
 const parts=[verdict+'。<br>'+combined+'（喜用增減扣除忌神增減：'+change.toFixed(1)+'個百分點）。'];
 if(noble.length)parts.push(noble.join('、')+'提供尋求專業協助與合作的傳統象徵'+(unfavorableBranch?'，但貴人所在流年地支屬忌<br>➤協助可能伴隨條件、成本或責任':'，可主動建立支持管道')+'。');
 if(has('華蓋'))parts.push('華蓋與'+g+'共同指向'+(g==='傷官'||g==='食神'?'獨立創作、技術深化與作品呈現':'專注研究及自主安排')+'，<br>➤可將專注轉化為可交付成果。');
 if(joins.length){
 const details=next.details.find(t=>t.startsWith('合沖：'))||'',seen=new Set();
 joins.forEach(z=>{const y=ctx[z.i],st=z.label==='天干五合',pair=(st?['甲己','乙庚','丙辛','丁壬','戊癸']:['子丑','寅亥','卯戌','辰酉','巳申','午未']).find(t=>t.includes(annual[st?0:1])&&t.includes(y[st?0:1]));if(!pair||seen.has(z.label+pair))return;seen.add(z.label+pair);
 const line=details.split('；').find(t=>t.includes((st?'天干五合':'地支六合')+' '+pair+' →'))||'',rate=Number((line.match(/模型調整 (\d+)%/)||[])[1]||0),target=(line.match(/→ ([木火土金水])/)||[])[1],useful=[...new Set([st?element(annual[0]):main(annual),st?element(y[0]):main(y)])].filter(fav);
 const effect=line.includes('部分轉移')?'原氣部分轉為'+target+'，'+(fav(target)?'化神屬喜用，轉化方向有利':bad(target)?'化神屬忌，轉化方向形成牽制':'化神非主要喜忌'):rate?'合而不化，原氣折減'+rate+'%；'+(useful.length?'參與合局的喜用'+useful.join('、')+'受到牽制':'未直接折減主要喜用原氣'):line.includes('競合')?'同組天干出現競合，未達相鄰折減條件，本次合絆權重為0%，保留原氣':'本次合絆權重為0%，保留原氣';
 parts.push('流年'+z.text+'（'+labels[z.i]+'）<br>➤'+effect+'。'+(useful.length?'加入流年後'+useful.map(e=>e+'氣勢'+(delta(e)>=0?'增加':'減少')+Math.abs(delta(e)).toFixed(1)+'個百分點').join('、')+'；'+(useful.every(e=>delta(e)>=0)?'相關喜用整體氣勢仍獲補充。':useful.every(e=>delta(e)<0)?'相關喜用整體氣勢下降。':'相關喜用氣勢增減不同。'):''));
 });
 }
 if(adverse.length||luckActs.length)parts.push('歲運摩擦集中於'+[...new Set([...adverse.map(z=>labels[z.i]+' '+z.text),...luckActs.map(z=>names[z.i]+' '+z.text)])].join('、')+'；'+(adverse.some(z=>z.i===2)||luckActs.some(z=>z.i===2)?'宜優先協調親密關係及共同安排。':'宜優先釐清合作條件、責任與既有安排。'));
 if(risks.length)parts.push(risks.join('、')+'提示需核對文書、支出及行動安排，不以神煞直接預測事件。');
 if(luck&&luck[1]===annual[1])parts.push('大運與流年同支'+annual[1]+'，'+(unfavorableBranch?'忌神主題重疊，<br>➤資源與責任管理更值得重視':'同一地支主題重疊')+'。');
 return '<div><h4>'+(luck?'大運 '+luck+'｜':'')+'流年 '+annual+'</h4><p>神煞：'+([...starMap].map(([n,v])=>n+'（'+v.join('、')+'）').join('；')||'未見本表神煞')+'</p>'+parts.map(t=>'<p>'+t+'</p>').join('')+'<p style="color:#50351f;font-weight:700">流年綜合結論：'+verdict+'；'+combined+'。'+(unfavorableBranch?'優先控制成本、承諾及資源占用，再擴大成果。':'以可驗證的成果與清楚的合作條件為優先。')+'</p></div>';
 }
 out+='<h4>流年神煞與綜合觀察</h4>'+ (relevant.length?relevant.map(({d})=>annualSynthesis(d.getGanZhi())).join(''):annualSynthesis(''));
 const lucks=relevant.map(v=>v.d.getGanZhi()), periods=[{n:'流年 '+annual,x:annual},...lucks.map(x=>({n:'大運 '+x,x}))];
 const adverse=['沖','刑','害','破','自刑'], spouseGods=gender===0?['正官','七殺']:['正財','偏財'];
 const godsOf=x=>[god(x[0]),...hidden[branches.indexOf(x[1])].split('').map(god)];
 const monthPeriods=Array.from({length:12},(_,i)=>({n:stems[mod((stems.indexOf(annual[0])%5)*2+2+i,10)]+branches[mod(i+2,12)]+'月',x:stems[mod((stems.indexOf(annual[0])%5)*2+2+i,10)]+branches[mod(i+2,12)]}));
 const links=periods.flatMap(({n,x})=>interactions(x,p).map(z=>({...z,n,x})));
 const dayLinks=links.filter(z=>z.i===2&&z.label!=='天干五合'), workLinks=links.filter(z=>[0,1,2].includes(z.i)), workRisk=workLinks.filter(z=>adverse.includes(z.label)), workJoin=workLinks.filter(z=>['六合','天干五合'].includes(z.label));
 const industries={木:'教育、文化、設計、植物相關',火:'科技、傳播、餐飲、照明',土:'建築、不動產、農業、管理',金:'金融、珠寶、金屬、精密製造',水:'物流、貿易、資訊、旅遊'};
 const rolesMap={比肩:'獨立執行、同業合作',劫財:'團隊協作、資源協調',食神:'創作、產品研發',傷官:'設計、創新、行銷',偏財:'商務開發、專案經營',正財:'財務、營運管理',七殺:'專案領導、風險管理',正官:'制度管理、專業職務',偏印:'研究、策略、技術',正印:'教育、知識管理'};
 const natalGods=p.flatMap(godsOf), counts=Object.entries(natalGods.reduce((m,k)=>(m[k]=(m[k]||0)+1,m),{})).sort((a,b)=>b[1]-a[1]);const top=counts.slice(0,2).map(v=>v[0]);
 const linkText=ls=>ls.length?ls.map(z=>z.n+'與'+names[z.i]+'：'+z.text).join('；'):'未見直接作用';
 const body={木:'肝、膽、筋',火:'心、小腸、血脈',土:'脾、胃',金:'肺、大腸、皮膚',水:'腎、膀胱、骨'};
 const natalEls=new Set(p.flatMap(x=>[element(x[0]),...hidden[branches.indexOf(x[1])].split('').map(element)]));
 const qi=x=>{const v=[0,0,0,0,0];v[els.indexOf(element(x[0]))]+=1;const hs=hidden[branches.indexOf(x[1])].split(''), weights=hs.length===3?[.6,.3,.1]:hs.length===2?[.7,.3]:[1];hs.forEach((t,i)=>v[els.indexOf(element(t))]+=weights[i]);return v;};
 const yearQi=qi(annual), luckQi=lucks.map(qi), monthQi=monthPeriods.map(v=>qi(v.x));
 function disputeReport(focus,base,label,structured=false){
 const chart=[...base,focus], totals=[0,0,0,0,0], godWeights={};
 chart.forEach(x=>{qi(x).forEach((v,i)=>totals[i]+=v);const hs=hidden[branches.indexOf(x[1])].split(''), ws=hs.length===3?[.6,.3,.1]:hs.length===2?[.7,.3]:[1];[x[0],...hs].forEach((t,i)=>{const g=god(t);godWeights[g]=(godWeights[g]||0)+(i===0?1:ws[i-1]);});});
 const season=els.indexOf(element(hidden[branches.indexOf((label==='流月'?focus:p[1])[1])][0]));
 const w=totals.map((v,i)=>v*(i===season?1.5:i===mod(season+1,5)?1.2:i===mod(season+2,5)?.65:.85));
 const dm=Math.floor(day/2), output=mod(dm+1,5), wealth=mod(dm+2,5), officer=mod(dm+3,5), seal=mod(dm+4,5), sum=w.reduce((a,b)=>a+b,0);
 const active=godsOf(focus), hits=interactions(focus,base).filter(z=>['刑','沖','破','害','自刑'].includes(z.label)), flags=[];
 const role=i=>[a.use,a.joy].includes(els[i])?'喜用':a.avoid.includes(els[i])?'忌神':'非主要喜忌';
 const push=(title,desc)=>flags.push({title,desc});
 const G=k=>godWeights[k]||0, triggered=(...ks)=>active.some(g=>ks.includes(g)), substantial=k=>G(k)>=.6;
 const pattern=(name,desc)=>push(name,desc);
 if(substantial('正官')&&substantial('七殺')&&triggered('正官','七殺'))pattern('官殺混雜','正官與七殺並見；'+(w[dm]+w[seal]>=w[officer]?'日主與印星具一定承接力量。':'宜留意多重責任及權責壓力。'));
 if(substantial('偏印')&&substantial('食神')&&triggered('偏印','食神')&&w[seal]>w[output]&&w[wealth]<w[seal]*.6)pattern('梟印奪食','偏印制食力量較突出，財星制梟力量較弱，象徵成果產出及表達受到牽制。');
 if(substantial('比肩')+substantial('劫財')>0&&w[wealth]>0&&triggered('比肩','劫財','正財','偏財')&&w[dm]>w[wealth]+w[output]*.5)pattern('比劫奪財','比劫剋財力量較突出，食傷通關不足，宜留意合作分潤及資源競爭。');
 if(substantial('傷官')&&(substantial('正印')||substantial('偏印'))&&triggered('傷官','正印','偏印')&&w[seal]>=w[output]*.5&&w[output]>=w[seal]*.35)pattern('傷官配印','傷官與印星具一定力量，象徵專業學習與創意表達相互調節；印星為'+role(seal)+'。');
 if(substantial('食神')&&substantial('七殺')&&triggered('食神','七殺')&&G('食神')>=G('七殺')*.6&&w[dm]+w[seal]>=w[officer]*.7)pattern('食神制殺','食神具制殺力量，日主有一定承接能力，象徵以技能及成果處理責任壓力。');
 if(substantial('傷官')&&w[wealth]>=.8&&triggered('傷官','正財','偏財')&&w[output]>=w[seal]*.6)pattern('傷官生財','食傷與財星具一定流通條件，象徵創意、技術及成果轉化為資源；財星為'+role(wealth)+'。');
 if(substantial('七殺')&&(substantial('正印')||substantial('偏印'))&&triggered('七殺','正印','偏印')&&w[seal]>=w[officer]*.4&&w[wealth]<w[seal]+w[officer]*.5)pattern('殺印相生','七殺生印、印生日主具一定流通條件，象徵制度責任與專業支持相連。');
 if(substantial('傷官')&&G('正官')===0&&G('七殺')===0&&triggered('傷官')&&w[output]/sum>=.25)pattern('傷官傷盡（候選）','食傷力量突出，未見官殺，仍需核實月令及格局條件。');
 if(w[wealth]/sum>=.28&&w[dm]+w[seal]<w[wealth]&&triggered('正財','偏財','比肩','劫財','正印','偏印'))pattern('財多身弱','財星力量高於日主及印星承接力量，宜留意資源負荷與經營規模。');
 
 if(godWeights['傷官']>0&&godWeights['正官']>0&&active.some(g=>['傷官','正官'].includes(g))) {const buffer=w[seal]>=w[output]*.6||w[wealth]>=w[output]*.5;push('傷官見官',buffer?'傷官與正官同現，印星制傷或財星通關具一定力量，衝突象徵較緩。':'傷官與正官同現，制化力量較弱，宜留意職場規範、權責與言語摩擦。');}
 if(active.some(g=>['正官','七殺','食神','傷官'].includes(g))&&w[officer]/sum>=.30)push('官殺過旺','官殺五行'+els[officer]+'（'+role(officer)+'）加權占比較高；'+(w[dm]+w[seal]>=w[officer]?'日主及印星有一定承接力量。':'承接力量較弱，宜留意責任與工作負荷。'));
 if(active.some(g=>['正官','七殺','食神','傷官'].includes(g))&&w[officer]>0&&w[output]>w[officer]+w[wealth]*.5)push('官殺受剋','食傷力量高於官殺及部分通關財星；'+(role(officer)==='忌神'?'忌神受制象徵較突出。':'宜留意制度、職務與權責協調。'));
 if(active.some(g=>['正財','偏財','正印','偏印'].includes(g))&&w[wealth]>0&&w[seal]>0&&w[wealth]>w[seal]+w[officer]*.5)push('財破印','財星剋印力量較突出，官殺通關不足；印星為'+role(seal)+'，宜留意資源、文書及支持條件。');
 if(stars(focus,label==='流月'?'month':'annual',p,annual[1]).some(z=>z.name==='官符'))push('官符','宜留意契約、申報、行政程序及文件完整性。');
 if(structured)return flags; return flags.length?'<div style="margin-top:8px">'+(label==='流月'?'':'<strong>官非與職場規範象徵</strong>')+flags.map(v=>'<p><strong>'+v.title+'：</strong>'+v.desc+'</p>').join('')+'</div>':'';
 }
 

 function careerPeriod(luck){
 const extra=luck?[luck]:[], base=analyze(p,extra), next=analyze(p,[...extra,annual]), flags=disputeReport(annual,p.concat(extra),'流年',true);
 const periods=[{n:'流年 '+annual,x:annual},...(luck?[{n:'大運 '+luck,x:luck}]:[])];
 const links=periods.flatMap(({n,x})=>interactions(x,p).map(z=>({...z,n,x})));
 if(luck)links.push(...interactions(annual,[luck]).map(z=>({...z,i:4,n:'流年 '+annual,x:annual})));
 const dayLinks=links.filter(z=>z.i===2&&z.label!=='天干五合'), workLinks=links.filter(z=>[0,1,2,3,4].includes(z.i));
 const linkText=ls=>ls.length?ls.map(z=>z.n+'與'+(names[z.i]||'大運 '+luck)+'：'+z.text).join('；'):'未見直接作用';
 const dm=Math.floor(day/2), wealth=els[mod(dm+2,5)], seal=els[mod(dm+4,5)], officer=els[mod(dm+3,5)], output=els[mod(dm+1,5)];
 const fav=e=>[base.use,base.joy].includes(e), bad=e=>base.avoid.includes(e), delta=e=>next.percent[els.indexOf(e)]-base.percent[els.indexOf(e)];
 const score={成果:0,資金:0,制度:0,支持:0,協作:0}, notes=[], add=(k,n,t)=>{score[k]+=n;if(t)notes.push(t);};
 add('成果',fav(element(annual[0]))?2:bad(element(annual[0]))?-2:0,'流年'+g+'以<b>'+rolesMap[g]+'為主題。</b>');
 const roleAxis={比肩:'協作',劫財:'協作',食神:'成果',傷官:'成果',偏財:'資金',正財:'資金',七殺:'制度',正官:'制度',偏印:'支持',正印:'支持'};
 top.forEach(k=>add(roleAxis[k],1)); 
 [[output,'成果'],[wealth,'資金'],[officer,'制度'],[seal,'支持']].forEach(([e,k])=>{const d=delta(e);if(Math.abs(d)>=1)add(k,(fav(e)?1:bad(e)?-1:0)*Math.sign(d)*Math.min(3,Math.abs(d)/2));});
 const f=(n)=>flags.find(v=>v.title===n);
 flags.forEach(({title,desc})=>{
 switch(title){
 case '傷官生財':add('成果',2,'創意及技術具轉化為收入的條件。');add('資金',bad(wealth)?-3: fav(wealth)?2:0,bad(wealth)?'但財星為忌，營收機會不等於淨利，<b>須防成本與資金占用。</b>':'');break;
 case '傷官見官':add('制度',desc.includes('較緩')?-1:-3,desc.includes('較緩')?'創意與制度仍需協調，但有一定制化條件。':'自主表達與制度要求的摩擦較突出。');break;
 case '財破印':add('支持',fav(seal)?-3:-1,'財務或經營需求可能牽制學習、專業支援與文書安排。');break;
 case '傷官配印':add('成果',2,'專業知識可協助創意落實。');add('支持',fav(seal)?2:1);break;
 case '食神制殺':case '殺印相生':add('制度',2,'可透過專業成果或支持資源承接職務責任。');break;
 case '比劫奪財':case '財多身弱':add('資金',-3,'資源分配及經營承載能力須優先檢視。');break;
 case '梟印奪食':add('成果',-2,'成果輸出可能受到流程或資源牽制。');break;
 case '官殺混雜':case '官殺過旺':case '官殺受剋':case '官符':add('制度',-1,'須釐清權責、契約及行政程序。');break;
 case '傷官傷盡（候選）':add('成果',1);break;
 }});
 workLinks.forEach(z=>{const target=z.i===4?luck:p[z.i];if(!target)return;const e=element(hidden[branches.indexOf(target[1])][0]);if(['沖','刑','害','破','自刑'].includes(z.label)){add('協作',fav(e)?-2:-1);if(z.i===1)add('制度',-1);if(z.i===2)add('協作',-1);}else if(['六合','天干五合'].includes(z.label)){add('協作',0);}});
 if(workLinks.some(z=>['六合','天干五合'].includes(z.label))){
 const lines=(next.details.find(t=>t.startsWith('合沖：'))||'').split('；'),pairs=['甲己','乙庚','丙辛','丁壬','戊癸','子丑','寅亥','卯戌','辰酉','巳申','午未'], activePairs=[...new Set(workLinks.filter(z=>['六合','天干五合'].includes(z.label)).map(z=>{const t=z.i===4?luck:p[z.i],k=z.label==='天干五合'?0:1;return pairs.find(q=>q.includes(z.x[k])&&q.includes(t[k])&&z.x[k]!==t[k]);}).filter(Boolean))], relevantLines=lines.filter(t=>activePairs.some(q=>t.includes(' '+q+' →'))), rate=relevantLines.some(t=>/模型調整 [1-9]/.test(t)), transformed=relevantLines.some(t=>t.includes('部分轉移')&&[base.use,base.joy].some(e=>t.includes('→ '+e))), officerDelta=delta(officer),sealDelta=delta(seal), promotion=score.制度>0&&score.支持>=0&&officerDelta>=0&&(sealDelta>=0||transformed);
 notes.push('合象：'+(relevantLines.length?relevantLines.map(t=>t.replace(/^合沖：/,'')).join('；'):'未觸發核心合局權重')+'。官殺氣勢'+(officerDelta>=0?'增加':'減少')+Math.abs(officerDelta).toFixed(1)+'個百分點，印星氣勢'+(sealDelta>=0?'增加':'減少')+Math.abs(sealDelta).toFixed(1)+'個百分點。'+(promotion?'官印及制度指標具支持，<b>可視為有利職務發展與升遷的命理象徵。</b>':score.協作>0?'協作指標有利，但官印或制度支持不足，<b>可視為合作機會，並非明顯升遷助力。</b>':'官印及協作支持不足，<b>本期合象不構成明顯升遷助力。</b>'));
 }
 if(dayLinks.length)notes.push('日支受到歲運作用，宜協調個人安排與合作責任。');
 if(workLinks.some(z=>['沖','刑','害','破','自刑'].includes(z.label)))notes.push('歲運存在調整象徵，重要承諾宜保留彈性。');
 const sorted=Object.entries(score).sort((a,b)=>a[1]-b[1]), negative=sorted.filter(v=>v[1]<0), positive=sorted.filter(v=>v[1]>0).reverse();
 const actions={成果:'以小規模驗證作品或服務成果',資金:'先核算毛利、現金流及合作分潤',制度:'先確認契約、權責與申報流程',支持:'保留專業支援、學習及文件整理資源',協作:'明確分工及合作退出條件'};
 const conclusion=(positive.length?'較有利的方向是'+positive.map(v=>v[0]).join('、')+'；':'尚無明顯占優勢的發展指標；')+(negative.length?'主要牽制為'+negative.map(v=>v[0]).join('、')+'，優先'+negative.slice(0,2).map(v=>actions[v[0]]).join('，')+'，再評估擴張或職務變動。':'宜以'+actions[positive[0]?.[0]||'成果']+'為先，依上述官印與制度指標安排職務發展。');
 return '<div><h4>'+(luck?'大運 '+luck+'｜':'')+'流年 '+annual+'</h4><p><b>喜用神與產業方向：</b>'+[base.use,base.joy].filter(Boolean).map(e=>e+'：'+industries[e]).join('；')+'</p><p><b>十神與工作型態：</b><br>①原局較常出現'+top.join('、')+'，象徵'+top.map(k=>rolesMap[k]).join('；')+'。<br>②流年'+g+'：'+rolesMap[g]+'。<br>③'+(Array.isArray(next.structure)?next.structure.map((t,i)=>i===0?t:t).join('；').replace('；','<br>'):'')+'</p><p><b>日支與地支關係：</b>'+linkText(dayLinks)+'</p><p><b>大運流年：</b>'+linkText(workLinks)+'</p><p><b>官非與職場規範象徵：</b><br>'+(flags.length?flags.map((v,i)=>String.fromCodePoint(0x2460+i)+v.title+'：'+v.desc).join('<br>'):'未觸發本表型態。')+'<br>綜合指標：'+Object.entries(score).map(([k,v])=>k+' '+(v>0?'+':'')+v.toFixed(1)).join('；')+'（自訂命理權重）</p><p style="color:#50351f;font-weight:400"><b>琢玥綜合判讀：</b><br>'+[...new Set(notes)].join('<br>')+'<br>'+conclusion.replace(/^較有利的方向是(.*)$/,'較有利的方向是<b>$1</b>')+'</p></div>';
 }
 const career=lucks.length?lucks.map(careerPeriod).join(''):careerPeriod('');

 const healthCandidates=els.flatMap((e,i)=>{if(!natalEls.has(e))return [];const attacker=mod(i+3,5), resource=mod(i+4,5);if([yearQi,...luckQi].some(v=>v[i]+v[resource]>0))return [];return monthPeriods.map((m,j)=>({e,n:m.n,score:yearQi[attacker]+(luckQi.length?Math.max(...luckQi.map(v=>v[attacker])):0)+monthQi[j][attacker]-monthQi[j][i]-monthQi[j][resource]})).filter(v=>v.score>0);}).sort((a,b)=>b.score-a.score);
 const peak=healthCandidates[0], peakMonths=peak?healthCandidates.filter(v=>v.e===peak.e&&Math.abs(v.score-peak.score)<1e-8).map(v=>v.n):[];
 const monthlyHealth=x=>{const v=qi(x), details={木:'對應<strong>肝、膽</strong>，五官為<strong>目（眼睛）</strong>，五體為<strong>筋</strong>。主疏泄與條達。',火:'對應<strong>心、小腸</strong>，五官為<strong>舌</strong>，五體為<strong>脈</strong>。主推動血液運行與心神。',土:'對應<strong>脾、胃</strong>，五官為<strong>口</strong>，五體為<strong>肉（肌肉）</strong>。主運化水穀與吸收營養。',金:'對應<strong>肺、大腸</strong>，五官為<strong>鼻</strong>，五體為<strong>皮毛</strong>。主呼吸吐納與宣發肅降。',水:'對應<strong>腎、膀胱</strong>，五官為<strong>耳</strong>，五體為<strong>骨</strong>。主藏精與調節水液代謝。'};return els.filter((e,i)=>natalEls.has(e)&&v[mod(i+3,5)]>0).map(e=>'<li style="margin:5px 0"><strong>'+e+'</strong>：'+details[e]+'</li>').join('');};

// 調候文化指標：雙軸獨立計分，不作醫學評估。
function climateState(extra=[]){
 const stemClimate=[ [0,-.3],[0,-.5],[2,1.5],[1.5,1],[.5,1],[0,.2],[-.4,.7],[-.5,.8],[-1.8,-1.7],[-1.5,-2] ];
 const branchClimate=[[ -2,-2],[-1.6,-1.5],[.2,-.3],[.5,-.5],[.3,-1.5],[2,1.5],[2.5,2],[1.5,1.6],[-.2,.7],[-.5,1.2],[-.2,1.8],[-2,-1.8]];
 const all=p.concat(extra), season=branchClimate[branches.indexOf(p[1][1])];let t=season[0]*2.5,d=season[1]*2.5,w=2.5;
 all.forEach((x,i)=>{const sw=[1,1.3,1,1,1.2,.8,.5][i]||.5,bw=[1,2.6,1.6,1.2,1.2,.8,.5][i]||.5;const st=stemClimate[stems.indexOf(x[0])],br=branchClimate[branches.indexOf(x[1])];t+=st[0]*sw+br[0]*bw;d+=st[1]*sw+br[1]*bw;w+=sw+bw;});
 const thermal=t/w, moisture=d/w, band=x=>Math.abs(x)>=1.2?'過重':Math.abs(x)>=.45?'偏重':'平衡';
 const state=[Math.abs(thermal)>=.45?(thermal>0?'熱':'寒'):'',Math.abs(moisture)>=.45?(moisture>0?'燥':'濕'):''].join('')||'相對平衡';
 const score=x=>Math.round(Math.min(100,Math.max(0,x/2.5*100)));
 return {thermal,moisture,state,bandT:band(thermal),bandD:band(moisture),scores:[score(-thermal),score(thermal),score(moisture),score(-moisture)]};
}
function climateReport(luck){
 const extra=luck?[luck]:[],n=climateState(),b=climateState(extra),v=climateState([...extra,annual]);
 const change=(x,y)=>Math.abs(y)-Math.abs(x)>=.15?'失衡加重':Math.abs(x)-Math.abs(y)>=.15?'失衡緩和':'變化不明顯';
 const direction=[v.thermal>=.45?'降熱':v.thermal<=-.45?'暖局':'',v.moisture>=.45?'潤燥':v.moisture<=-.45?'疏濕':''].filter(Boolean).join('、')||'維持平衡';
 const cultural=[v.thermal<=-.45?'寒：陽氣與水液的傳統象徵':v.thermal>=.45?'熱：心火與津液的傳統象徵':'',v.moisture>=.45?'燥：肺與津液的傳統象徵':v.moisture<=-.45?'濕：脾胃與水液的傳統象徵':''].filter(Boolean).join('；');
 const links=interactions(annual,p.concat(extra)).filter(z=>['天干五合','六合','沖','刑','害','破','自刑'].includes(z.label));
 return '<h4>寒暖燥濕與調候健康分析</h4><p>原局：'+n.state+' → 大運：'+b.state+' → 流年：'+v.state+'</p><table class="bazi-table"><thead><tr><th>調候指標</th><th>原局</th><th>大運</th><th>流年</th></tr></thead><tbody>'+['寒','熱','燥','濕'].map((k,i)=>'<tr><th>'+k+'</th><td>'+n.scores[i]+'</td><td>'+b.scores[i]+'</td><td>'+v.scores[i]+'</td></tr>').join('')+'</tbody></table><p>寒暖：'+v.bandT+'，'+change(b.thermal,v.thermal)+'；燥濕：'+v.bandD+'，'+change(b.moisture,v.moisture)+'。</p><p>干支制化：'+(links.map(z=>z.text).join('；')||'未見本表直接作用')+'。合沖可能牽動調候，尚未直接折算至本調候指標。</p><p><strong>調候方向：'+direction+'。</strong>'+ (cultural?'<br>'+cultural+'。':'')+'</p><p>調候分數為自訂文化指標，非體溫、濕度或健康風險數值；不可據此診斷或預測疾病。</p>';
}


 function healthPressure(extra){
 const seq=[[],...extra.map((_,i)=>extra.slice(0,i+1))], vals=seq.map(x=>analyze(p,x)), climate=seq.map(climateState);
 const namesStage=['原局','大運','流年','流月'].slice(0,seq.length);
 if(extra.length&&extra[0]===annual)namesStage.splice(1,1,'流年','流月');
 const pressure=(a,i)=>a.percent[mod(i+3,5)]-a.percent[i]-.5*a.percent[mod(i+4,5)];
 const findings=els.flatMap((e,i)=>{
 const q=vals.map(a=>pressure(a,i)), strength=vals.map(a=>a.percent[i]);
 const weak=strength[0]<12||q[0]>5, overload=vals[0].avoid.includes(e)&&strength[0]>=30;
 const series=weak?q:overload?strength:null;if(!series)return [];
 const increases=series.slice(1).map((v,j)=>v-series[j]);
 const continuous=increases.length>=2&&increases.every(v=>v>=1)&&series.at(-1)-series[0]>=3;
 const recent=increases.length>=2&&increases.slice(-2).every(v=>v>=1)&&increases.slice(-2).reduce((a,b)=>a+b,0)>=3;
 return continuous||recent?[e+'：'+(weak?'原局偏弱或受制':'原局忌神偏旺')+'；'+(continuous?'各階段持續加壓':'最近兩階段連續加壓')+'（'+series.map(v=>v.toFixed(1)).join(' → ')+'）']:[];});
 const roots=p.map((x,i)=>({x,i,root:[...hidden[branches.indexOf(x[1])]].some(t=>element(t)===element(p[2][0])||a.candidates.includes(element(t)))}));
 const key=extra.flatMap((x,j)=>interactions(x,p).filter(z=>z.label==='沖'&&(z.i===1||z.i===2||roots[z.i]?.root)).map(z=>x+' 沖 '+names[z.i]+' '+p[z.i]+'（'+(z.i===1?'月令':z.i===2?'日支': '日主或喜用根氣')+'）'));
 const last=climate.at(-1), prev=climate.at(-2)||last, first=climate[0];
 const extremes=[['寒暖','thermal','熱','寒'],['燥濕','moisture','燥','濕']].flatMap(([label,k,pos,neg])=>{const x=last[k],y=prev[k],z=first[k];return Math.abs(x)>=1.2?[label+'：'+(x>0?pos:neg)+'氣過重；'+(Math.abs(x)-Math.abs(y)>=.15?'本期加劇':Math.abs(x)-Math.abs(y)<=-.15?'本期緩和但仍偏極端':'持續偏極端')]:Math.abs(x)>=.45&&Math.abs(x)-Math.abs(z)>=.15?[label+'：'+(x>0?pos:neg)+'氣偏重，較原局加劇，未達極端門檻']:[];});
 return {findings,key,extremes,state:last.state,score:[findings.length>0,key.length>0,extremes.length>0].filter(Boolean).length};
 }
 function monthlyHealthPressureHtml(extra){
 const v=healthPressure(extra);
 return '<p class="monthly-health"><b>流月健康：</b><br>· 連續加壓期：'+(v.findings.join('；')||'未觸發連續加壓門檻')+'<br>· 觸動關鍵節位：'+(v.key.join('；')||'未見月令、日支或重要根氣直接逢沖')+'<br>· 寒暖燥濕：'+v.state+'；'+(v.extremes.join('；')||'未觸發調候極端或加劇門檻')+'</p>';
 }
 function healthPressureHtml(extra,annualOnly=false){
 const v=healthPressure(extra);return '<div style="border-top:1px solid #c7b79c;padding-top:8px"><p><strong>連續加壓期：</strong>'+ (v.findings.join('；')||'未觸發連續加壓門檻')+'</p><p><strong>觸動關鍵節位：</strong>'+ (v.key.join('；')||'未見月令、日支或重要根氣直接逢沖')+'</p><p><strong>寒暖燥濕：</strong>'+v.state+'；'+(v.extremes.join('；')||'未觸發調候極端或加劇門檻')+'</p>'+(annualOnly?'':'<p><strong>綜合判讀：</strong>'+ (v.score>=2?'多項命理失衡象徵同時出現':v.score===1?'單項命理失衡象徵較突出':'未觸發本表三項門檻')+'。此為文化指標，非身體失調或疾病風險判定。</p>')+'</div>';
 }

 const healthConclusion=(luck,rows)=>{
 const extra=[...(luck?[luck]:[]),annual], v=healthPressure(extra), cl=climateState(extra), scores={};
 const add=(e,n)=>{scores[e]=(scores[e]||0)+n;};
 rows.forEach(z=>add(z.e,z.score));
 v.findings.forEach(t=>add(t[0],3));
 extra.forEach(x=>interactions(x,p).filter(z=>z.label==='沖'&&(z.i===1||z.i===2||[...hidden[branches.indexOf(p[z.i][1])]].some(t=>a.candidates.includes(element(t))||element(t)===element(p[2][0])))).forEach(z=>{const e=element(hidden[branches.indexOf(p[z.i][1])][0]);add(e,2);}));
 if(Math.abs(cl.thermal)>=1.2)add(cl.thermal>0?'火':'水',2);
 if(Math.abs(cl.moisture)>=1.2)add(cl.moisture>0?'金':'土',2);
 const ranked=Object.keys(scores).sort((x,y)=>scores[y]-scores[x]), top=ranked.filter(e=>scores[e]===scores[ranked[0]]);
 const parts={木:'眼睛、肝膽、筋',火:'心、血脈、舌',土:'脾胃、口唇、肌肉',金:'肺、鼻、皮膚、大腸',水:'腎、膀胱、耳、骨'};
 return '<p style="color:#50351f;font-weight:700">琢玥流年健康判讀：'+(top.length?top.map(e=>e+'的失衡象徵較突出，傳統五行對應'+parts[e]).join('；')+'。可作一般健康照護提醒，若有相關不適，宜依實際症狀就醫。':'未見本表明顯失衡訊號，仍應維持一般健康照護。')+'（非器官受損或疾病預測）</p>';
 };

 const healthReport=(luck)=>{
 const base=analyze(p,luck?[luck]:[]), next=analyze(p,[...(luck?[luck]:[]),annual]), original=analyze(p);
 const context=p.concat(luck?[luck]:[]), labels=names.concat(luck?['大運 '+luck]:[]);
 const hits=interactions(annual,context), groupsNow=groupHits(annual,context);
 const rows=els.map((e,i)=>{const attacker=mod(i+3,5), resource=mod(i+4,5);
 const pressure=v=>v.percent[attacker]-v.percent[i]-.5*v.percent[resource];
 const before=pressure(base), after=pressure(next), natal=pressure(original), change=after-before;
 const weak=base.percent[i]<12||before>5, natalWeak=original.percent[i]<12||natal>5;
 const worsened=weak&&change>=3, newWeak=!weak&&(next.percent[i]<12||after>5)&&change>=3;
 const avoidRise=(original.avoid.includes(e)||base.avoid.includes(e))&&next.percent[i]>=30&&next.percent[i]-base.percent[i]>=3;
 const relief=next.percent[resource]-base.percent[resource]>=3||next.percent[i]-base.percent[i]>=3;
 return {e,i,before,after,change,natalWeak,worsened,newWeak,avoidRise,relief,score:Math.max(worsened?change+5:0,newWeak?change:0,avoidRise?next.percent[i]-base.percent[i]+3:0)};}).filter(v=>v.score>0).sort((a,b)=>b.score-a.score);
 const links=hits.map(z=>labels[z.i]+' '+context[z.i]+'：'+z.text).concat(groupsNow);
 return '<div><h4>'+(luck?'大運 '+luck+'｜流年 '+annual:'流年 '+annual)+'</h4><p><strong>原局、大運與流年干支作用：</strong>'+ (links.join('；')||'未見本表直接合沖刑破害')+'</p><p><strong>五行氣勢變化（原局 → 加入大運 → 加入流年）：</strong>'+els.map((e,i)=>e+' '+original.percent[i].toFixed(1)+'% → '+base.percent[i].toFixed(1)+'% → '+next.percent[i].toFixed(1)+'%').join('；')+'</p>'+ (rows.length?rows.map(v=>'<p class="health-alert"><strong>'+v.e+'：'+[v.worsened?(v.natalWeak?'原局偏弱或受制，流年加重':'大運已有失衡，流年加重'):'',v.newWeak?'流年新增受制傾向':'',v.avoidRise?'原局或大運忌神氣勢進一步增強':''].filter(Boolean).join('、')+'</strong><br>相剋壓力指標：'+v.before.toFixed(1)+' → '+v.after.toFixed(1)+'；'+(v.relief?'同時見生扶增強，仍需綜合制化':'未見明顯新增生扶（依本表門檻）')+'。<br>傳統五行對應：'+body[v.e]+'。</p>').join(''):'<p>未觸發原有失衡加劇或忌神過旺的量化門檻。</p>')+'<p style="color:#50351f;font-weight:700">綜合判讀：'+(rows.length?'當年以'+rows.map(v=>v.e).join('、')+'的五行失衡象徵較突出；宜維持規律作息及一般健康照護。':'未見本表所定明顯加劇條件；不代表健康風險較低。')+'</p>'+climateReport(luck)+healthPressureHtml([...(luck?[luck]:[]),annual],true)+healthConclusion(luck,rows)+'</div>';
 };
 const health=(lucks.length?lucks.map(healthReport).join(''):healthReport(''));
 const spouseStems=x=>[x[0],...hidden[branches.indexOf(x[1])].split('')].filter(t=>spouseGods.includes(god(t)));
 function romancePeriod(luck){
 const extra=luck?[luck]:[],base=analyze(p,extra),next=analyze(p,[...extra,annual]),ctx=p.concat(extra),labels=names.concat(luck?['大運 '+luck]:[]),si=mod(Math.floor(day/2)+(gender===0?3:2),5),se=els[si],delta=next.percent[si]-base.percent[si],role=[next.use,next.joy].includes(se)?'喜用':next.avoid.includes(se)?'忌神':'非主要喜忌';
 const ap=spouseStems(annual),lp=luck?spouseStems(luck):[],natal=p.flatMap(spouseStems),hits=interactions(annual,ctx),lh=luck?interactions(luck,p):[],palace=hits.filter(z=>z.i===2&&z.label!=='天干五合'),prior=lh.filter(z=>z.i===2&&z.label!=='天干五合'),bads=[...palace,...prior].filter(z=>adverse.includes(z.label)),joins=[...palace,...prior].filter(z=>z.label==='六合'),starHits=hits.filter(z=>spouseStems(ctx[z.i]).length&&z.label==='天干五合'),peach=[...new Set([annual,...extra].flatMap(x=>stars(x,'annual',p,annual[1]).filter(z=>['桃花','紅鸞','天喜'].includes(z.name)).map(z=>z.name)))];
 const detail=(x,ls,ns)=>ls.map(z=>x+'與'+ns[z.i]+'：'+z.text).join('；')||'未見直接作用',show=ls=>ls.map(t=>t+'（'+god(t)+'）').join('、')||'未見';
 const pressure=bads.length>0||role==='忌神'&&delta>=1,opportunity=ap.length||lp.length||peach.length||joins.length;
 const palaceTypes=[...new Set(bads.map(z=>z.label))], palaceAdvice={沖:'生活節奏、居住或相處安排可能需要重新協調',刑:'雙方對責任、規矩或相處方式的期待可能不同',害:'容易出現未說清楚的期待或誤會',破:'原先約定或共同計畫可能需要修整',自刑:'反覆思考或自我要求可能增加相處負擔'};
 const palacePlain=bads.length?'夫妻宮出現'+palaceTypes.join('、')+'，依傳統命理象徵，'+palaceTypes.map(t=>palaceAdvice[t]).filter(Boolean).join('；')+'。'+(opportunity?'同時'+(peach.length?'見'+peach.join('、')+'，':'有配偶星或夫妻宮合象，')+'仍有認識對象或增進感情的象徵，但宜先了解彼此是否適合長期相處。':'本期未見本表新增配偶星、桃花或夫妻宮六合訊號，感情重點較偏向改善相處與生活安排，而非拓展新戀情。'):'夫妻宮未見本表直接刑沖害破。';
 const theme=pressure?(opportunity?'關係互動與責任調整同時突出':'以既有關係及生活安排調整為主'):(opportunity?'人際及親密互動條件較突出':'未見本表明顯新增關係引動');
 return '<div><h4>'+(luck?'大運 '+luck+'｜':'')+'流年 '+annual+'</h4><p><b>配偶星：</b>原局 '+show(natal)+'；大運 '+show(lp)+'；流年 '+show(ap)+'。</p><p><b>配偶星氣勢與喜忌：</b>'+se+' '+base.percent[si].toFixed(1)+'% → '+next.percent[si].toFixed(1)+'%；'+role+'。'+(new Set([...natal,...ap,...lp].map(god)).size>1?'正偏配偶星並見，象徵不同關係期待，不代表多段戀情。':'')+'</p><p><b>婚姻宮（日支）：</b>'+p[2][1]+'；大運：'+detail(luck,prior,names)+'；流年：'+detail(annual,palace,labels)+'。</p><p><b>桃花與關係引動：</b>'+(peach.join('、')||'未見本表桃花、紅鸞、天喜')+'。'+(starHits.length?'配偶星所在柱另見天干合：'+detail(annual,starHits,labels)+'。':'')+'</p><p style="color:#50351f;font-weight:700">琢玥流年感情判讀：'+theme+'。'+(role==='忌神'&&delta>=1?'配偶星氣勢增強但屬忌，關係責任與資源協調較值得重視。':role==='喜用'&&delta>=1?'配偶星氣勢增強且屬喜用，關係支持象徵較有利。':'')+palacePlain+(delta<=-1?'配偶星有效氣勢下降'+Math.abs(delta).toFixed(1)+'個百分點；'+(bads.length?'仍須結合上述夫妻宮作用理解，不代表必然感情不睦。':'夫妻宮未見直接刑沖害破，不單憑此判斷感情不睦。')+'':'')+'<br>單身：'+(pressure?'若有新互動，宜先觀察承諾、界線與相處方式。':opportunity?'可增加自然社交與認識對象的機會。':'維持正常社交即可。')+'<br>已有伴侶：'+(bads.length?'優先協調共同生活、時間與責任，避免將外部壓力帶入關係。':pressure?'釐清共同支出、責任及彼此期待。':joins.length?'著重共同安排與互相支持。':'維持穩定溝通與共同安排。')+'</p><small>傳統命理象徵，不代表實際戀情或婚姻結果。</small></div>';
 }
 const romance=lucks.length?lucks.map(romancePeriod).join(''):romancePeriod('');
 out+='<div class="life">'+[['流年事業',career],['流年健康',health],['流年感情',romance]].map(([t,b])=>'<div'+(t==='流年事業'?' class="career-uniform"':t==='流年健康'?' class="annual-health"':'')+'><h4>'+t+'</h4>'+b+'</div>').join('')+'</div>';

 const dynamic=(extra)=>analyze(p,extra);
 const state=a=>a.use+'／'+a.joy+'；忌 '+a.avoid.join('、')+'；'+(a.specialName||a.regular)+'；'+a.patternState+'；五行 '+a.elements.map((e,i)=>e+a.percent[i].toFixed(1)+'%').join('、');
 const atDate=(y,m,d)=>cycles.findIndex((v,i)=>y*10000+m*100+d>=boundary(i)&&y*10000+m*100+d<boundary(i+1));
 const annualSegments=relevant.map(({d,i})=>({x:d.getGanZhi(),i}));
 const dynYear=annualSegments.length?annualSegments.map(({x,i})=>'<p><b>'+x+'</b>（'+boundaryText(i)+' 至 '+boundaryText(i+1)+'）<br><b>大運：</b>'+state(dynamic([x]))+'<br><b>加入流年：</b>'+state(dynamic([x,annual]))+(x===annual?'；歲運並臨':'')+'</p>').join(''):'<p>'+state(dynamic([annual]))+'</p>';
 out+='<h3>歲運動態格局與喜用神</h3>'+dynYear;
 const wealthIndex=mod(Math.floor(day/2)+2,5), outputIndex=mod(wealthIndex-1,5), selfIndex=Math.floor(day/2);
 const money=(extra)=>{
 const v=dynamic(extra),q=v.percent,w=q[wealthIndex],support=q[selfIndex]+q[mod(selfIndex-1,5)],gen=q[outputIndex],vaultBranch={木:'未',火:'戌',土:'戌',金:'丑',水:'辰'}[els[wealthIndex]], vaultHits=p.concat(extra).filter(t=>t[1]===vaultBranch), vault=v.structure.filter(t=>t.startsWith(vaultBranch+'庫'));
 const earn=gen>=15&&w>=12, carry=support>=w, compete=q[selfIndex]>w+gen*.5, el=els[wealthIndex], favor=v.avoid.includes(el)?'忌神':v.candidates.includes(el)?'喜用':'非主要喜忌';
 const conclusion=[
 earn?'食傷具生財條件，<b>適合將專業、技術或成果轉化為收入。</b>':'食傷生財流通條件較弱，宜先建立穩定收入來源',
 carry?'印比具一定承財力量，可著重資源配置':'財星氣勢高於印比承接力量，<b>收入機會可能伴隨成本、資金占用及責任增加。</b>',
 compete?'比劫競財條件出現，合作分潤與資源競爭值得留意':'未觸發比劫競財門檻，惟仍<b>須透過預算及現金流管理才能留存資金。</b>',
 favor==='忌神'?'財星為忌，財氣旺不等於淨利增加，<b>宜優先控制經營負荷。</b>':favor==='喜用'?'財星為喜用，可在承載能力許可下善用資源':'財星非主要喜忌，仍須依生財與承財條件評估',
 vaultHits.length?'財庫支為'+vaultBranch+'，命局與歲運見'+vaultHits.join('、')+'；'+(vault.join('；')||'未見本表開閉判讀')+'，不直接視為可得財富':'財庫支為'+vaultBranch+'，原局及當期歲運未見此支，不代表無法累積財富'
 ];
 const final=earn&&!carry?'整體偏向有生財條件、承財較吃力；'+(compete?'守財亦有競爭牽制':'守財未見明顯比劫競財訊號')+'。宜以實際利潤、回款及資金留存為優先，再評估擴張。':earn&&carry?'整體生財與承財條件較完整；'+(compete?'仍須優先處理分潤及資源競爭。':'可著重穩定收入及資金留存。')+(favor==='忌神'?'財為忌，仍不宜過度擴張。':''):!carry?'整體生財流通及承財條件均有牽制，宜先穩定收入、降低固定負擔。':'承財具一定條件，但生財流通較弱，宜先改善收入來源及成果轉化。';
 return '<p>財星氣勢：'+w.toFixed(1)+'%；食傷：'+gen.toFixed(1)+'%；印比：'+support.toFixed(1)+'%。</p><p>①生財：'+(earn?'食傷生財條件較明顯':'生財流通條件較弱')+'<br>②承財：'+(carry?'印比承接較充足':'財星負荷較重')+'<br>③守財：'+(compete?'比劫競財候選':'<b>未</b>觸發比劫競財門檻')+'。<br>④財星喜忌：'+favor+'；'+('財庫支：'+vaultBranch+(els[wealthIndex]==='土'?'（火土同庫取戌）':'')+'；'+(vaultHits.length?'已見 '+vaultHits.join('、'):'未見財庫支'))+'。</p><p class="wealth-summary">綜合：<br>'+conclusion.map(t=>t.endsWith('</b>')?t:t+'。').join('<br>')+'<br><b style="color:#50351f;font-weight:700">'+final+'</b></p><p style="font-size:12px;color:#857664;font-weight:400">此為傳統命理象徵，不代表實際收益。</p>';
 };
 out+='<h3>流年財運</h3>'+(annualSegments.length?annualSegments.map(({x})=>'<h4>大運 '+x+'</h4>'+money([x,annual])).join(''):money([annual]));
 const starContext=(x,extra)=>{const z=stars(x,'month',p,annual[1]), v=dynamic(extra), hits=interactions(x,p.concat(extra.slice(0,-1))), adverse=hits.some(t=>['沖','刑','害','破','自刑'].includes(t.label)), good=z.filter(t=>/貴人|祿神|天喜|金輿/.test(t.name)), risk=z.filter(t=>/劫煞|亡神|羊刃|血刃|官符|五鬼|大耗|歲破/.test(t.name));return (good.length||risk.length)?'<p>神煞交互：'+(good.length?good.map(t=>t.name).join('、')+(adverse?'受合沖刑害牽動，助力待核':'具輔助象徵'):'')+(risk.length?'；'+risk.map(t=>t.name).join('、')+(good.length?'，同見貴人救應候選，非直接解煞':'，宜留意相應事項'):'')+'；當期喜用 '+v.use+'、'+v.joy+'。</p>':'';};

 const palettes=[['甲木（陽木）','森林綠、墨綠','#315c39'],['乙木（陰木）','嫩綠、鼠尾草綠','#a8bd91'],['丙火（陽火）','朱紅、橘紅','#d34d35'],['丁火（陰火）','玫瑰粉、柔粉紅','#d995a5'],['戊土（陽土）','赭棕、焦糖棕','#a16b40'],['己土（陰土）','米黃、奶茶色','#d8c3a0'],['庚金（陽金）','銀灰、鋼灰','#a5a9b0'],['辛金（陰金）','珍珠白、香檳金','#eee0b9'],['壬水（陽水）','深海藍、藏青','#24466c'],['癸水（陰水）','寶寶藍、霧藍','#a9cde4']];
 const lucky=(extra)=>{const v=dynamic(extra), weights=Array(10).fill(0);p.concat(extra).forEach((x,i)=>{const w=[1,2.6,1.6,1.2,1.2,.8,.5][i]||.5;weights[stems.indexOf(x[0])]+=i===2?0:i===1?1.3:1;const hs=hidden[branches.indexOf(x[1])].split(''),ws=hs.length===3?[.6,.3,.1]:hs.length===2?[.7,.3]:[1];hs.forEach((t,j)=>weights[stems.indexOf(t)]+=w*ws[j]);});return '<div style="margin:8px 0"><strong>幸運色（當期喜用）：</strong>'+[v.use,v.joy].map((e,j)=>{const k=els.indexOf(e)*2, choices=Math.abs(weights[k]-weights[k+1])<1e-8?[k,k+1]:[weights[k]<weights[k+1]?k:k+1];return '<div>'+ (j?'輔助喜神':'主要用神')+'：'+choices.map(n=>'<span style="display:inline-block;width:12px;height:12px;border:1px solid #bca689;background:'+palettes[n][2]+'"></span> '+palettes[n][0]+'｜'+palettes[n][1]).join('；')+'</div>';}).join('')+'</div>';};
 const branchEl=['水','土','木','木','土','火','火','土','金','金','土','水'];

 // V5.25: concise comparison of selected solar-term year and its predecessor.
 const themes={比肩:['掌舵自己的船','自主決策','合作分工'],劫財:['重新分配桌上的籌碼','資源分配','守住界線'],食神:['文火慢燉一鍋好湯','穩定輸出','技能累積'],傷官:['打開窗戶讓想法透氣','展現自我','創新表達'],偏財:['走進機會交錯的市集','探索合作','審慎取捨'],正財:['一磚一瓦築起房屋','穩定收入','長期累積'],七殺:['在逆風中調整船帆','責任管理','掌握節奏'],正官:['為旅程畫出清楚路線','建立秩序','明確承諾'],偏印:['退回書房重新整理地圖','沉澱思考','調整方向'],正印:['在樹蔭下補充養分','學習充電','善用支持']};
 const colorNames={木:'森林綠、嫩綠',火:'朱紅、玫瑰粉',土:'米黃、焦糖棕',金:'珍珠白、銀灰',水:'藏青、霧藍'};
 const yearPillar=y=>stems[mod(y-4,10)]+branches[mod(y-4,12)];
 function guidePeriods(y){
 const x=yearPillar(y), li=Solar.fromYmd(y,2,15).getLunar().getJieQiTable()['立春'], end=Solar.fromYmd(y+1,2,15).getLunar().getJieQiTable()['立春'];
 const lo=li.getYear()*10000+li.getMonth()*100+li.getDay(),hi=end.getYear()*10000+end.getMonth()*100+end.getDay();
 const cuts=[lo,...cycles.map((_,i)=>boundary(i)).filter(n=>n>lo&&n<hi),hi].sort((a,b)=>a-b);
 return cuts.slice(0,-1).map((n,i)=>{const k=cycles.findIndex((_,j)=>n>=boundary(j)&&n<boundary(j+1)),luck=k>=0?cycles[k].getGanZhi():'',extra=luck?[luck]:[],v=analyze(p,[...extra,x]),base=analyze(p,extra),hits=interactions(x,p.concat(extra)),flags=disputeReport(x,p.concat(extra),'流年',true);return {x,luck,v,base,hits,flags,n,end:cuts[i+1]};});
 }
 function newYearGuide(){
 const prev=guidePeriods(year-1),next=guidePeriods(year),old=prev[0],now=next[0],og=god(old.x[0]),ng=god(now.x[0]),dm=Math.floor(day/2),wi=mod(dm+2,5),oi=mod(dm+1,5),si=mod(dm+4,5);
 const dateLabel=n=>String(n).slice(0,4)+'/'+String(n).slice(4,6)+'/'+String(n).slice(6);
 const role=(v,e)=>v.avoid.includes(e)?'忌神':v.use===e||v.joy===e?'喜用':'非主要喜忌';
 const comparison='如果說'+(year-1)+'年像是'+themes[og][0]+'，重點在'+themes[og][1]+'與'+themes[og][2]+'，那麼'+year+'年則像是'+themes[ng][0]+'，可將注意力轉向'+themes[ng][1]+'與'+themes[ng][2]+'。';
 const sections=next.map(t=>{const v=t.v, flags=t.flags.map(f=>f.title), bad=t.hits.filter(h=>['沖','刑','害','破','自刑'].includes(h.label)), support=v.percent[dm]+v.percent[si],w=v.percent[wi],o=v.percent[oi],pressure=healthPressure([...(t.luck?[t.luck]:[]),t.x]),keywords=[themes[ng][1],themes[ng][2],bad.length?'調整安排':support<w?'控制負荷':'穩健理財'];
 const career=flags.includes('傷官見官')?'「傷官見官」的修煉：專業表達與制度要求需要協調，重要決策先確認權責，溝通時尊重不同立場。':tags[ng];
 const finance=(o>=15&&w>=12?'可以試著把擅長的事整理成可報價的服務。':'宜先穩定收入來源。')+(support<w?'接單前先算成本，確認要先墊多少錢。':'記下收款和付款日期，看看周轉是否足夠。')+(flags.includes('比劫奪財')?'合作分潤宜書面確認。':'')+'避免高風險槓桿。';
 const family=bad.some(h=>h.i===2)?'日支受刑沖害破牽動，宜多協調伴侶及家庭的生活安排。':bad.some(h=>h.i===0||h.i===1)?'年月柱見刑沖害破象徵，可多關心長輩需求與家庭分工。':'維持家人間的溝通與陪伴，依實際需求安排照護。';
 const health=(pressure.findings.length||pressure.extremes.length||pressure.key.length?'本期有五行失衡或調候偏重的文化象徵，宜留意休息與生活節奏。':'未觸發本表明顯連續加壓門檻，仍宜維持一般健康照護。')+'如有不適，依實際症狀就醫，不以八字推斷疾病。';
 return '<div style="border-top:1px solid #c7b79c;padding-top:10px"><p><b>'+dateLabel(t.n)+' 至 '+dateLabel(t.end)+'（不含末日）｜'+(t.luck?'大運 '+t.luck:'未列大運')+'</b></p><p><b>關鍵詞：</b>'+keywords.join('、')+'。</p><p><b>開運色：</b>'+[...new Set([v.use,v.joy])].map(e=>e+'：'+colorNames[e]).join('；')+'（當期喜用初判）。</p><p><b>新一年的建議</b></p><ol><li>'+career+'</li><li>健康與生活：'+health+'</li><li>理財策略：'+finance+'</li><li>家庭與情感：'+family+'</li></ol><small>流年作用：'+t.x+'（'+ng+'）；天干'+role(v,element(t.x[0]))+'；'+(bad.length?bad.map(h=>h.text).join('、'):'未見直接刑沖害破')+'。</small></div>';}).join('');
 return '<section class="notice" style="padding:16px;line-height:1.85"><small>A NEW CHAPTER</small><h3>歲運交替・新年指引</h3><p><b>'+ (year-1)+' '+old.x+' → '+year+' '+now.x+'</b></p><p>'+comparison+'</p><p>前一年喜用初判：'+prev.map(t=>(t.luck?t.luck+'運：':'')+t.v.use+'、'+t.v.joy).join('；')+'。新一年依下列歲運分段重新判斷。</p>'+sections+'<small>以立春為年度界線，交運日期沿用原系統初估；傳統命理象徵，非事件、疾病或收益預測。</small></section>';
 }

 const guideAnchor='<h4>當年大運與交運日期</h4>';try{out=out.replace(guideAnchor,newYearGuide()+guideAnchor);}catch(e){out=out.replace(guideAnchor,'<p class="notice">新年指引暫無法產生，請參閱下方詳細分析。</p>'+guideAnchor);}
 out+='<h3>十二節氣流月</h3><p>以立春起寅月排列，非國曆每月一日換月。色系依當期重新計算的用神、喜神及其陰陽藏干加權缺口搭配。</p>';
 const jieNames=['立春','驚蟄','清明','立夏','芒種','小暑','立秋','白露','寒露','立冬','大雪','小寒'];
 function jieDate(i){const y=year+(i===11?1:0),m=(i+1)%12+1;const table=Solar.fromYmd(y,m,15).getLunar().getJieQiTable();if(year===2027&&i===1)return '3月6日';if(year===2027&&i===4)return '6月6日';const q=Object.values(table).find(q=>q.getYear()===y&&q.getMonth()===m&&q===table[jieNames[i]]);if(q)return m+'月'+q.getDay()+'日';for(let d=1;d<=10;d++){const l=Solar.fromYmd(y,m,d).getLunar();if(l.getJieQi()===jieNames[i])return m+'月'+d+'日';}return '日期待核';}

 const numbered=items=>items.map((t,i)=>'<div class="month-item">'+(i<20?String.fromCodePoint(0x2460+i):(i+1)+'.')+t+'</div>').join('');
 function monthlyGroupResults(x,ctx,v){
 const all=x[1]+ctx.map(y=>y[1]).join(''),lines=(v.details.find(t=>t.startsWith('合沖：'))||'').split('；');
 return groups.flatMap(([label,sets])=>sets.filter(z=>z.includes(x[1])&&[...z].every(b=>all.includes(b))).map(z=>{
 const line=lines.find(t=>t.includes('地支'+label+' '+z+' →'));
 const result=line?line.slice(line.indexOf(' → ')+3):'核心引擎未計入此組合的合化權重';
 const broken=[...z].flatMap(b=>['子午','丑未','寅申','卯酉','辰戌','巳亥'].filter(q=>q.includes(b)&&all.includes(q.replace(b,''))));
 return '<b>'+z+'</b>'+label+'齊備：'+result+'；'+(broken.length?'見'+[...new Set(broken)].join('、')+'沖，存在破局牽制。':'未見組合成員直接逢沖。')+(line&&line.includes('部分轉移')?'判斷：具部分合化作用。':'判斷：未成立完整合化，保留原氣。');
 }));
 }
  function monthReport(x,extra){
 const v=dynamic(extra), prior=extra.slice(0,-1), ctx=p.concat(prior), labels=names.concat(prior.length===2?['大運 '+prior[0],'流年']:['流年']), z=stars(x,'month',p,annual[1]), hits=interactions(x,ctx), flags=disputeReport(x,ctx,'流月',true);
 const good=[...new Set(z.filter(t=>/貴人|祿神|天喜|金輿/.test(t.name)).map(t=>t.name))], risk=[...new Set(z.filter(t=>/劫煞|亡神|羊刃|血刃|官符|五鬼|大耗|歲破/.test(t.name)).map(t=>t.name))];
 const adverse=hits.filter(t=>['沖','刑','害','破','自刑'].includes(t.label)), joins=hits.filter(t=>['六合','天干五合'].includes(t.label));
 const favor=[element(x[0]),element(hidden[branches.indexOf(x[1])][0])].map((e,i)=>{const role=v.avoid.includes(e)?'忌神':[v.use,v.joy].includes(e)?'喜神或用神':'';return role?'<p><b>'+(i?'地支':'天干')+'：</b>為命局所需要的'+role+'</p>':'';}).join('');
 const five=new Map();hits.filter(t=>t.label==='天干五合').forEach(t=>{const y=ctx[t.i],pairs=['甲己','乙庚','丙辛','丁壬','戊癸'],pair=pairs.find(k=>k.includes(x[0])&&k.includes(y[0])),el=['土','金','水','木','火'][pairs.indexOf(pair)], verdict=assessFive(x,y,'流月 '+x,labels[t.i],ctx,labels,el);if(!five.has(verdict))five.set(verdict,[]);five.get(verdict).push('流月 '+x+x[0]+element(x[0])+'與'+labels[t.i]+y[0]+element(y[0])+'相合（'+pair+'合'+el+'）');});
 const branch=hits.filter(t=>t.label!=='天干五合').map(t=>['六合','破'].includes(t.label)?branchMeaning(x,ctx[t.i],'流月 '+x,labels[t.i],t.label,ctx):assessAdverse(x,ctx[t.i],t.label,'流月 '+x,labels[t.i],ctx));
 const branchItems=branch.flatMap(t=>t.split('<div class="monthly-adverse-detail">').map((part,i)=>i?part.replace('</div>',''):part)).filter(Boolean);const interactionItems=[...five].flatMap(([verdict,items])=>items.map((t,i)=>t+(i===items.length-1?'<br>➤ '+verdict:''))).concat(branchItems,monthlyGroupResults(x,ctx,v));
 const hp=healthPressure(extra), before=dynamic(prior), dm=Math.floor(day/2), wi=mod(dm+2,5), oi=mod(dm+1,5), si=mod(dm+4,5), w=v.percent[wi], o=v.percent[oi], support=v.percent[dm]+v.percent[si], wealth=els[wi], has=n=>flags.some(t=>t.title===n);
 const roles={比肩:'自主工作與合作',劫財:'資源分配與競爭',食神:'技能與創作成果',傷官:'專業表達與創新',偏財:'商務與新合作',正財:'穩定收入與營運',七殺:'責任與工作壓力',正官:'制度與職務',偏印:'研究與調整',正印:'學習與專業支持'};
 const situation='本月以'+roles[god(x[0])]+'為主要議題。'+(good.length?'可主動尋求專業協助及合作資源；':'')+(joins.length?'合象涉及合作或既有安排的牽連，須先確認條件。':'')+(adverse.length?'較需調整的是'+[...new Set(adverse.map(t=>labels[t.i]+'（'+t.text+'）'))].join('、')+'所象徵的安排與關係。':'未見本表直接刑沖害破。')+(has('傷官見官')||has('官殺受剋')?'專業表達與制度要求須協調，重要契約及權責宜先確認。':'')+(has('傷官配印')||has('食神制殺')?'可藉專業知識及成果處理工作要求。':'')+(risk.length?'另宜留意'+(risk.includes('官符')?'文書及行政程序、':'')+'日常安排與溝通，不以神煞預測事故。':'');
 const healthEls=els.filter((e,i)=>{const pressure=a=>a.percent[mod(i+3,5)]-a.percent[i]-.5*a.percent[mod(i+4,5)];return (before.percent[i]<12||pressure(before)>5)&&pressure(v)-pressure(before)>=3;});
 const parts={木:'眼睛、肝膽、筋',火:'心、血脈、舌',土:'脾胃、口唇、肌肉',金:'肺、鼻、皮膚、大腸',水:'腎、膀胱、耳、骨'};
 const healthText=(healthEls.length?'本月五行文化指標以'+healthEls.map(e=>e+'（'+parts[e]+'）').join('、')+'的受制加重象徵較突出。':'未觸發本月原有五行受制加重門檻。')+(hp.findings.length?'另見連續加壓象徵。':'')+(hp.key.length?'關鍵根氣或月令有逢沖象徵。':'')+(hp.extremes.length?'調候呈'+hp.state+'，有偏重或加劇象徵。':'')+'維持一般健康照護，若有不適依實際症狀就醫；命理不能判定健康狀況或預測疾病。';
 const finance=(o>=15&&w>=12||has('傷官生財')?'具備將技能與成果轉化為收入的命理條件。':'生財流通條件較弱，宜先穩定收入來源。')+(support<w?'財星負荷高於印比承接力量，宜控制成本及資金占用。':'印比具一定承接力量。')+(v.avoid.includes(wealth)?'財星為忌，營收不等於淨利。':[v.use,v.joy].includes(wealth)?'財星為喜用，可在承載能力內配置資源。':'')+(has('比劫奪財')||v.percent[dm]>w+o*.5?'合作分潤及資源競爭須優先處理。':'未觸發本表比劫競財條件，仍需管理現金流。')+(has('財破印')?'另須保留專業支援及文書資源。':'');
 const step={比肩:'先分清楚哪些事自己決定，哪些要一起討論。',劫財:'和朋友合購前，先確認每人分攤多少。',食神:'把練習中的作品完成一小段，請熟人給意見。',傷官:'提不同意見時，帶一個可行的替代方案。',偏財:'遇到新合作，先試做一小件，再決定是否長期投入。',正財:'把固定收入和每月支出列在一起，看看還剩多少。',七殺:'同時收到幾件急事，先確認哪一件最優先。',正官:'交件前，對照一次期限和驗收條件。',偏印:'遇到卡關的事，換一種方法試一次。',正印:'列出一個具體問題，請有經驗的人示範。'};
 return '<p><b>這個月可以留意'+roles[god(x[0])]+'</b><br>'+step[god(x[0])]+(adverse.length?'重要安排多留一點彈性。':'')+'</p><details><summary>展開本月命盤依據與詳細解讀</summary><p><u>流月神煞及干支作用：</u></p><p><b>流月神煞</b></p>'+numbered(z.map(t=>t.name+'（'+t.source+'）：'+t.desc))+favor+numbered(interactionItems)+'<p><b>流月十神</b></p>'+(flags.length?numbered(flags.map(t=>t.title+'：'+t.desc)):'<p>未觸發本表型態。</p>')+'<p><b>當月動態：</b>'+v.use+'／'+v.joy+'；忌 '+v.avoid.join('、')+'。<br>· '+(v.specialName||v.regular)+'：'+v.patternState+'<br>· 五行：'+els.map((e,i)=>e+v.percent[i].toFixed(1)+'%').join('、')+'</p><p><b>神煞交互：</b></p>'+numbered([good.length?good.join('、')+(adverse.length?'受合沖刑害牽動，助力待核。':'具輔助象徵。'):'',risk.length?risk.join('、')+(good.length?'，同見貴人救應候選，非直接解煞。':'，宜留意相應事項。'):''].filter(Boolean))+'<p><b>當期喜用 '+v.use+'、'+v.joy+'</b></p>'+monthlyHealthPressureHtml(extra)+'<div class="month-conclusion"><b>琢玥流月結論：</b>'+numbered(['狀況：'+situation,'健康狀況：'+healthText,'財源狀況：'+finance])+'</div></details>'+lucky(extra)+'<p style="font-size:12px;color:#857664">以上為傳統命理象徵，非實際事件、疾病或收益預測。</p>';
 }
 for(let i=0;i<12;i++){const b=mod(i+2,12),st=mod((stems.indexOf(annual[0])%5)*2+2+i,10),x=stems[st]+branches[b],m=(i+1)%12+1,y=year+(i===11?1:0),k=atDate(y,m,15),l=k>=0?[cycles[k].getGanZhi()]:[],extra=[...l,annual,x];out+='<div class="month-report"><div class="month-heading">'+jieNames[i]+'起｜'+x+'月｜'+jieDate(i)+'</div>'+monthReport(x,extra)+'</div>';}
 return out;
}

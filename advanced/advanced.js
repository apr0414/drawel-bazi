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
 let out='<h3>進階四柱資料</h3><table class="bazi-table" style="overflow-wrap:anywhere"><thead><tr>'+['','年柱','月柱','日柱','時柱'].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,i)=>i===0?'<th>'+x+'</th>':'<td style="font-size:14px">'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const yun=ec.getYun(gender,2), start=yun.getStartSolar(), cycles=yun.getDaYun(12).filter(d=>d.getGanZhi());
 const date=new Date(), today=date.getFullYear()*10000+(date.getMonth()+1)*100+date.getDate();
 const first=start.getYear()*10000+start.getMonth()*100+start.getDay();
 const boundary=i=> (start.getYear()+i*10)*10000+start.getMonth()*100+start.getDay();
 const active=cycles.findIndex((d,i)=>today>=boundary(i)&&today<boundary(i+1));
 out+='<h3>你的十年大運</h3><p>'+ (yun.isForward()?'順行':'逆行')+'｜起運：'+yun.getStartYear()+'年 '+yun.getStartMonth()+'個月 '+yun.getStartDay()+'日 '+yun.getStartHour()+'小時（出生後）<br>交運起始：'+start.toYmd()+'</p><p>目前大運：'+(active>=0?cycles[active].getGanZhi():today<first?'尚未起運':'超出列表')+'</p><div style="display:flex;overflow:auto;gap:8px">'+cycles.map((d,i)=>'<div style="min-width:100px;border:1px solid #bca689;padding:10px;text-align:center;background:'+(i===active?'#e9dbc3':'#fffaf1')+'"><small>'+d.getStartYear()+'–'+d.getEndYear()+'</small><h3>'+d.getGanZhi()+'</h3><small>'+god(d.getGanZhi()[0])+'</small></div>').join('')+'</div>';
 function stars(x){
 const found=[], b=x[1], st=x[0], ds=p[2][0];
 const add=(name,desc,source)=>{if(!found.some(v=>v.name===name&&v.source===source))found.push({name,desc,source});};
 const noble={甲:'丑未',戊:'丑未',庚:'丑未',乙:'子申',己:'子申',丙:'亥酉',丁:'亥酉',壬:'卯巳',癸:'卯巳',辛:'寅午'};
 const wen='巳午申酉申酉亥子寅卯', lu='寅卯巳午巳午申酉亥子', blade={甲:'卯',丙:'午',戊:'午',庚:'酉',壬:'子'};
 if(noble[ds].includes(b))add('天乙貴人','傳統象徵協助與支持，可主動尋求可靠資源。','日干');
 if(wen[day]===b)add('文昌','象徵學習、文字與技能整理。','日干');
 if(lu[day]===b)add('祿神','象徵既有能力與資源的運用。','日干');
 if(blade[ds]===b)add('羊刃','象徵自主與力度，宜留意決策節奏及界線。','日干');
 const sets=[['申子辰','寅','酉','辰','子'],['寅午戌','申','卯','戌','午'],['巳酉丑','亥','午','丑','酉'],['亥卯未','巳','子','未','卯']];
 [0,2].forEach(i=>{const z=sets.find(v=>v[0].includes(p[i][1])),source=i===0?'年支':'日支';if(b===z[1])add('驛馬','象徵移動、變化與新環境。',source);if(b===z[2])add('桃花','象徵社交與審美表達，不等同戀情。',source);if(b===z[3])add('華蓋','象徵獨立思考、藝術與專注。',source);if(b===z[4])add('將星','象徵組織、責任及領導主題。',source);});
 const hong='卯寅丑子亥戌酉申未午巳辰', hi=branches.indexOf(p[0][1]);if(b===hong[hi])add('紅鸞','象徵人際及關係議題，不預測婚期。','年支');if(branches.indexOf(b)===mod(branches.indexOf(hong[hi])+6,12))add('天喜','象徵慶祝與人際交流。','年支');
 if(ec.getDayXunKong().includes(b))add('旬空','傳統象徵落實條件需再確認，不直接判吉凶。','日柱');
 return found;
 }
 function starText(v){return v.length?v.map(z=>z.name+'（'+z.source+'）：'+z.desc).join('；'):'未見本模組所列神煞。';}
 out+='<h3>原局神煞</h3>'+p.map((x,i)=>'<p>'+['年柱','月柱','日柱','時柱'][i]+'｜'+starText(stars(x))+'</p>').join('');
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
 const hits=interactions(annual,p), g=god(annual[0]);
 out+='<h3>'+year+' 年流年｜'+annual+'</h3><p>以立春後干支為準。流年天干十神：'+g+'；地支藏干：'+hidden[branches.indexOf(annual[1])]+'。</p>';
 out+='<h4>當年大運與交運日期</h4>'+ (relevant.length?relevant.map(({d,i})=>'<p>'+d.getGanZhi()+'：'+boundaryText(i)+' 起，至 '+boundaryText(i+1)+' 交下一運（日期初估）</p>').join(''):'<p>未起運或超出列表。</p>');
 out+='<h4>原局與流年合沖刑害</h4>'+ (hits.length?hits.map(z=>'<p><strong>'+names[z.i]+'｜'+z.text+'</strong>：'+z.desc+'</p>').join(''):'<p>未見本表所列直接作用。</p>')+groupHits(annual,p).map(x=>'<p>'+x+'</p>').join('');
 out+='<h4>流年神煞與綜合觀察</h4><p>'+starText(stars(annual))+'</p><p>'+tags[g]+'</p>'+relevant.map(({d})=>'<p>當年大運 '+d.getGanZhi()+' 神煞：'+starText(stars(d.getGanZhi()))+'</p>').join('')+'<p>神煞為輔助象徵，須與十神及合沖並讀，不單獨定吉凶。</p>';
 const areas=[['流年事業',[0,1],'月柱及年柱作為工作環境與制度的象徵，宜檢視工作安排、合作責任及溝通。'],['流年健康',[2,3],'健康不由八字推斷；可將變動象徵作為安排休息、規律作息與例行檢查的提醒。'],['流年感情',[2],'日支為傳統夫妻宮觀察位置，宜討論共同期待、界線與相處節奏，不據此預測分合。']];
 out+='<div class="life">'+areas.map(([title,ids,desc])=>'<div><h4>'+title+'</h4><p>'+ (hits.filter(z=>ids.includes(z.i)).map(z=>names[z.i]+' '+z.text+'：'+z.desc).join('；')||'未見所選宮位的直接合沖刑害。')+'</p><p>'+desc+'</p></div>').join('')+'</div>';
 const color={木:'青綠色',火:'暖紅色',土:'米黃色',金:'白色／銀色',水:'深藍色'};
 const branchEl=['水','土','木','木','土','火','火','土','金','金','土','水'];
 out+='<h3>十二節氣流月</h3><p>以立春起寅月排列，非國曆每月一日換月。色系依五行受剋與本命喜用候選作象徵搭配。</p>';
 for(let i=0;i<12;i++){const b=mod(i+2,12), st=mod((stems.indexOf(annual[0])%5)*2+2+i,10), x=stems[st]+branches[b], mh=interactions(x,p), ah=interactions(x,[annual]), combined=mh.concat(ah), dominant=branchEl[b], controlled=els[mod(els.indexOf(dominant)+2,5)], choice=a.candidates.includes(controlled)?controlled:(a.candidates[0]||controlled);out+='<div style="border-bottom:1px solid #c7b79c;padding:10px 0"><strong>'+['立春','驚蟄','清明','立夏','芒種','小暑','立秋','白露','寒露','立冬','大雪','小寒'][i]+'起｜'+x+'月</strong><p>'+ (combined.length?combined.map(z=>z.text).join('、')+'；宜'+(combined.some(z=>['沖','刑','害','破','自刑'].includes(z.label))?'預留調整空間並確認安排。':'重視合作及清楚界線。'):'未見直接合沖刑害，宜穩定推進既定計畫。')+'</p><p>流月神煞：'+starText(stars(x))+'</p><small>幸運色（象徵）：'+color[choice]+'｜'+choice+'；'+(choice===controlled?'月支五行所剋且屬喜用候選':'優先本命喜用候選，不盲目補受剋五行')+'</small></div>';}
 out+='<p class="notice">流年與流月為傳統命理規則的初步文化解讀，不預測具體事件或疾病。交運日期依起運日推算，尚待交叉校驗。</p>';
 return out;
}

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
 const annual=stems[mod(year-4,10)]+branches[mod(year-4,12)];
 const relevant=cycles.filter((d,i)=>year>=start.getYear()+i*10&&year<=start.getYear()+(i+1)*10);
 const clash=['子午','丑未','寅申','卯酉','辰戌','巳亥'], combine=['子丑','寅亥','卯戌','辰酉','巳申','午未'], harm=['子未','丑午','寅巳','卯辰','申亥','酉戌'], breaks=['子酉','丑辰','寅亥','卯午','巳申','未戌'];
 function interactions(x,others){return others.flatMap(y=>[[clash,'沖'],[combine,'合'],[harm,'害'],[breaks,'破']].filter(([pairs])=>pairs.some(z=>z.includes(x[1])&&z.includes(y[1])&&x[1]!==y[1])).map(([,label])=>x+'與'+y+'：'+label));}
 const tags={比肩:'自主與合作分工',劫財:'資源分配與界線',食神:'創作與技能累積',傷官:'表達與規則協調',偏財:'機會與資源管理',正財:'預算與穩定安排',七殺:'責任與壓力管理',正官:'制度與承諾',偏印:'學習與調整',正印:'支持與知識累積'};
 const g=god(annual[0]), el=element(annual[0]);
 out+='<h3>'+year+' 年流年｜'+annual+'</h3><p>以立春後干支為準。流年天干十神：'+g+'；地支藏干：'+hidden[branches.indexOf(annual[1])]+'。</p><p>當年可能大運：'+(relevant.map(d=>d.getGanZhi()).join(' → ')||'未起運或超出列表')+'；交運年份須依交運日期分段。</p><p>流年天干與本命初判：'+(a.candidates.includes(el)?'符合喜用候選':a.avoid.includes(el)?'屬忌神候選':'未列主要喜忌')+'（不等同吉凶）。</p><p>原局與流年支作用：'+(interactions(annual,p).join('；')||'未見本表所列作用')+'</p>'+relevant.map(d=>'<p>大運 '+d.getGanZhi()+' 與流年：'+(interactions(annual,[d.getGanZhi()]).join('；')||'未見本表所列作用')+'</p>').join('')+'<p>年度觀察主題：'+tags[g]+'。此為十神文化象徵，不是事件預測。</p><p class="notice">進階版測試中：大運依出生時間及節氣排算；喜用神仍為初判，格局成敗及流年綜合取用尚待校驗。時辰代表時間可能影響交運日期。</p>';
 return out;
}

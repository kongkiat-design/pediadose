{
const{D,S,C,TG,val,calc,tsp,oral,VALID}=PD,$=i=>document.getElementById(i),F=['yr','mo','wt'];
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('pediadose-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('pediadose-'+k,JSON.stringify(v))}catch{}}};
// st = ข้อมูลเฉพาะผู้ป่วยและหน้าจอ, fav/dc/theme = ค่าของผู้ใช้ เก็บในเครื่องนี้ ไม่เก็บข้อมูลผู้ป่วย
let st={tab:'calc',grp:-1,src:'',x:{},f:{ren:false,pen:false,g6:false}},fav=new Set(LS.get('fav',[])),dc=LS.get('conc',{}),theme=LS.get('theme','light'),sheet=null;
const ico=n=>`<svg aria-hidden="true"><use href="#${n}"/></svg>`;
// แสดงหน่วยสากล ไม่เปลี่ยนค่า
const U=s=>String(s??'').replace(/มคก\./g,'mcg').replace(/มก\./g,'mg').replace(/มล\./g,'mL').replace(/กก\./g,'kg').replace(/ยูนิต/g,'units').replace(/\bcc\b/g,'mL');
const fm=v=>{const m=Math.abs(v);return(+v.toFixed(m<1?3:m<10?2:m<100?1:0)).toLocaleString('en-US',{maximumFractionDigits:3})};
const vol=v=>v<1?+v.toFixed(2):+v.toFixed(1),rg=(l,h)=>l==h?`${l}`:`${l}–${h}`,fr=(l,h)=>rg(fm(l),fm(h));
const by=id=>D.find(r=>r.id==id);
const gen=r=>{const m=r.d.match(/^[A-Za-z][A-Za-z0-9.,:+() -]*/);return m?m[0].replace(/ (IV drip|IV|IM|SC|1:1,000)\s*$/,'').trim():r.d.startsWith('ธาตุเหล็ก')?'ธาตุเหล็ก':r.d};
const G={};D.forEach(r=>(G[gen(r)]??=[]).push(r));
const route=r=>{const t=r.d+' '+r.i;return/^น้ำเกลือ.*จมูก/.test(r.d)?'ทางจมูก':/IM หรือพ่นจมูก/.test(t)?'IM หรือพ่นจมูก':/IV\/IM/.test(t)?'IV หรือ IM':/สวนทวาร/.test(t)?'สวนทวารหนัก':/กระพุ้งแก้ม/.test(t)?'กระพุ้งแก้ม':/พ่นฝอยละออง/.test(t)?'พ่นฝอยละออง':/\bSC\b/.test(t)?'SC':/^IM\b/.test(r.i)?'IM':/\bIV\b/.test(r.d)||/^IV\b/.test(r.i)||r.id=='epid'?'IV':'กิน'};
// หมวดตามอาการหรือฤทธิ์ยา [ชื่อ, ไอคอน, รายการยา] ยาหนึ่งรายการอยู่ได้หลายหมวด รายการที่ไม่ระบุไว้คือยาปฏิชีวนะ
const SY=[['ลดไข้ แก้ปวด','temp','para ibu'],['ลดน้ำมูก คัดจมูก','drop','nsd nsi act pse cpo'],['แก้แพ้ แก้คัน','shield','cpo cet cew lor des fex hyd ket dph cpm'],['แก้ไอ ละลายเสมหะ','lung','brh gg nac sci dph'],['ขยายหลอดลม แก้หอบ','lung','sal ipr sas pct ter mgs'],
 ['สเตียรอยด์ ลดอักเสบ','pill','prd dxa crp bud mps hcs pra hca mpa'],['แก้คลื่นไส้ อาเจียน','drop','dom'],['แก้ท้องเสีย ทดแทนน้ำ','drop','orl orm ors zn kao'],['แก้ท้องอืด ปวดท้อง ลดกรด','drop','sim car hyo alu moa'],['ยาระบาย แก้ท้องผูก','drop','mom'],
 ['ยาปฏิชีวนะ ชนิดกิน','pill',''],['ยาปฏิชีวนะ ชนิดฉีด','flask',''],['ยาต้านไวรัส','shield','ose acv acw'],['ถ่ายพยาธิ ฆ่าเชื้อรา','pill','mbp mbr nys'],['หยุดชัก กันชัก','bolt','dziv dzpr mzim mzbu lev phy phb vpi vpm'],['แพ้รุนแรงและฉุกเฉิน','warn','epi epid bolus cpm hca mpa pra glu d25'],['ธาตุเหล็ก วิตามิน','pill','fep fem fes mvt']].map(([n,i,l])=>({n,i,l:l?l.split(' ').filter(by):[]}));
{const u=new Set(SY.flatMap(g=>g.l));D.forEach(r=>u.has(r.id)||SY.find(g=>g.n==(route(r)=='กิน'?'ยาปฏิชีวนะ ชนิดกิน':'ยาปฏิชีวนะ ชนิดฉีด')).l.push(r.id))}
const sy=r=>SY.filter(g=>g.l.includes(r.id)),icon=r=>ico(sy(r)[0].i),ind=r=>r.id=='cpm'?r.i+' ในการแพ้รุนแรง':r.i;
const pt=()=>{const y=$('yr').value,m=$('mo').value,w=+$('wt').value,a=(+y||0)*12+(+m||0);let e='';
  if(y===''&&m===''&&!w)e='กรอกอายุและน้ำหนักเพื่อคำนวณ';else if(y===''&&m==='')e='ยังไม่ได้กรอกอายุ';else if(!w)e='ยังไม่ได้กรอกน้ำหนัก';
  else if(+y<0||+m<0||+m>11||a>=216||y%1||m%1)e='ตรวจอายุอีกครั้ง รองรับอายุต่ำกว่า 18 ปี และช่องเดือนใส่ได้ 0-11';
  else if(w<1||w>120)e='ตรวจน้ำหนักอีกครั้ง รองรับ 1-120 kg';
  const ex=a<12?(a+9)/2:a<84?a/6+8:a<156?(7*a/12-5)/2:55;return{a,w,e,odd:!e&&(w<ex*.55||w>ex*1.9)}};
const who=p=>`${p.a>=12?Math.floor(p.a/12)+' ปี ':''}${p.a%12||p.a<12?p.a%12+' เดือน ':''}· ${p.w} kg`;
const flags=r=>{const f=r.f||'',o=[];
  if(st.f.pen&&f.includes('p'))o.push(['d','แพ้ penicillin ห้ามใช้ยานี้']);
  if(st.f.ren&&f.includes('r'))o.push(['d','ไตทำงานผิดปกติ ต้องปรับขนาดหรือเลี่ยงยานี้ ตัวเลขเป็นขนาดเมื่อไตปกติ']);
  if(st.f.g6&&f.includes('g'))o.push(['d','G6PD deficiency เสี่ยงเม็ดเลือดแดงแตก ควรเลี่ยง']);
  if(st.f.pen&&f.includes('c'))o.push(['','แพ้ penicillin อาจแพ้ข้ามกลุ่ม ประเมินชนิดและความรุนแรงก่อนให้ cephalosporin']);return o};
const kind=r=>r.t=='day'?'ขนาดต่อวัน แล้วแบ่งให้':r.t=='dose'?(r.per?'อัตราต่อนาที':'ขนาดต่อครั้ง'):'ขนาดคงที่ตามอายุหรือน้ำหนัก';
const per=r=>r.t=='fix'?kind(r):`${fr(r.lo,r.hi)} ${U(r.per||(r.u||'มก.')+'/กก.')}${r.per?'':r.t=='day'?'/วัน':'/ครั้ง'}`;
const fq=(r,n)=>U(r.t=='day'?(n==1?'วันละ 1 ครั้ง':`วันละ ${n} ครั้ง (ทุก ${24/n} ชม.)`):r.q=='ต่อครั้ง'?'ความถี่ไม่ระบุในแหล่งอ้างอิง':r.q);
const each=r=>r.per?'':/^รวม/.test(r.q||'')?'':'/ครั้ง',unit=r=>U(r.u||'มก.');
const pre=k=>k[0].includes('ก่อนเจือจาง');
// ความเข้มข้นที่เลือกอยู่: เลือกเอง > ค่าประจำ > มีแบบเดียว ถ้ามีหลายแบบจะไม่เลือกให้
const sel=r=>{const o=st.x[r.id]?.o;return o!==undefined&&o!==''?o:dc[r.id]!==undefined&&r.o?.[dc[r.id]]?dc[r.id]:r.o?.length==1?0:''};
function con(r){if(r.u=='cc')return[r.st,1,'มล.',r.tp!==0];if(r.u)return null;const o=sel(r),x=st.x[r.id]||{};
  if(o=='c')return x.cc>0?[`${x.cc} มก./มล.`,+x.cc,'มล.',(r.o||[]).some(f=>oral(r,f))]:null;
  const f=o===''?null:r.o?.[o];return f?[...f.slice(0,3),oral(r,f)]:null}
function chosen(r,p){const x=st.x[r.id]||{},n=r.n?.includes(x.n)?x.n:r.n?.[0],c=calc(r,p.a,p.w,n),q=x.p??0;return c.stop?{c,n}:{c,n,q,dose:c.lo+(c.hi-c.lo)*q}}
const mlr=(c,k)=>rg(vol(c.lo/k[1]),vol(c.hi/k[1]));
function tea(c,k){if(!k[3])return'';const t=[c.lo,c.hi].map(d=>tsp(d,k[1],c.lo,c.hi)).filter(Boolean),b=t.map(s=>s.replace('ประมาณ ','').split(' ')[0]);
  return t.length?`${t.some(s=>s.startsWith('ประมาณ'))?'ประมาณ ':''}${[...new Set(b)].join('–')} ช้อนชา`:''}
function dose(r,p){if(p.e)return`<span class="sub"><b>${per(r)}</b></span>`;
  const z=chosen(r,p),fl=flags(r),{c}=z;if(c.stop)return`<span class="pl">ไม่คำนวณ: ${U(c.stop)}</span>`;
  const bad=fl.find(f=>f[0]);let h='';
  if(st.f.pen&&(r.f||'').includes('p'))h='';
  else{const k=con(r),mg=`${fr(c.lo,c.hi)} ${unit(r)}`;
    if(k&&k[2]=='มล.'&&!pre(k)){const t=tea(c,k);h=`<span class="num">${mlr(c,k)} <small>mL${each(r)}</small></span><span class="sub">${[t,r.u=='cc'?'':mg+each(r),U(k[0])].filter(Boolean).join(' · ')}</span>`}
    else{h=`<span class="num">${mg}<small>${each(r)}</small></span>`;const l=(r.o||[]).filter(o=>o[2]=='มล.'&&!pre(o));
      if(!k&&l.length)h+=`<span class="cl">${l.map(o=>{const q=[...o.slice(0,3),oral(r,o)],t=tea(c,q);return`<span>${U(o[0])}</span><span><b>${mlr(c,q)} mL</b>${t?' · '+t:''}</span>`}).join('')}</span>`}
    h+=`<span class="sub">${fq(r,z.n)}${c.cap?' · <b>ถึงเพดานขนาดยา</b>':''}</span>`}
  return h+(bad?`<span class="pl d">${bad[1]}</span>`:fl[0]?`<span class="pl">${fl[0][1]}</span>`:'')}
const star=r=>`<button type="button" class="fv" data-fv="${r.id}" aria-pressed="${fav.has(r.id)}" aria-label="รายการโปรด ${r.d} ${r.i}">${ico('star')}</button>`;
const row=(r,p,x='',off)=>`<div class="row"><button type="button" class="go" data-id="${r.id}"><span class="ic">${icon(r)}</span><span class="nm">${r.d}<small>${ind(r)}</small></span><span class="ds">${off?'':dose(r,p)}${x}</span></button>${star(r)}</div>`;
const none=(i,t)=>`<div class="none">${ico(i)}<p>${t}</p></div>`;
// ชื่อย่อและชื่อพ้องสำหรับค้นหาเท่านั้น ตัวย่อเดียวกันใส่ได้หลายยาแล้วแสดงทุกตัว เทียบจากต้นคำโดยไม่สนช่องว่าง จุด ขีด
const NS='nss saline ns normalsaline',AB=Object.fromEntries(Object.entries({
 'Paracetamol':'pcm apap acetaminophen พารา','Ibuprofen':'ibu','Epinephrine':'epi adrenaline adr','Chlorpheniramine':'cpm ctm','Hydrocortisone':'hc','Methylprednisolone':'mp ivmp','Prednisolone':'pred psl','Dexamethasone':'dexa dxm','Budesonide':'bud',
 'Diazepam':'dzp','Midazolam':'mdz','Levetiracetam':'lev lvt','Phenytoin':'pht dph','Phenobarbital':'pb phb','Sodium valproate':'vpa valproic','D25W':'25%glucose dextrose','Salbutamol':'sal sbt albuterol','Ipratropium':'ipra','Magnesium sulfate':'mgso4','Terbutaline':'terbu',
 'Amoxicillin':'amox amoxy amx','Amoxicillin-clavulanate':'amoxiclav amoxyclav coamoxiclav amc','Ampicillin':'ampi amp','Penicillin G':'peng pgs','Penicillin V':'penv','Cloxacillin':'cloxa','Dicloxacillin':'dicloxa','Cefdinir':'cdr','Cefditoren':'cdn','Cephalexin':'lex cefalexin','Cefaclor':'cec','Cefixime':'cfm','Ceftriaxone':'cro ctx cef3','Cefotaxime':'ctx',
 'Clindamycin':'clinda cli','Clarithromycin':'clr clari cam','Azithromycin':'azm azi azt','Erythromycin':'ery em','Roxithromycin':'rox','Doxycycline':'doxy','Tetracycline':'tc tcn tetra','Co-trimoxazole':'sxt tmpsmx smxtmp cotri tmp','Ciprofloxacin':'cip cfx','Norfloxacin':'nor nfx','Metronidazole':'mtz mnz metro','Gentamicin':'gm gen genta','Amikacin':'amk ak','Nitrofurantoin':'ntf nft','Acyclovir':'acv aciclovir','Oseltamivir':'otv osv',
 'Cetirizine':'ctz','Loratadine':'lor','Desloratadine':'dcl des','Fexofenadine':'fex','Diphenhydramine':'dph','Hydroxyzine':'hdz','Ketotifen':'keto','Pseudoephedrine':'pse','Pseudoephedrine + triprolidine':'pse','Procaterol':'pct','Guaifenesin (glyceryl guaiacolate)':'gg','Bromhexine':'brom bhx','N-acetylcysteine':'nac acetylcysteine','Mist. Scill. Ammon.':'msa scillammon',
 'Domperidone':'dom','Hyoscine-N-butylbromide':'hbb buscopan','Simethicone':'sim','Alum milk':'am aluminiumhydroxide','Milk of magnesia':'mom','Mixt. Carminative':'mcarm mistcarminative carminative','Zinc (elemental)':'zn znso4','Mebendazole':'mbz','Nystatin':'nys','ธาตุเหล็ก':'fe feso4 ferrous iron','วิตามินรวม':'mtv mv multivitamin','น้ำเกลือ 0.9% หยดจมูก':NS,'น้ำเกลือ 0.9% ล้างจมูก':NS
}).map(([k,v])=>[k,v.split(' ')])),nz=s=>s.toLowerCase().replace(/[\s.\-/+]/g,'');
// ค้นหาชื่อโรค: คำตรงกันทั้งคำแสดงรายการยาของโรคนั้น คำที่ตรงบางส่วนแสดงเป็นปุ่มให้เลือก
const DX=PD.DX||[],LV=['ไม่พบแหล่งอ้างอิงของการใช้คู่นี้','แหล่งอ้างอิงแนะนำ','ใช้บางกรณี','แหล่งอ้างอิงไม่แนะนำ','ห้ามใช้'],
 dxs=qn=>{if(qn.length<2)return{e:null,l:[]};const e=DX.find(x=>x.a.some(a=>nz(a)==qn));return{e,l:DX.filter(x=>x!=e&&x.a.some(a=>{const z=nz(a);return/[ก-๙]/.test(qn)?z.includes(qn):z.startsWith(qn)||a.split(' ').some(w=>w.startsWith(qn))}))}},
 home=r=>r.id=='cpo'?SY.find(g=>g.n.startsWith('แก้แพ้')):sy(r)[0];
const dxb=l=>l.length?`<div class="dxs"><span>โรคที่ตรงกับคำค้น</span>${l.map(x=>`<button type="button" class="chip" data-dx="${x.a[0]}">${x.n}</button>`).join('')}</div>`:'';
function dxv(x,p){const no=[],rf=s=>s.length?' <sup>'+s.map(k=>{if(!no.includes(k))no.push(k);return no.indexOf(k)+1}).join(',')+'</sup>':'',g=new Map();
  const note=(x.g?`<p>${x.g[0]}${rf(x.g[1])}</p>`:'');
  x.l.flatMap(e=>e.i.map(i=>({r:by(i),e}))).sort((a,b)=>(a.e.v||2.5)-(b.e.v||2.5)).forEach(o=>{const k=home(o.r);g.set(k,[...(g.get(k)||[]),o])});
  const rows=SY.filter(k=>g.has(k)).map(k=>`<h2 class="gh">${k.n}</h2><div class="list">${g.get(k).map(({r,e})=>{
    const w=typeof r.w=='function'&&!p.e?U(r.w(p.a,p.w)):'';
    return row(r,p,`<span class="lv v${e.v}">${LV[e.v]}</span>${e.t?`<span class="sub">${U(e.t)}${rf(e.s)}</span>`:e.s.length?`<span class="sub">อ้างอิง${rf(e.s)}</span>`:''}${w?`<span class="pl">${w}</span>`:''}`,e.v==4)}).join('')}</div>`).join('');
  const more=x.m?`<p><b>ไม่มีขนาดยาในคลัง:</b> ${x.m[0]}${rf(x.m[1])}</p>`:'';
  return`<section class="card dx"><h2>${x.n}</h2>${note}${more}<details><summary>แหล่งอ้างอิงของการจับคู่ ${no.length} รายการ</summary><ol>${no.map(k=>`<li>${link(k)}</li>`).join('')}</ol></details></section>${rows}`}
function draw(){const p=pt(),q=$('s').value.trim().toLowerCase(),qn=nz(q),hit=r=>!q||!!qn&&((AB[gen(r)]||[]).some(a=>a.startsWith(qn))||nz(r.d).includes(qn))||(r.d+ind(r)+C[r.c]+sy(r).map(g=>g.n)).toLowerCase().includes(q),t=st.tab;
  const m=p.e||(p.a<1?'ไม่คำนวณสำหรับทารกอายุต่ำกว่า 1 เดือน':p.odd?'น้ำหนักต่างจากที่คาดตามอายุมาก ตรวจน้ำหนักและหน่วยอีกครั้ง':'');$('pm').textContent=m;$('pm').className=m?'e':'';
  const nf=Object.values(st.f).filter(Boolean).length;$('fc').textContent=nf?`เลือก ${nf}`:'';document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',st.f[b.dataset.f]));
  $('st').textContent=(p.e?'':who(p)+' · ')+'ฉบับร่างรอตรวจสอบทางคลินิก';
  document.querySelectorAll('nav button').forEach(b=>b.dataset.t==t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  $('top').hidden=t!='calc';$('bar').hidden=t=='set'||t=='fav';$('ls').hidden=t=='set';$('set').hidden=t!='set';
  const sc=$('ch').scrollLeft;let h='';
  if(t=='calc'){$('ch').innerHTML=['ทั้งหมด',...SY.map(g=>g.n)].map((n,i)=>`<button type="button" class="chip" data-c="${i-1}" aria-pressed="${st.grp==i-1}">${n}</button>`).join('');
    const{e,l:near}=dxs(qn),dup=new Set(),ok=r=>e?!e.l.some(x=>x.i.includes(r.id))&&((AB[gen(r)]||[]).includes(qn)||nz(r.d).startsWith(qn)):hit(r),any=e||D.some(ok),one=!any&&near.length==1?near[0]:null;
    h+=dxb(one?[]:near)+(e||one?dxv(e||one,p):'');SY.forEach((g,i)=>{if(!q&&st.grp>=0&&st.grp!=i)return;const l=g.l.map(by).filter(r=>ok(r)&&!(q&&dup.has(r.id)));l.forEach(r=>dup.add(r.id));if(l.length)h+=`<h2 class="gh">${g.n}</h2><div class="list">${l.map(r=>row(r,p)).join('')}</div>`})}
  if(t=='lib'){$('ch').innerHTML=[['','ทุกแหล่ง'],...Object.entries(TG)].map(([k,n])=>`<button type="button" class="chip" data-s="${k}" aria-pressed="${st.src==k}">${n}</button>`).join('');
    const dl=(dxs(qn).e?.l||[]).filter(x=>x.v==1||x.v==2).flatMap(x=>x.i),l=Object.entries(G).map(([g,a])=>[g,a.filter(r=>(hit(r)||dl.includes(r.id))&&(!st.src||r.k==st.src))]).filter(e=>e[1].length).sort((a,b)=>a[0].localeCompare(b[0],'th'));
    if(l.length)h=`<h2 class="gh">คลังยา ${l.length} ชนิด</h2><div class="list">${l.map(([g,a])=>`<div class="row"><button type="button" class="go" data-g="${g}"><span class="ic">${icon(a[0])}</span><span class="nm">${g}<small>${a.length>1?a.length+' ข้อบ่งใช้หรือรูปแบบ':ind(a[0])}</small></span><span class="ds"><span class="sub">${[...new Set(a.flatMap(r=>sy(r).map(g=>g.n)))].join(', ')}</span></span></button></div>`).join('')}</div>`}
  if(t=='fav'){const l=D.filter(r=>fav.has(r.id));h=l.length?`<h2 class="gh">รายการโปรด</h2>${p.e?`<p class="al">${p.e}ที่หน้าคำนวณ</p><br>`:''}<div class="list">${l.map(r=>row(r,p)).join('')}</div>`:none('star','ยังไม่มีรายการโปรด แตะรูปดาวข้างชื่อยาเพื่อเก็บไว้ที่นี่')}
  if(t=='set')settings();
  $('ch').scrollLeft=sc;$('ls').innerHTML=h||none('find','ไม่พบยาหรือโรคที่ค้นหา ในคลังมีเฉพาะยาที่ตรวจพบแหล่งอ้างอิง');strip()}
const link=k=>`<a href="${S[k][1]}" target="_blank" rel="noopener">${S[k][0]}</a>`;
function settings(){const d=Object.keys(dc).filter(i=>by(i)?.o?.[dc[i]]);$('set').innerHTML=`<h2 class="gh">ตั้งค่า</h2>
<section class="card"><h2>ลักษณะหน้าจอ</h2><div class="seg">${[['light','สว่าง'],['dark','มืด'],['auto','ตามระบบ']].map(([k,n])=>`<button type="button" data-th="${k}" aria-pressed="${theme==k}">${n}</button>`).join('')}</div></section>
<section class="card"><h2>ความเข้มข้นประจำของคลินิก</h2>${d.length?d.map(i=>`<div class="it"><span>${by(i).d}<br><small>${by(i).i} · ${U(by(i).o[dc[i]][0])}</small></span><button type="button" data-dc="${i}">ลบ</button></div>`).join(''):'<p>ยังไม่ได้ตั้งไว้ เปิดรายละเอียดยา เลือกความเข้มข้น แล้วเลือก "ใช้ความเข้มข้นนี้ทุกครั้ง"</p>'}</section>
<section class="card"><h2>สถานะการตรวจสอบทางคลินิก</h2><p>ตรวจแล้ว ${D.filter(r=>VALID[r.id]).length} จาก ${D.length} รายการ รายการที่ยังไม่ตรวจจะคัดลอกคำสั่งยาไม่ได้</p></section>
<section class="card"><h2>ระดับของแหล่งอ้างอิง</h2><dl><dt>${TG.A}</dt><dd>อ่านจากแนวทางระดับประเทศหรือสมาคมวิชาชีพโดยตรง</dd><dt>${TG.B}</dt><dd>อ่านจากเอกสารของหน่วยงาน โรงพยาบาล หรือมหาวิทยาลัยไทย</dd><dt>${TG.C}</dt><dd>ไม่พบขนาดยาจากแหล่งไทยที่เปิดอ่านได้</dd><dt>${TG.D}</dt><dd>ตารางขนาดยาของโรงพยาบาลสองแห่งซึ่งไม่มีรายการอ้างอิง ควรตรวจกับเอกสารปัจจุบัน</dd></dl></section>
<section class="card"><h2>ข้อมูลในเครื่องนี้</h2><p>แอปเก็บเฉพาะรายการโปรด ความเข้มข้นประจำ และลักษณะหน้าจอ ไม่เก็บอายุ น้ำหนัก หรือข้อควรระวังของผู้ป่วย</p>${fav.size?'<button type="button" class="lnk" data-cf>ล้างรายการโปรดทั้งหมด</button>':''}</section>
<section class="card"><h2>ข้อตกลงการคำนวณ</h2><p>1 mL = 1 cc และ 1 ช้อนชา = 5 mL ใช้ช้อนตวงยาเท่านั้น ถ้าไม่พบเพดานขนาดยา แอปจะไม่คำนวณให้เด็กที่หนักเกิน 40 kg (ธาตุเหล็กขนาดสูง 30 kg) เพดานหลายรายการมาจากแหล่งต่างประเทศและระบุไว้ในรายละเอียดยา ความเข้มข้นที่ให้เลือกเป็นขนาดที่พบบ่อย ต้องตรวจกับฉลากทุกครั้ง</p></section>
<section class="card"><details><summary class="hd"><h2>เอกสารอ้างอิงทั้งหมด</h2><i class="chev"></i></summary><ul>${Object.keys(S).map(k=>`<li>${link(k)}</li>`).join('')}</ul></details></section>`}
// ---------- แผ่นรายละเอียดยา ----------
const why=(r,p)=>{const o=[];if(p.e)o.push(p.e);if(!r){o.push('ยังไม่ได้เลือกข้อบ่งใช้');return o}
  if(!p.e){const c=chosen(r,p).c;if(c.stop)o.push(U(c.stop))}
  if(!r.u&&r.o&&!con(r))o.push('ยังไม่ได้เลือกความเข้มข้นหรือความแรงของยา');
  if(flags(r).some(f=>f[0]))o.push('มีข้อห้ามหรือต้องปรับขนาดตามข้อควรระวังของผู้ป่วย');
  if(!VALID[r.id])o.push('ขนาดยานี้ยังไม่ผ่านการตรวจสอบทางคลินิก');return o};
function result(r,p){if(!r)return'<p class="al">ยานี้มีหลายข้อบ่งใช้ เลือกข้อบ่งใช้ก่อนจึงจะคำนวณได้</p>';if(p.e)return`<p class="al">${p.e} จึงยังคำนวณไม่ได้</p>`;
  const z=chosen(r,p),{c}=z;if(c.stop)return`<p class="al d">${U(c.stop)}</p>`;
  const k=con(r),u=unit(r),mg=`${fm(z.dose)} ${u}`,liq=k&&k[2]=='มล.',e=each(r),v=k&&z.dose/k[1];
  const cd=val(r.cd,p.a),cy=val(r.cy,p.a);let b;
  if(liq&&!pre(k)){const t=k[3]&&tsp(z.dose,k[1],c.lo,c.hi);b=`<div class="big">${vol(v)} <small>mL${e}</small></div>${r.u=='cc'?'':`<p class="eq">เท่ากับ ${mg}${e}</p>`}${t?`<p>${U(t)}</p>`:k[3]?'<p>ตวงด้วยช้อนชาได้ไม่พอดี ใช้ไซริงค์ป้อนยา</p>':''}`}
  else b=`<div class="big">${fm(z.dose)} <small>${u}${e}</small></div>${k?`<p class="eq">${liq?`${vol(v)} mL ของยาเข้มข้นก่อนเจือจาง`:`${+v.toFixed(2)} ${k[2]=='เม็ด'?'เม็ดหรือแคปซูล':k[2]} ปรับให้เป็นขนาดที่แบ่งได้จริง`}</p>`:!r.u?`<p>${r.o?'เลือกความเข้มข้นเพื่อดูปริมาณเป็น mL หรือจำนวนเม็ด':'ฐานข้อมูลไม่มีความเข้มข้นของยานี้ ใส่เองได้เพื่อดู mL'}</p>`:''}`;
  const raw=r.t=='day'?r.hi*p.w/z.n:r.hi*p.w;
  return`<div class="res"><h3>ขนาดยาที่คำนวณได้${VALID[r.id]?'':' (รอตรวจสอบทางคลินิก)'}</h3>${b}<div class="fx"><div><span>วิธีให้</span><b>${route(r)}</b></div><div><span>ความถี่</span><b>${fq(r,z.n)}</b></div><div><span>สูงสุดต่อครั้ง</span><b>${cd!=null?`${fm(cd)} ${u}`:'ไม่ระบุในแหล่งอ้างอิง'}</b></div><div><span>สูงสุดต่อวัน</span><b>${cy!=null?`${fm(cy)} ${u}`:'ไม่ระบุในแหล่งอ้างอิง'}</b></div></div></div>`+(c.cap?`<p class="al d" style="margin-top:8px">ขนาดตามน้ำหนักได้ถึง ${fm(raw)} ${u}/ครั้ง ซึ่งเกินขนาดสูงสุด แอปจำกัดไว้ที่ ${fm(c.lim)} ${u}/ครั้ง</p>`:'')}
function formula(r,p){let l=[`${kind(r)}: <b>${per(r)}</b>`];if(!p.e){const z=chosen(r,p),{c}=z,u=unit(r),k=con(r);if(!c.stop){
  if(r.t!='fix'){l.push(`${fr(r.lo,r.hi)} × ${p.w} kg = ${fr(r.lo*p.w,r.hi*p.w)} ${u}${r.t=='day'?'/วัน':each(r)}`);if(r.t=='day')l.push(`แบ่ง ${z.n} ครั้ง = ${fr(r.lo*p.w/z.n,r.hi*p.w/z.n)} ${u}/ครั้ง`);if(c.cap)l.push(`จำกัดด้วยขนาดสูงสุด = ${fr(c.lo,c.hi)} ${u}/ครั้ง`)}
  l.push(`ขนาดที่เลือก ${fm(z.dose)} ${u}${each(r)}`);if(k&&r.u!='cc')l.push(`${fm(z.dose)} mg ÷ ${fm(k[1])} mg/${U(k[2])} = ${k[2]=='มล.'?vol(z.dose/k[1]):+(z.dose/k[1]).toFixed(2)} ${U(k[2])}`)}}return`<ol>${l.map(t=>`<li>${t}</li>`).join('')}</ol>`}
const ac=(i,t,b,o)=>`<details class="ac" data-ac="${i}"${o?' open':''}><summary>${ico(i)}<span>${t}</span><i class="chev"></i></summary><div>${b}</div></details>`;
const alerts=(r,p)=>r?flags(r).map(f=>`<p class="al ${f[0]}">${f[1]}</p>`).join(''):'';
function body(){const p=pt(),g=G[sheet.g],r=sheet.id?by(sheet.id):g.length==1?g[0]:null,open=new Set([...document.querySelectorAll('.ac[open]')].map(e=>e.dataset.ac));
  $('sn').textContent=sheet.g;$('sd').textContent=r?ind(r):'เลือกข้อบ่งใช้';$('si').innerHTML=icon(r||g[0]);
  let h=`<div class="pb">${p.e?`ผู้ป่วย: ${p.e}`:'ผู้ป่วย '+who(p)}</div>`+alerts(r,p);
  h+=`<label for="q-r">ข้อบ่งใช้<select id="q-r"${r?'':' class="need"'}${g.length==1?' disabled':''}>${r?'':'<option value="">เลือกข้อบ่งใช้</option>'}${g.map(q=>`<option value="${q.id}"${q==r?' selected':''}>${ind(q)}${q.d!=sheet.g?` (${q.d.replace(sheet.g,'').trim()||q.d})`:''}</option>`).join('')}</select></label>`;
  if(r){const s=sel(r),x=st.x[r.id]||{};
    if(!r.u){h+=`<div><label for="q-o">ความเข้มข้นหรือความแรงของยา<select id="q-o"${s===''&&r.o?' class="need"':''}><option value="">${r.o?'เลือกความเข้มข้น':'ไม่มีในฐานข้อมูล'}</option>${(r.o||[]).map((o,i)=>`<option value="${i}"${s===i?' selected':''}>${U(o[0])}</option>`).join('')}<option value="c"${s=='c'?' selected':''}>กำหนดเอง (mg/mL)</option></select></label>`;
      if(s=='c')h+=`<label for="q-cc" style="margin-top:8px">ความเข้มข้น (mg/mL)<input id="q-cc" type="number" inputmode="decimal" min="0" step="any" value="${x.cc||''}"></label><p class="why">ค่าที่กำหนดเองไม่ได้มาจากฐานข้อมูล ตรวจกับฉลากยาอีกครั้ง</p>`;
      else if(s!==''&&r.o.length>1)h+=`<label class="ck" for="q-d"><input type="checkbox" id="q-d"${dc[r.id]===s?' checked':''}>ใช้ความเข้มข้นนี้ทุกครั้ง</label>`;h+='</div>'}
    else if(r.st)h+=`<div class="pb">ความแรง: ${U(r.st)}</div>`;
    const z=p.e?{c:{stop:1}}:chosen(r,p);
    if(!z.c.stop&&r.n?.length>1)h+=`<label for="q-n">ความถี่<select id="q-n">${r.n.map(n=>`<option value="${n}"${n==z.n?' selected':''}>${fq(r,n)}</option>`).join('')}</select></label>`;
    if(!z.c.stop&&z.c.hi>z.c.lo+1e-9)h+=`<label for="q-p">เลือกขนาดในช่วง<input type="range" id="q-p" min="0" max="1" step="0.05" value="${z.q}"><span class="re"><span>ต่ำสุด ${fm(z.c.lo)} ${unit(r)}</span><span>สูงสุด ${fm(z.c.hi)} ${unit(r)}</span></span></label>`}
  h+=`<div id="q-res" aria-live="polite">${result(r,p)}</div>`;
  if(r){const w=typeof r.w=='function'?(p.e?'':r.w(p.a,p.w)):r.w,[g0,g1]=r.a||[1,216],f=r.f||'',ag=m=>m<24&&m%12?m+' เดือน':m/12+' ปี';
    const pc=[w&&U(w),`ช่วงอายุที่รองรับ: ตั้งแต่ ${ag(g0)} ถึงต่ำกว่า ${ag(g1)}`,f.includes('p')&&'ห้ามใช้เมื่อแพ้ penicillin',f.includes('c')&&'แพ้ penicillin อาจแพ้ข้ามกลุ่ม',f.includes('r')&&'ต้องปรับขนาดหรือเลี่ยงเมื่อไตทำงานผิดปกติ',f.includes('g')&&'ควรเลี่ยงใน G6PD deficiency',p.e&&typeof r.w=='function'&&'กรอกข้อมูลผู้ป่วยเพื่อดูข้อควรระวังตามอายุ'].filter(Boolean);
    h+=`<div class="acs">${ac('calc','สูตรการคำนวณ',`<div id="q-f">${formula(r,p)}</div>`,open.has('calc'))}${ac('warn','ข้อควรระวังและข้อห้ามใช้',`<ul style="margin:0;padding-inline-start:20px">${pc.map(t=>`<li>${t}</li>`).join('')}</ul>`,open.size?open.has('warn'):!!w)}${ac('book','เอกสารอ้างอิง',`<p><b>ระดับแหล่งอ้างอิง</b> ${TG[r.k]}</p><p><b>ขนาดยาจาก</b> ${r.s.map(link).join(', ')}</p>${r.m?`<p><b>เพดานหรือข้อจำกัดจาก</b> ${r.m.map(link).join(', ')}</p>`:''}`,open.has('book'))}</div>`}
  const y=why(r,p);h+=`<div><button type="button" class="cta" id="q-c"${y.length?' disabled aria-describedby="q-y"':''}>${ico('copy')}คัดลอกคำสั่งยา</button><div class="why" id="q-y" role="status">${y.length?`คัดลอกไม่ได้เพราะ<ul>${y.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}</div></div>`;
  $('sb').innerHTML=h;sheet.r=r}
function order(r,p){const z=chosen(r,p),k=con(r),v=k&&z.dose/k[1],t=k?.[3]&&tsp(z.dose,k[1],z.c.lo,z.c.hi);
  return`${r.d} (${r.i}) ${route(r)} ${k&&k[2]=='มล.'?vol(v)+' mL ':''}${r.u=='cc'?'':`${k&&k[2]=='มล.'?'= ':''}${fm(z.dose)} ${unit(r)}`}${each(r)}${k?` จากยา ${U(k[0])}`:''}${t?` (${U(t)})`:''} ${fq(r,z.n)} [${who(p)}]`}
const openSheet=(g,id)=>{sheet={g,id};$('sb').innerHTML='';body();$('sh').showModal();$('sh').scrollTop=0};
const again=i=>{body();$(i)?.focus()};
$('sh').addEventListener('change',e=>{const i=e.target.id,v=e.target.value,r=sheet.r;if(i=='q-r'){if(!v)return;sheet.id=v;return again(i)}
  const x=r&&(st.x[r.id]??={});if(i=='q-o'){x.o=v===''||v=='c'?v:+v;if(v===''){delete dc[r.id];LS.set('conc',dc)}again(i)}if(i=='q-n'){x.n=+v;again(i)}
  if(i=='q-d'){if(e.target.checked)dc[r.id]=sel(r);else{x.o=dc[r.id];delete dc[r.id]}LS.set('conc',dc)}if(i=='q-cc')again(i)});
$('sh').addEventListener('input',e=>{const i=e.target.id,r=sheet.r;if(i!='q-p'&&i!='q-cc')return;(st.x[r.id]??={})[i=='q-p'?'p':'cc']=+e.target.value;$('q-res').innerHTML=result(r,pt());$('q-f').innerHTML=formula(r,pt())});
$('sh').addEventListener('click',e=>{if(e.target==$('sh')||e.target.closest('#sx'))$('sh').close();
  if(e.target.closest('#q-c')){const r=sheet.r,p=pt();if(why(r,p).length)return;const t=order(r,p);navigator.clipboard.writeText(t).then(()=>$('q-y').textContent='คัดลอกแล้ว',()=>$('q-y').textContent=t)}});
$('sh').addEventListener('close',()=>{sheet=null;draw()});
{let y=null;const g=$('grab'),d=$('sh');g.onpointerdown=e=>{y=e.clientY;g.setPointerCapture(e.pointerId)};g.onpointermove=e=>{if(y!=null)d.style.transform=`translateY(${Math.max(0,e.clientY-y)}px)`};
 g.onpointerup=g.onpointercancel=e=>{const m=e.clientY-(y??e.clientY);y=null;d.style.transform='';if(m>90)d.close()}}
// ---------- หน้าหลัก ----------
F.concat('s').forEach(i=>$(i).addEventListener('input',draw));
$('clr').onclick=()=>{F.concat('s').forEach(i=>$(i).value='');st.f={ren:false,pen:false,g6:false};st.x={};draw();$('yr').focus()};
$('fl').onclick=e=>{const f=e.target.dataset.f;if(f){st.f[f]=!st.f[f];draw()}};
$('ch').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c!=null){st.grp=+b.dataset.c;$('s').value=''}else st.src=b.dataset.s;draw();
  const y=$('ls').getBoundingClientRect().top+scrollY-$('bar').offsetHeight;if(scrollY>y)scrollTo(0,y)};
$('ls').onclick=e=>{const x=e.target.closest('[data-dx]');if(x){$('s').value=x.dataset.dx;return draw()}const f=e.target.closest('[data-fv]'),g=e.target.closest('.go');if(f){const i=f.dataset.fv;fav.has(i)?fav.delete(i):fav.add(i);LS.set('fav',[...fav]);if(st.tab=='fav')draw();else document.querySelectorAll(`[data-fv="${i}"]`).forEach(b=>b.setAttribute('aria-pressed',fav.has(i)))}
  else if(g)g.dataset.id?openSheet(gen(by(g.dataset.id)),g.dataset.id):openSheet(g.dataset.g)};
const go=t=>{st.tab=t;$('s').value='';draw();scrollTo(0,0)};
$('nav').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)};
$('strip').onclick=()=>{if(st.tab!='calc')go('calc');$('vw').open=true;$('vw').scrollIntoView({block:'center'})};
$('set').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.th){theme=d.th;LS.set('theme',theme);paint()}if(d.dc){delete dc[d.dc];LS.set('conc',dc)}if('cf'in d){fav.clear();LS.set('fav',[])}draw()};
const paint=()=>{const e=document.documentElement,s=theme=='auto'?e.dataset.theme||'light dark':theme;e.style.colorScheme=s;
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=s=='dark'||s!='light'&&matchMedia('(prefers-color-scheme:dark)').matches?'#101719':'#F3F5F7'};
let seen=true;function strip(){$('strip').hidden=st.tab=='calc'&&seen}
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;strip()},{rootMargin:'0px 0px -70px'}).observe($('vw'));
globalThis.PDX={gen,route,why,order,G,SY,AB};
paint();draw();
}

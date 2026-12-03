
/* ============ البيانات الافتراضية ============ */
const APP_NAME="حاسبة التقطيع والتخصيمات";
const SRC1 = "alumital.org (أغسطس 2017) - منتدى/موقع عام، غير رسمي";
function P(n){return {frameH:"حلق "+n,frameV:"حلق "+n,rail:"رباط "+n,adda:"عادة "+n,sakina:"سكينة "+n,meshRail:"سلك "+n,meshStile:"سلك "+n,mid:""}}
const ACC_SL=[{name:"عجل",perSash:2,perUnit:0},{name:"كالون / قفل",perSash:0,perUnit:1},{name:"سلك (شبك حشرات) - متر",perSash:0,perUnit:0}];
const ACC_HG=[{name:"مفصلات",perSash:3,perUnit:0},{name:"يد / كرمونة",perSash:1,perUnit:0},{name:"ترباس / قفل",perSash:1,perUnit:0}];
function sl(id,name,brand,n,a,b,gw,gh,me,mf,mq,note){return {id,name,brand,kind:"sliding",n,fdw:0,fdh:0,a,b,railDed:0,gw,gh,mesh:(me==null?null:{e:me,f:mf,qty:mq}),profiles:P(name),acc:JSON.parse(JSON.stringify(ACC_SL)),note,source:SRC1,verified:false}}
const DEFAULT_LIB=[
 sl("jumbo2","جامبو 2 ضلفة","شريف علي حسن",2,-6,84,144.5,144,-19,-6,1,"المصدر كتب بعض الأرقام بالسنتيمتر بدون وضوح (مثلا 8.4 سم). حولتها لمم. راجعها."),
 sl("jumbo4","جامبو 4 ضلفة","شريف علي حسن",4,60,84,144,144,-19.5,-6,2,"نفس ملاحظة جامبو 2."),
 sl("tango2","تانجو 2 ضلفة","شريف علي حسن",2,10,73,110,107,0,6,1,"عرض الضلفة = (الحلق + 10 مم) ÷ 2."),
 sl("tango4","تانجو 4 ضلفة","شريف علي حسن",4,55,73,106.25,107,11.25,6,2,"قيمة تخصيم الزجاج هنا ناتجة من (الحلق - 370)÷4. مختلفة عن تانجو 2، راجعها."),
 sl("pss2","PS صغير جرار 2 ضلفة","PS",2,0,66,110,110,0,3,1,"عرض الضلفة = الحلق ÷ 2."),
 sl("pss4","PS صغير جرار 4 ضلفة","PS",4,58,65,110,110,0,3,2,""),
 sl("psl2","PS كبير جرار 2 ضلفة","PS",2,-20,95,null,null,0,3,1,"المصدر لم يذكر تخصيم الزجاج. لازم تدخله."),
 sl("psl4","PS كبير جرار 4 ضلفة","PS",4,25,95,null,null,0,3,2,"المصدر لم يذكر تخصيم الزجاج. لازم تدخله."),
 sl("saad2","السعد جرار 2 ضلفة","السعد",2,-195,55,-25,105,100,5,1,"المصدر ذكر طول الرباط مباشرة: (الحلق - 195 مم) ÷ 2، والعادة والسكينة = الارتفاع - 55 مم. هنا عرض الضلفة = طول الرباط."),
 sl("saad4","السعد جرار 4 ضلفة","السعد",4,-340,55,-25,105,null,null,0,"الرباط = (الحلق - 340 مم) ÷ 4. السلك لم يُذكر في المصدر."),
 sl("tango3","تانجو 3 ضلفة","شريف علي حسن",3,null,null,null,null,0,6,1,"قالب — أرقام ٣ ضلفة مش منشورة. أدخل أرقام ورشتك."),
 sl("pss3","PS صغير جرار 3 ضلفة","PS",3,null,null,null,null,0,3,1,"قالب — أدخل أرقام ورشتك."),
 sl("saad3","السعد جرار 3 ضلفة","السعد",3,null,null,null,null,null,null,0,"قالب — أدخل أرقام ورشتك."),
 sl("sharif2","الشريف / تكنال جرار 2 ضلفة","الشريف",2,null,null,null,null,0,4,1,"قالب — أدخل أرقام ورشتك من كتالوج الشريف."),
 sl("sonata2","سوناتا جرار 2 ضلفة","سوناتا",2,null,null,null,null,0,4,1,"قالب — أدخل أرقام ورشتك."),
 sl("elfee2","الفيه جرار 2 ضلفة","الفيه",2,null,null,null,null,0,4,1,"قالب — أدخل أرقام ورشتك."),
 sl("smartia2","ألوميل / سمارتيا معزول 2 ضلفة","ألوميل",2,null,null,null,null,0,4,1,"قالب — نظام معزول. أدخل أرقام ورشتك من كتالوج ألوميل."),
 {id:"psh2",name:"PS مفصلي 2 ضلفة",brand:"PS",kind:"hinged",n:2,fdw:0,fdh:0,a:-47,b:43,railDed:0,gw:null,gh:null,mesh:null,profiles:P("PS مفصلي"),acc:JSON.parse(JSON.stringify(ACC_HG)),note:"المصدر ذكر طريقتين متعارضتين لعرض الضلفة: (الحلق + 5 مم) ÷ 2 من مقاس الحلق الداخلي، أو (الحلق - 47 مم) ÷ 2 من الخارجي. استخدمت الثانية. الارتفاع = الحلق - 43 مم. تخصيم الزجاج غير مذكور.",source:SRC1,verified:false},
 {id:"m14600",name:"ألوميل M14600 سحاب 2 ضلفة",brand:"ألوميل",kind:"sliding",n:2,fdw:0,fdh:0,a:null,b:null,railDed:0,gw:null,gh:null,mesh:null,profiles:P("M14600"),acc:JSON.parse(JSON.stringify(ACC_SL)),note:"قالب فارغ. أرقام التخصيم لازم تتاخد من كتالوج ألوميل أو جدول الورشة.",source:"msquareeg.com يذكر وجود النظام فقط، بدون جدول تخصيمات",verified:false},
 {id:"m9200",name:"ألوميل M9200 سحاب 2 ضلفة",brand:"ألوميل",kind:"sliding",n:2,fdw:0,fdh:0,a:null,b:null,railDed:0,gw:null,gh:null,mesh:null,profiles:P("M9200"),acc:JSON.parse(JSON.stringify(ACC_SL)),note:"قالب فارغ. نفس ملاحظة M14600.",source:"msquareeg.com يذكر وجود النظام فقط",verified:false},
 {id:"m15000",name:"ألوميل M15000 مفصلي ضلفة واحدة",brand:"ألوميل",kind:"hinged",n:1,fdw:0,fdh:0,a:null,b:null,railDed:0,gw:null,gh:null,mesh:null,profiles:P("M15000"),acc:JSON.parse(JSON.stringify(ACC_HG)),note:"قالب فارغ. لازم تدخل الأرقام من الكتالوج.",source:"msquareeg.com يذكر وجود النظام فقط",verified:false}
];
const DEFAULT_COLORS=["أبيض","بني","شمواه","فضي (طبيعي)","أسود","ألوان خشب"];
const DEFAULT_GLASS=["شفاف 6 مم","شفاف 8 مم","مقصب 6 مم","ملون برونز 6 مم","سيكوريت 8 مم","دبل جلاس"];
const DEFAULT_SET={bar:6000,kerf:3,trim:0,unit:"cm"};
const KEY="btaa-cutcalc-v1";

/* ============ الحالة ============ */
let S;
function clone(x){return JSON.parse(JSON.stringify(x))}
function load(){
  let st=null;
  try{st=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  S=st&&st.lib?st:{lib:clone(DEFAULT_LIB),colors:clone(DEFAULT_COLORS),glass:clone(DEFAULT_GLASS),set:clone(DEFAULT_SET),lines:null};
  if(!S.lines)S.lines=[{label:"مثال",sys:"jumbo2",w:1500,h:1200,qty:1,color:"أبيض",glass:"شفاف 6 مم",type:"شباك"}];
  try{DEFAULT_LIB.forEach(d=>{if(!S.lib.some(x=>x.id===d.id))S.lib.push(clone(d))})}catch(e){}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function sysById(id){return S.lib.find(s=>s.id===id)}

/* ============ أدوات ============ */
const U=()=>S.set.unit==="cm"?10:1;
function fmt(mm){if(mm==null||isNaN(mm))return "-";const v=mm/U();return (Math.round(v*10)/10).toString()}
function fmtmm(mm){return (Math.round(mm*10)/10).toString()}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function num(v){if(v===""||v==null)return null;const x=parseFloat(String(v).replace(",","."));return isNaN(x)?null:x}

/* ============ الحساب ============ */
function calcLine(L){
  const sys=sysById(L.sys);const out={L,sys,pieces:[],glass:[],acc:[],warn:[],ded:[]};
  if(!sys){out.warn.push("النظام غير موجود في المكتبة");return out}
  const W=L.w,H=L.h,qty=Math.max(1,L.qty|0);
  if(!(W>0&&H>0)){out.warn.push("اكتب العرض والارتفاع");return out}
  const pr=sys.profiles||{};
  const add=(role,name,len,count,note)=>{if(len==null||!isFinite(len))return;out.pieces.push({role,name:name||role,len,count:count*qty,color:L.color,note:note||"",perUnit:count})};
  // الحلق
  const fl=W-(sys.fdw||0), fh=H-(sys.fdh||0);
  add("حلق أفقي (فوق وتحت)",pr.frameH,fl,2,sys.kind==="hinged"?"قص 45°":"");
  add("حلق رأسي (جنب)",pr.frameV,fh,2,sys.kind==="hinged"?"قص 45°":"");
  out.ded.push(["الحلق (أفقي)",fl,"العرض"+((sys.fdw||0)?" - "+fmtmm(sys.fdw)+" مم":""),2]);
  out.ded.push(["الحلق (رأسي)",fh,"الارتفاع"+((sys.fdh||0)?" - "+fmtmm(sys.fdh)+" مم":""),2]);
  const n=sys.n;
  let sw=null,sh=null;
  if(sys.a==null||sys.b==null){out.warn.push("تخصيمات الضلفة غير مُدخلة لهذا النظام، تم حساب الحلق فقط. افتح المكتبة وأدخل الأرقام.")}
  else{
    sw=(W+sys.a)/n; sh=H-sys.b;
    if(sw<=0||sh<=0){out.warn.push("مقاس الضلفة سالب أو صفر. راجع المقاس أو التخصيم.");sw=null;sh=null}
  }
  if(sw!=null){
    const rl=sw-(sys.railDed||0);
    const t=sys.kind==="hinged"?"قص 45°":"";
    add("رباط الضلفة (فوق وتحت)",pr.rail,rl,2*n,t);
    if(sys.kind==="hinged"){add("جنب الضلفة (رأسي)",pr.sakina||pr.adda,sh-(sys.sakinaDed||0),2*n,t)}
    else{add("عادة (تقابل)",pr.adda,sh-(sys.addaDed||0),n,"");add("سكينة (جنب)",pr.sakina,sh-(sys.sakinaDed||0),n,"")}
    out.ded.push(["عرض الضلفة",sw,"(العرض "+(sys.a>=0?"+ ":"- ")+fmtmm(Math.abs(sys.a))+" مم) ÷ "+n,n]);
    out.ded.push(["ارتفاع الضلفة",sh,"الارتفاع - "+fmtmm(sys.b)+" مم",n]);
    if(sys.railDed)out.ded.push(["طول الرباط",rl,"عرض الضلفة - "+fmtmm(sys.railDed)+" مم",2*n]);
    const thm=(String(L.glass||"").match(/(\d+(?:\.\d+)?)/)||[])[1];
    const gdw=(thm&&sys["glassDedW"+thm]!=null)?sys["glassDedW"+thm]:sys.gw;
    const gdh=(thm&&sys["glassDedH"+thm]!=null)?sys["glassDedH"+thm]:sys.gh;
    if(gdw==null||gdh==null){out.warn.push("تخصيم الزجاج غير مُدخل لهذا النظام، لا يوجد مقاس زجاج.")}
    else{
      const gW=sw-gdw,gH=sh-gdh;
      if(gW<=0||gH<=0)out.warn.push("مقاس الزجاج سالب. راجع التخصيم.");
      else{out.glass.push({w:gW,h:gH,count:n*qty,type:L.glass});
        out.ded.push(["عرض الزجاج",gW,"عرض الضلفة "+(gdw>=0?"- ":"+ ")+fmtmm(Math.abs(gdw))+" مم"+(thm&&sys["glassDedW"+thm]!=null?" (سمك "+thm+" مم)":""),n]);
        out.ded.push(["ارتفاع الزجاج",gH,"ارتفاع الضلفة - "+fmtmm(gdh)+" مم",n])}
    }
    if(sys.mesh&&sys.mesh.qty>0){
      const mW=sw+sys.mesh.e,mH=sh+sys.mesh.f,mq=sys.mesh.qty;
      add("رباط السلك",pr.meshRail,mW,2*mq,"");
      add("جنب السلك",pr.meshStile,mH,2*mq,"");
      out.ded.push(["عرض ضلفة السلك",mW,"عرض الضلفة "+(sys.mesh.e>=0?"+ ":"- ")+fmtmm(Math.abs(sys.mesh.e))+" مم",mq]);
      out.ded.push(["ارتفاع ضلفة السلك",mH,"ارتفاع الضلفة "+(sys.mesh.f>=0?"+ ":"- ")+fmtmm(Math.abs(sys.mesh.f))+" مم",mq]);
    }
    if(sys.mid&&sys.mid!=null){}
  }
  (sys.acc||[]).forEach(a=>{const c=(a.perUnit||0)+(a.perSash||0)*n;if(c>0)out.acc.push({name:a.name,count:c*qty})});
  if(!sys.verified)out.warn.push("هذا النظام لم يتم تأكيده مع جداولكم. الأرقام افتراضية.");
  return out;
}

function optimise(lens,barLen,kerf,trim){
  const cap=barLen-2*trim;
  const items=lens.slice().sort((a,b)=>b-a);
  const over=items.filter(x=>x>cap);
  const ok=items.filter(x=>x<=cap);
  const run=(mode)=>{
    const bars=[];
    for(const x of ok){
      let best=-1,bestLeft=1e9;
      for(let i=0;i<bars.length;i++){
        const need=x+kerf;const left=cap-bars[i].used-need;
        if(left>=-1e-9){
          if(mode==="ff"){best=i;break}
          if(left<bestLeft){bestLeft=left;best=i}
        }
      }
      if(best<0)bars.push({cuts:[x],used:x+kerf});
      else{bars[best].cuts.push(x);bars[best].used+=x+kerf}
    }
    return bars;
  };
  const A=run("ff"),B=run("bf");
  const bars=B.length<A.length?B:A;
  bars.forEach(b=>{b.rest=barLen-b.cuts.reduce((s,x)=>s+x,0)-2*trim-b.cuts.length*kerf;});
  return {bars,over};
}

function calcAll(){
  const res=S.lines.map(calcLine);
  // تجميع القطع حسب القطاع + اللون
  const groups={};
  res.forEach(r=>r.pieces.forEach(p=>{
    const k=p.name+"||"+p.color;
    (groups[k]=groups[k]||{name:p.name,color:p.color,items:{}});
    const key=p.len.toFixed(2)+"|"+p.note;
    const it=groups[k].items[key]=groups[k].items[key]||{len:p.len,count:0,note:p.note,where:[]};
    it.count+=p.count;
    if(!it.where.includes(r.L.label||"")&&r.L.label)it.where.push(r.L.label);
  }));
  const prof=Object.values(groups).map(g=>{
    const items=Object.values(g.items).sort((a,b)=>b.len-a.len);
    const lens=[];items.forEach(i=>{for(let c=0;c<i.count;c++)lens.push(i.len)});
    const opt=optimise(lens,S.set.bar,S.set.kerf,S.set.trim);
    const total=lens.reduce((s,x)=>s+x,0);
    const bought=opt.bars.length*S.set.bar;
    return {name:g.name,color:g.color,items,lens,opt,total,bought};
  }).sort((a,b)=>(a.name+a.color).localeCompare(b.name+b.color,"ar"));
  // الزجاج
  const gl={};
  res.forEach(r=>r.glass.forEach(g=>{
    const t=g.type||"-";(gl[t]=gl[t]||{});
    const k=g.w.toFixed(1)+"x"+g.h.toFixed(1);
    const e=gl[t][k]=gl[t][k]||{w:g.w,h:g.h,count:0};e.count+=g.count;
  }));
  const acc={};
  res.forEach(r=>r.acc.forEach(a=>{acc[a.name]=(acc[a.name]||0)+a.count}));
  return {res,prof,gl,acc};
}

/* ============ الواجهة: الحساب ============ */
function sysOptions(sel){
  const groups={};S.lib.forEach(s=>{(groups[s.brand||"أخرى"]=groups[s.brand||"أخرى"]||[]).push(s)});
  return Object.keys(groups).map(b=>`<optgroup label="${esc(b)}">`+groups[b].map(s=>`<option value="${esc(s.id)}"${s.id===sel?" selected":""}>${esc(s.name)}${s.verified?"":" (غير مؤكد)"}</option>`).join("")+"</optgroup>").join("");
}
function renderLines(){
  const el=document.getElementById("lines");
  const u=S.set.unit;
  el.innerHTML=S.lines.map((L,i)=>`
  <div class="line" data-i="${i}">
   <div class="top"><span>#${i+1}</span><span><button class="b sec sm" data-act="dup">نسخ</button> <button class="b red sm" data-act="del">حذف</button></span></div>
   <div class="grid">
    <div><label>اسم / مكان</label><input data-f="label" value="${esc(L.label||"")}" placeholder="مثال: صالة"></div>
    <div><label>النوع</label><select data-f="type"><option${L.type==="شباك"?" selected":""}>شباك</option><option${L.type==="باب"?" selected":""}>باب</option></select></div>
    <div style="grid-column:span 2"><label>النظام (القطاع)</label><select data-f="sys">${sysOptions(L.sys)}</select></div>
    <div><label>العرض (${u==="cm"?"سم":"مم"})</label><input data-f="w" inputmode="decimal" value="${L.w?L.w/U():""}"></div>
    <div><label>الارتفاع (${u==="cm"?"سم":"مم"})</label><input data-f="h" inputmode="decimal" value="${L.h?L.h/U():""}"></div>
    <div><label>العدد</label><input data-f="qty" inputmode="numeric" value="${L.qty}"></div>
    <div><label>اللون</label><select data-f="color">${S.colors.map(c=>`<option${c===L.color?" selected":""}>${esc(c)}</option>`).join("")}</select></div>
    <div><label>الزجاج</label><select data-f="glass">${S.glass.map(c=>`<option${c===L.glass?" selected":""}>${esc(c)}</option>`).join("")}</select></div>
   </div></div>`).join("")||`<p class="mut">مفيش طلبات. اضغط "+ شباك / باب".</p>`;
}
function renderResults(){
  const el=document.getElementById("results");
  const vb=document.getElementById("verifyBanner");
  const A=calcAll();
  const unv=[...new Set(A.res.filter(r=>r.sys&&!r.sys.verified).map(r=>r.sys.name))];
  vb.innerHTML=unv.length?`<div class="banner warn"><b>تنبيه:</b> أرقام التخصيم دي افتراضية من مصادر عامة على الإنترنت ولم يتم مطابقتها مع جداولكم. لا تقطع منها فعليًا قبل ما تتأكد من كل نظام من "مكتبة القطاعات" وتعلّم عليه "تم التأكد". الأنظمة غير المؤكدة هنا: ${esc(unv.join("، "))}</div>`:(A.res.length?`<div class="banner ok">كل الأنظمة المستخدمة معلّمة "تم التأكد" من جداولكم.</div>`:"");
  if(!A.res.length){el.innerHTML="";return}
  let h="";
  // تخصيمات كل شباك
  A.res.forEach((r,i)=>{
    h+=`<div class="card"><h2>#${i+1} ${esc(r.L.label||"")} ${esc(r.L.type)} - ${r.sys?esc(r.sys.name):"?"} <span class="mut">${fmt(r.L.w)} × ${fmt(r.L.h)} ${S.set.unit==="cm"?"سم":"مم"} × ${r.L.qty}</span></h2>`;
    r.warn.forEach(w=>{h+=`<div class="banner ${/لم يتم تأكيده/.test(w)?"warn":"bad"}">${esc(w)}</div>`});
    if(r.ded.length){
      h+=`<div class="scroll"><table><tr><th>البند</th><th class="n">المقاس (${S.set.unit==="cm"?"سم":"مم"})</th><th>طريقة الحساب</th><th class="n">العدد للوحدة</th></tr>`+
      r.ded.map(d=>`<tr><td>${esc(d[0])}</td><td class="n"><b>${fmt(d[1])}</b></td><td class="mut">${esc(d[2])}</td><td class="n">${d[3]}</td></tr>`).join("")+`</table></div>`;
    }
    h+=`</div>`;
  });
  // قائمة القص وتحسين الأعواد
  h+=`<div class="card"><h2>قائمة القص وتحسين الأعواد (عود ${fmt(S.set.bar)} ${S.set.unit==="cm"?"سم":"مم"})</h2><p class="mut">سُمك المنشار ${S.set.kerf} مم لكل قطعة${S.set.trim?`، وتشطيب ${S.set.trim} مم من كل طرف`:""}. القطع المفصلي مكتوب مقاسها كطول من الخارج (القص 45°).</p>`;
  let totBars=0,totWaste=0,totBought=0;
  if(!A.prof.length)h+=`<p class="mut">لا توجد قطع.</p>`;
  A.prof.forEach(p=>{
    const nb=p.opt.bars.length;const waste=p.bought-p.total;
    totBars+=nb;totBought+=p.bought;totWaste+=waste;
    h+=`<h3>${esc(p.name)} <span class="tag">${esc(p.color)}</span></h3>`;
    if(p.opt.over.length)h+=`<div class="banner bad">فيه قطع أطول من العود (${p.opt.over.map(fmt).join("، ")}). لا يمكن تقطيعها من عود واحد.</div>`;
    h+=`<div class="scroll"><table><tr><th class="n">الطول</th><th class="n">العدد</th><th>ملاحظة</th><th>لمين</th></tr>`+
     p.items.map(i=>`<tr><td class="n"><b>${fmt(i.len)}</b></td><td class="n">${i.count}</td><td>${esc(i.note)}</td><td class="mut">${esc(i.where.join("، "))}</td></tr>`).join("")+`</table></div>`;
    h+=`<div class="kv"><div>عدد الأعواد<b>${nb}</b></div><div>إجمالي القطع<b>${fmt(p.total)}</b></div><div>الهالك<b>${p.bought?(waste/p.bought*100).toFixed(1):0}%</b></div></div>`;
    p.opt.bars.forEach((b,bi)=>{
      const used=S.set.bar;
      const segs=b.cuts.map(c=>`<i style="width:${c/used*100}%" title="${fmt(c)}"></i>`).join("");
      h+=`<div class="mut">عود ${bi+1}: ${b.cuts.map(fmt).join(" + ")} ← باقي ${fmt(b.rest)}</div><div class="bar">${segs}<b style="flex:1"></b></div>`;
    });
  });
  if(A.prof.length)h+=`<div class="banner ok" style="margin-top:10px">إجمالي الأعواد: <b>${totBars}</b> | هالك كلي تقريبي: <b>${totBought?(totWaste/totBought*100).toFixed(1):0}%</b></div>`;
  h+=`</div>`;
  // الزجاج
  h+=`<div class="card"><h2>مقاسات الزجاج</h2>`;
  const types=Object.keys(A.gl);
  if(!types.length)h+=`<p class="mut">لا يوجد مقاسات زجاج (تأكد من تخصيم الزجاج في المكتبة).</p>`;
  types.forEach(t=>{
    const rows=Object.values(A.gl[t]).sort((a,b)=>b.w*b.h-a.w*a.h);
    let area=0;
    h+=`<h3>${esc(t)}</h3><div class="scroll"><table><tr><th class="n">العرض</th><th class="n">الارتفاع</th><th class="n">العدد</th><th class="n">م²</th></tr>`+rows.map(g=>{const a=g.w*g.h*g.count/1e6;area+=a;return `<tr><td class="n"><b>${fmt(g.w)}</b></td><td class="n"><b>${fmt(g.h)}</b></td><td class="n">${g.count}</td><td class="n">${a.toFixed(2)}</td></tr>`}).join("")+`</table></div><div class="mut">إجمالي المساحة ${area.toFixed(2)} م²</div>`;
  });
  h+=`</div>`;
  // الإكسسوار
  h+=`<div class="card"><h2>الإكسسوارات</h2>`;
  const ak=Object.keys(A.acc);
  h+=ak.length?`<table><tr><th>الصنف</th><th class="n">العدد</th></tr>`+ak.map(k=>`<tr><td>${esc(k)}</td><td class="n"><b>${A.acc[k]}</b></td></tr>`).join("")+`</table><p class="mut">قائمة الإكسسوار الافتراضية بسيطة. عدّلها لكل نظام من المكتبة.</p>`:`<p class="mut">لا يوجد.</p>`;
  h+=`</div>`;
  el.innerHTML=h;
}
function refresh(){save();renderResults()}

/* ============ المكتبة ============ */
let libSel=null;
function nf(v){return v==null?"":v}
function renderLib(){
  const el=document.getElementById("t-lib");
  if(!libSel||!sysById(libSel))libSel=S.lib[0]&&S.lib[0].id;
  const s=sysById(libSel);
  let h=`<div class="banner warn">كل الأرقام هنا بالمللي. الخانة الفاضية معناها "غير معروف". الأنظمة الافتراضية مصدرها مواقع عامة (غير رسمية) وقد تحتوي أخطاء. بعد ما تطابقها مع جدول الورشة علّم "تم التأكد".</div>
  <div class="card"><div class="row"><div style="flex:1;min-width:200px"><label>النظام</label><select id="libSel">${S.lib.map(x=>`<option value="${esc(x.id)}"${x.id===libSel?" selected":""}>${esc(x.brand)} - ${esc(x.name)}${x.verified?" ✓":""}</option>`).join("")}</select></div>
  <button class="b" id="libNew">+ نظام جديد</button><button class="b sec" id="libDup">نسخ</button><button class="b red" id="libDel">حذف</button></div></div>`;
  if(s){
    const f=(k,l,hint)=>`<div><label>${l}</label><input data-k="${k}" inputmode="decimal" value="${nf(s[k])}" placeholder="غير معروف">${hint?`<div class="mut">${hint}</div>`:""}</div>`;
    const p=(k,l)=>`<div><label>${l}</label><input data-p="${k}" value="${esc(s.profiles[k]||"")}"></div>`;
    h+=`<div class="card"><h2>${esc(s.name)} <span class="tag ${s.verified?"v":"u"}">${s.verified?"مؤكد":"غير مؤكد"}</span></h2>
    <div class="grid"><div><label>الاسم</label><input data-s="name" value="${esc(s.name)}"></div><div><label>الماركة / الشركة</label><input data-s="brand" value="${esc(s.brand)}"></div>
    <div><label>النوع</label><select data-s="kind"><option value="sliding"${s.kind==="sliding"?" selected":""}>جرار</option><option value="hinged"${s.kind==="hinged"?" selected":""}>مفصلي</option></select></div>
    <div><label>عدد الضلف</label><input data-k="n" inputmode="numeric" value="${s.n}"></div></div>
    <label style="margin-top:8px"><input type="checkbox" id="libVer" ${s.verified?"checked":""}> تم التأكد من الأرقام دي مع جداول الورشة</label>
    <h3>الحلق</h3><div class="grid">${f("fdw","تخصيم طول الحلق الأفقي","الطول = العرض - القيمة (غالبًا 0)")}${f("fdh","تخصيم طول الحلق الرأسي","الطول = الارتفاع - القيمة (غالبًا 0)")}</div>
    <h3>الضلفة</h3><div class="grid">${f("a","إضافة/خصم العرض","عرض الضلفة = (العرض + القيمة) ÷ عدد الضلف. اكتب سالب للخصم.")}${f("b","تخصيم الارتفاع","ارتفاع الضلفة = الارتفاع - القيمة")}${f("railDed","تخصيم طول الرباط من عرض الضلفة","الافتراضي 0")}</div>
    <h3>الزجاج</h3><div class="grid">${f("gw","تخصيم عرض الزجاج من الضلفة","عرض الزجاج = عرض الضلفة - القيمة (سالب لو الزجاج أعرض)")}${f("gh","تخصيم ارتفاع الزجاج من الضلفة","")}</div>
    <h3>السلك (اختياري)</h3><div class="grid"><div><label>عدد ضلف السلك</label><input data-m="qty" inputmode="numeric" value="${s.mesh?s.mesh.qty:0}"></div><div><label>عرض السلك = عرض الضلفة +</label><input data-m="e" inputmode="decimal" value="${s.mesh?s.mesh.e:0}"></div><div><label>ارتفاع السلك = ارتفاع الضلفة +</label><input data-m="f" inputmode="decimal" value="${s.mesh?s.mesh.f:0}"></div></div>
    <h3>أطوال العادة والسكينة</h3><p class="mut">لو طولهم مختلف عن ارتفاع الضلفة. سيبها 0 لو نفس المقاس.</p>
    <div class="grid">${f("addaDed","تخصيم طول العادة من ارتفاع الضلفة","الطول = ارتفاع الضلفة - القيمة")}${f("sakinaDed","تخصيم طول السكينة / جنب الضلفة","الطول = ارتفاع الضلفة - القيمة")}</div>
    <h3>تخصيم الزجاج حسب سُمك الزجاج</h3><p class="mut">لو فاضي، الأداة تستخدم تخصيم الزجاج العام اللي فوق. اكتب بالسالب لو الزجاج أعرض من الضلفة.</p>
    <div class="grid">${f("glassDedW4","سُمك 4 مم - خصم العرض","")}${f("glassDedH4","سُمك 4 مم - خصم الارتفاع","")}${f("glassDedW6","سُمك 6 مم - خصم العرض","")}${f("glassDedH6","سُمك 6 مم - خصم الارتفاع","")}${f("glassDedW8","سُمك 8 مم - خصم العرض","")}${f("glassDedH8","سُمك 8 مم - خصم الارتفاع","")}${f("glassDedW10","سُمك 10 مم - خصم العرض","")}${f("glassDedH10","سُمك 10 مم - خصم الارتفاع","")}</div>
    <h3>المفصلي</h3><div class="grid">${f("hingePerLeaf","عدد المفصلات لكل ضلفة","")}${f("hingeFixed","تخصيم الضلفة الثابتة (مم)","0 لو مفيش ثابت")}<div><label>بتقيس الفتحة من</label><select data-s="hingeFace"><option value="outside"${s.hingeFace!=="inside"?" selected":""}>الحلق الخارجي</option><option value="inside"${s.hingeFace==="inside"?" selected":""}>الحلق الداخلي</option></select></div><div><label>الفانلايت</label><select data-s="fanlight"><option value="no"${s.fanlight!=="yes"?" selected":""}>مفيش</option><option value="yes"${s.fanlight==="yes"?" selected":""}>فيه فانلايت</option></select></div></div>
    <h3>العود والوزن</h3><div class="grid">${f("barLen","طول العود لهذا النظام (مم)","فاضي = من الإعدادات")}${f("kgPerM","وزن المتر (كجم/م)","لحساب وزن القطاعات")}</div>
    <h3>أسماء / أكواد القطاعات</h3><p class="mut">اكتب اسم أو كود القطاع زي ما هو عندكم في المخزن. القطاعات بنفس الاسم واللون بتتجمع في نفس الأعواد.</p>
    <div class="grid">${p("frameH","حلق أفقي")}${p("frameV","حلق رأسي")}${p("rail","رباط الضلفة")}${p("adda","عادة (التقابل)")}${p("sakina","سكينة / جنب الضلفة")}${p("meshRail","رباط السلك")}${p("meshStile","جنب السلك")}</div>
    <h3>الإكسسوارات</h3><div id="accList">${s.acc.map((a,i)=>`<div class="row" style="margin-bottom:6px" data-ai="${i}"><div style="flex:2;min-width:140px"><input data-an="name" value="${esc(a.name)}"></div><div style="width:100px"><label>لكل ضلفة</label><input data-an="perSash" inputmode="decimal" value="${a.perSash||0}"></div><div style="width:100px"><label>لكل وحدة</label><input data-an="perUnit" inputmode="decimal" value="${a.perUnit||0}"></div><button class="b red sm" data-adel="${i}">حذف</button></div>`).join("")}</div><button class="b sec sm" id="accAdd">+ صنف</button>
    <h3>ملاحظات والمصدر</h3><textarea data-s="note" rows="3">${esc(s.note)}</textarea><div class="mut" style="margin-top:4px">المصدر: ${esc(s.source)}</div></div>`;
  }
  h+=`<div class="card"><h2>نسخة احتياطية ومشاركة بين الفريق</h2><p class="mut">البيانات محفوظة على نفس الجهاز والمتصفح فقط. علشان تنقلها لجهاز تاني أو للفريق: صدّر ملف، وافتحه على الجهاز التاني بـ "استيراد".</p>
  <div class="row"><button class="b" id="exp">تصدير (نسخ النص)</button><button class="b sec" id="imp">استيراد من النص</button><button class="b red" id="rst">رجوع للافتراضي</button></div>
  <textarea id="ioBox" rows="5" placeholder="النص هنا" style="margin-top:8px;direction:ltr"></textarea><div id="ioMsg" class="mut"></div></div>`;
  el.innerHTML=h;
}

/* ============ الإعدادات ============ */
function renderSet(){
  document.getElementById("t-set").innerHTML=`<div class="card"><h2>الإعدادات</h2><div class="grid">
  <div><label>وحدة الإدخال والعرض</label><select id="setUnit"><option value="cm"${S.set.unit==="cm"?" selected":""}>سنتيمتر</option><option value="mm"${S.set.unit==="mm"?" selected":""}>مللي</option></select></div>
  <div><label>طول العود (مم)</label><input id="setBar" inputmode="numeric" value="${S.set.bar}"></div>
  <div><label>سُمك المنشار لكل قطعة (مم)</label><input id="setKerf" inputmode="decimal" value="${S.set.kerf}"></div>
  <div><label>تشطيب من كل طرف (مم)</label><input id="setTrim" inputmode="decimal" value="${S.set.trim}"></div></div></div>
  <div class="card"><h2>الألوان</h2><textarea id="setColors" rows="4">${esc(S.colors.join("\n"))}</textarea><div class="mut">سطر لكل لون.</div></div>
  <div class="card"><h2>أنواع الزجاج</h2><textarea id="setGlass" rows="4">${esc(S.glass.join("\n"))}</textarea><div class="mut">سطر لكل نوع.</div></div>`;
}

/* ============ المطلوب ============ */
function renderNeed(){
  document.getElementById("t-need").innerHTML=`<div class="card"><h2>المطلوب علشان نخلّص الأرقام</h2>
  <p>التخصيمات بتختلف من شركة لشركة ومن موديل لموديل، وحتى المصادر العامة بتتعارض مع بعض. علشان الأداة تبقى دقيقة 100% للورشة، ابعت الآتي:</p>
  <ol class="need">
  <li><b>قايمة الأنظمة اللي بتشتغل بيها بالظبط</b> (الشركة والموديل، مثلا: جامبو 100، تانجو 60، سوناتا 45، PS 4800، ألوميل M14600 ...) ومين الأكتر استخدامًا.</li>
  <li><b>جدول التخصيمات لكل نظام</b> (صورة من الكتالوج أو من كراسة الورشة، أو اكتبها): لكل نظام ولكل عدد ضلف (2 / 3 / 4):
   <ul><li>عرض الضلفة بالنسبة لعرض الحلق (قسمة كام وإضافة أو خصم كام)</li><li>ارتفاع الضلفة (الخصم من الارتفاع)</li><li>طول الرباط والعادة والسكينة لو مختلفة عن مقاس الضلفة</li><li>تخصيم الزجاج (عرض وارتفاع) لكل سمك زجاج</li><li>تخصيم ضلفة السلك</li><li>تخصيم الحلق لو بتقيس من الداخل مش من الخارج</li></ul></li>
  <li><b>كود أو اسم كل قطاع في النظام</b> (حلق، رباط، عادة، سكينة، سلك، زوايا، وسط) وطول العود عندكم (6 متر؟) ووزن المتر لو عايزين حساب الوزن.</li>
  <li><b>تخصيمات المفصلي</b> بالظبط: بتقيس الفتحة من الحلق الخارجي ولا الداخلي؟ ودرفة واحدة / اتنين / مع ثابت أو فانلايت.</li>
  <li><b>قايمة الإكسسوار لكل نظام</b> (عجل، كالون، مفصلات، يد، حشو، كاوتش... وعدد كل صنف لكل ضلفة).</li>
  <li><b>القواعد الخاصة بالورشة:</b> سُمك المنشار الفعلي، هل بتشطّب أطراف العود، والألوان وأنواع الزجاج اللي بتستخدموها.</li>
  <li><b>مثال محسوب بإيدكم</b> لشباك واحد من كل نظام (المقاس والقطع والزجاج). هنراجع بيه إن الأداة بتطلّع نفس أرقامكم قبل ما الفريق يعتمد عليها.</li>
  </ol>
  <p class="mut">بعد ما تبعتهم هنحطهم في المكتبة ونعلّم الأنظمة "تم التأكد".</p></div>
  <div class="card"><h2>المصادر العامة اللي اتاخدت منها الأرقام الافتراضية</h2><ul class="mut">
  <li>alumital.org - تخصيمات قطاعات الألوميتال (جامبو، تانجو، PS، السعد)، منشور 2017.</li>
  <li>msquareeg.com - دليل أنظمة ألوميل (للأسماء فقط، بدون جدول تخصيمات).</li>
  <li>amittalegypt.com - تعريف الأنظمة المنتشرة في السوق المصري (شريف علي حسن: تانجو، جامبو، سوناتا).</li></ul>
  <p class="mut">المصادر دي مواقع عامة غير رسمية. اعتبر كل رقم منها غير مؤكد.</p></div>`;
}

/* ============ الأحداث ============ */
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.matches("nav button")){
    document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b===t));
    ["cust","calc","sheets","bars","ded","cat","prof","acc","kit","lib","mine","price","set","need"].forEach(k=>{const el=document.getElementById("t-"+k);if(el)el.classList.toggle("hide",k!==t.dataset.t)});
    if(t.dataset.t==="cust")renderCust();if(t.dataset.t==="cat")renderCat();if(t.dataset.t==="prof")renderProf();if(t.dataset.t==="acc")renderAcc();if(t.dataset.t==="kit")renderKit();if(t.dataset.t==="lib")renderLib();if(t.dataset.t==="mine")renderMine();if(t.dataset.t==="price")renderPrice();if(t.dataset.t==="set")renderSet();if(t.dataset.t==="need")renderNeed();
    if(t.dataset.t==="calc"){renderLines();renderResults()}
    if(window.__renderTab)window.__renderTab(t.dataset.t);
    return}
  if(t.id==="addLine"){const last=S.lines[S.lines.length-1]||{};S.lines.push({label:"",sys:last.sys||S.lib[0].id,w:0,h:0,qty:1,color:last.color||S.colors[0],glass:last.glass||S.glass[0],type:last.type||"شباك"});save();renderLines();renderResults();return}
  if(t.id==="clearLines"){if(confirm("مسح كل الطلبات؟")){S.lines=[];save();renderLines();renderResults()}return}
  if(t.id==="printBtn"){window.print();return}
  const ln=t.closest(".line");
  if(ln&&t.dataset.act){const i=+ln.dataset.i;if(t.dataset.act==="del")S.lines.splice(i,1);else S.lines.splice(i+1,0,clone(S.lines[i]));save();renderLines();renderResults();return}
  const s=sysById(libSel);
  if(t.id==="libNew"){const id="c"+Date.now();S.lib.push({id,name:"نظام جديد",brand:"أخرى",kind:"sliding",n:2,fdw:0,fdh:0,a:null,b:null,railDed:0,gw:null,gh:null,mesh:null,profiles:P("جديد"),acc:clone(ACC_SL),note:"",source:"أدخلته الورشة",verified:false});libSel=id;save();renderLib();return}
  if(t.id==="libDup"&&s){const c=clone(s);c.id="c"+Date.now();c.name=s.name+" (نسخة)";c.verified=false;S.lib.push(c);libSel=c.id;save();renderLib();return}
  if(t.id==="libDel"&&s){if(confirm("حذف النظام ده؟")){S.lib=S.lib.filter(x=>x.id!==s.id);S.lines.forEach(l=>{if(l.sys===s.id)l.sys=S.lib[0]&&S.lib[0].id});libSel=null;save();renderLib()}return}
  if(t.id==="accAdd"&&s){s.acc.push({name:"صنف جديد",perSash:0,perUnit:1});save();renderLib();return}
  if(t.dataset&&t.dataset.adel!=null&&s){s.acc.splice(+t.dataset.adel,1);save();renderLib();return}
  if(t.id==="exp"){const box=document.getElementById("ioBox");box.value=JSON.stringify({lib:S.lib,colors:S.colors,glass:S.glass,set:S.set});box.select();try{document.execCommand("copy");document.getElementById("ioMsg").textContent="تم النسخ. الصقه في واتساب أو ملاحظة."}catch(x){document.getElementById("ioMsg").textContent="انسخ النص يدويًا."}return}
  if(t.id==="imp"){try{const d=JSON.parse(document.getElementById("ioBox").value);if(!d.lib)throw 0;S.lib=d.lib;S.colors=d.colors||S.colors;S.glass=d.glass||S.glass;S.set=d.set||S.set;S.lines.forEach(l=>{if(!sysById(l.sys))l.sys=S.lib[0].id});libSel=null;save();renderLib();document.getElementById("ioMsg").textContent="تم الاستيراد."}catch(x){document.getElementById("ioMsg").textContent="النص غير صالح."}return}
  if(t.id==="rst"){if(confirm("الرجوع للأنظمة الافتراضية؟ تعديلاتكم هتتمسح.")){S.lib=clone(DEFAULT_LIB);libSel=null;S.lines.forEach(l=>{if(!sysById(l.sys))l.sys=S.lib[0].id});save();renderLib()}return}
});
document.addEventListener("input",e=>{
  const t=e.target;
  const ln=t.closest(".line");
  if(ln&&t.dataset.f){
    const L=S.lines[+ln.dataset.i],f=t.dataset.f;
    if(f==="w"||f==="h"){const v=num(t.value);L[f]=v==null?0:v*U()}
    else if(f==="qty"){L.qty=Math.max(1,parseInt(t.value)||1)}
    else L[f]=t.value;
    refresh();return}
  if(t.id==="libSel"){libSel=t.value;renderLib();return}
  if(t.id==="libVer"){const s=sysById(libSel);s.verified=t.checked;save();renderLib();return}
  const s=sysById(libSel);
  if(s&&document.getElementById("t-lib").contains(t)){
    if(t.dataset.k){const k=t.dataset.k;const v=num(t.value);s[k]=(k==="n")?Math.max(1,v|0||1):(v);if(k==="railDed"||k==="fdw"||k==="fdh"){s[k]=v==null?0:v}save()}
    else if(t.dataset.p){s.profiles[t.dataset.p]=t.value;save()}
    else if(t.dataset.s){s[t.dataset.s]=t.value;save()}
    else if(t.dataset.m){s.mesh=s.mesh||{e:0,f:0,qty:0};s.mesh[t.dataset.m]=num(t.value)||0;save()}
    else if(t.dataset.an){const i=+t.closest("[data-ai]").dataset.ai;const k=t.dataset.an;s.acc[i][k]=k==="name"?t.value:(num(t.value)||0);save()}
    if(s.verified){/* تعديل بعد التأكيد: يبقى مؤكد */}
    return}
  if(t.id==="setUnit"){S.set.unit=t.value;save();return}
  if(t.id==="setBar"){S.set.bar=num(t.value)||6000;save();return}
  if(t.id==="setKerf"){S.set.kerf=num(t.value)||0;save();return}
  if(t.id==="setTrim"){S.set.trim=num(t.value)||0;save();return}
  if(t.id==="setColors"){S.colors=t.value.split("\n").map(x=>x.trim()).filter(Boolean);save();return}
  if(t.id==="setGlass"){S.glass=t.value.split("\n").map(x=>x.trim()).filter(Boolean);save();return}
});
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.closest(".line")&&t.dataset.f==="sys"){refresh()}
  if(t.dataset&&t.dataset.s==="name"||t.dataset.s==="brand"||t.dataset.s==="kind"||t.dataset.k==="n"){if(document.getElementById("t-lib").contains(t))renderLib()}
});

load();renderLines();renderResults();

/* ============ حسابات فريق الورشة (محلية على الجهاز) ============ */
const LU_KEY="btaa-users-v1";
function luList(){try{const a=JSON.parse(localStorage.getItem(LU_KEY)||"[]");return Array.isArray(a)?a:[]}catch(e){return []}}
function luSave(a){try{localStorage.setItem(LU_KEY,JSON.stringify(a))}catch(e){}}
function luFind(u){u=String(u||"").toLowerCase();const a=luList();for(let i=0;i<a.length;i++){if(a[i].u===u)return a[i]}return null}
function userH(name){const r=USERS.find(x=>x.u===name)||luFind(name);return r?r.h:""}
/* ============ تسجيل الدخول (على مستوى الصفحة فقط، بدون سيرفر) ============ */
const USERS=[{u:"wael",salt:"44b3d3c3dfc60721",h:"d961ef8fd3159e1cf6ebb44144c0d139db7ee57d825c740cbca58d5010742555"},{u:"admin",salt:"ba3f1384601b94e5",h:"da9fed40b1615cf28d4dc04154e7438486941076cea2c41a3c7933f2f1c19621"}];
async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,"0")).join("")}
function unlock(name){document.body.classList.remove("gating");document.body.classList.add("workshop");document.getElementById("whoName").textContent=name;const cb=document.querySelector('[data-t="calc"]');if(cb)cb.click();try{localStorage.setItem("btaa-cutcalc-auth",JSON.stringify({u:name,h:userH(name)}))}catch(e){}}
function lock(){try{localStorage.removeItem("btaa-cutcalc-auth")}catch(e){}document.body.classList.remove("workshop");document.getElementById("gp").value="";document.getElementById("gerr").textContent="";const cb=document.querySelector('[data-t="cust"]');if(cb)cb.click();try{const a=document.querySelector('[data-t="calc"]');if(a)a.classList.remove("on")}catch(e){}}
document.getElementById("gform").addEventListener("submit",async e=>{
  e.preventDefault();
  const u=document.getElementById("gu").value.trim().toLowerCase(),p=document.getElementById("gp").value;
  const rec=USERS.find(x=>x.u===u)||luFind(u);
  let ok=false;
  try{if(rec)ok=(await sha(rec.salt+":"+u+":"+p))===rec.h}catch(x){document.getElementById("gerr").textContent="المتصفح لا يدعم تسجيل الدخول. افتح الرابط من متصفح حديث.";return}
  if(ok){document.getElementById("gerr").textContent="";unlock(u)}else document.getElementById("gerr").textContent="اسم المستخدم أو كلمة المرور غير صحيحة.";
});
document.getElementById("logout").addEventListener("click",lock);
try{const a=JSON.parse(localStorage.getItem("btaa-cutcalc-auth"));const r=a&&(USERS.find(x=>x.u===a.u&&x.h===a.h)||(luFind(a.u)&&luFind(a.u).h===a.h?luFind(a.u):null));if(r)unlock(r.u)}catch(e){}
;
/* ================= الألواح والأعواد ================= */
const SHEET_CAT=[
 {id:"fiber122",cat:"فيبر",name:"لوح فيبر جلاس",w:1220,h:2440,th:"1.5 – 4 مم",src:"مقاس شائع في السوق"},
 {id:"fiber100",cat:"فيبر",name:"لوح فيبر جلاس (صغير)",w:1000,h:2000,th:"1.5 – 3 مم",src:"مقاس شائع في السوق"},
 {id:"hpl122",cat:"HPL",name:"لوح HPL / فورمايكا",w:1220,h:2440,th:"4 – 6 مم",src:"قوائم موردين مصريين"},
 {id:"hpl305",cat:"HPL",name:"لوح HPL كبير",w:1220,h:3050,th:"6 – 8 مم",src:"قوائم موردين مصريين"},
 {id:"mdf122",cat:"MDF",name:"لوح MDF",w:1220,h:2440,th:"3 – 25 مم",src:"ووديفاي مصر: 244×122 سم"},
 {id:"mel122",cat:"MDF",name:"لوح ميلامين",w:1220,h:2440,th:"6 – 22 مم",src:"ووديفاي مصر"},
 {id:"ply122",cat:"خشب",name:"كونتر / أبلكاش",w:1220,h:2440,th:"3 – 18 مم",src:"مقاس 8×4 قدم"},
 {id:"acr122",cat:"أكريليك",name:"لوح أكريليك",w:1220,h:2440,th:"2 – 20 مم",src:"الشرق: الشائع 122×244"},
 {id:"acr305",cat:"أكريليك",name:"لوح أكريليك كبير",w:2050,h:3050,th:"3 – 20 مم",src:"حسب المصنع"},
 {id:"pc210",cat:"بولي كربونات",name:"لوح بولي كربونات",w:2100,h:5800,th:"4 – 16 مم",src:"بولي إي بلاست: القياسي 2.1×5.8 م"},
 {id:"galv100",cat:"صاج",name:"صاج مجلفن",w:1000,h:2000,th:"0.5 – 3 مم",src:"ايجي ستيل / كيان ستيل"},
 {id:"galv125",cat:"صاج",name:"صاج مجلفن",w:1250,h:2500,th:"0.5 – 3 مم",src:"ايجي ستيل / كيان ستيل"},
 {id:"cold100",cat:"صاج",name:"صاج بارد / أسود",w:1000,h:2000,th:"0.4 – 3 مم",src:"ايجي ستيل / كيان ستيل"},
 {id:"cold125",cat:"صاج",name:"صاج بارد / أسود",w:1250,h:2500,th:"0.4 – 3 مم",src:"ايجي ستيل / كيان ستيل"},
 {id:"alu125",cat:"ألومنيوم",name:"صاج ألومنيوم",w:1250,h:2500,th:"0.5 – 3 مم",src:"مقاس السوق"},
 {id:"alu100",cat:"ألومنيوم",name:"صاج ألومنيوم",w:1000,h:2000,th:"0.5 – 2 مم",src:"مقاس السوق"},
 {id:"acp122",cat:"ألومنيوم",name:"لوح ألومنيوم كومبوزيت ACP",w:1220,h:2440,th:"3 – 4 مم",src:"مقاس 122×244"}
];
const BARS_CAT=[
 {id:"alu",name:"قطاع ألومنيوم",len:6000},
 {id:"fib",name:"قطاع فيبر",len:6000},
 {id:"steel",name:"حديد / مواسير",len:6000},
 {id:"alu4",name:"ألومنيوم ٤ م",len:4000}
];
const SKEY="btaa-cut-sheets", BKEY="btaa-cut-bars";
let SH={stock:{id:"mdf122",name:"لوح MDF",w:1220,h:2440},kerf:4,rot:true,items:[{w:600,h:400,qty:4,label:"ضلفة"}]};
let BS={mat:"alu",stock:6000,kerf:3,items:[{len:1200,qty:4,label:"حلق"}]};
try{const a=JSON.parse(localStorage.getItem(SKEY));if(a&&a.stock&&a.stock.w)SH=a}catch(e){}
try{const b=JSON.parse(localStorage.getItem(BKEY));if(b&&b.stock)BS=b}catch(e){}
function shSave(){try{localStorage.setItem(SKEY,JSON.stringify(SH))}catch(e){}}
function bsSave(){try{localStorage.setItem(BKEY,JSON.stringify(BS))}catch(e){}}

function packSheets(items,W,H,kerf,rotate){
  const units=[];
  items.forEach((p,i)=>{const q=Math.max(0,Math.floor(p.qty||0));for(let k=0;k<q;k++)units.push({w:p.w+kerf,h:p.h+kerf,w0:p.w,h0:p.h,label:p.label||""})});
  units.sort((a,b)=>(b.w0*b.h0)-(a.w0*a.h0)||Math.max(b.w0,b.h0)-Math.max(a.w0,a.h0));
  const sheets=[],overflow=[];
  const place=(sh,u)=>{
    let best=null,score=Infinity;
    for(const fr of sh.free){
      if(u.w<=fr.w&&u.h<=fr.h){const s=Math.min(fr.w-u.w,fr.h-u.h);if(s<score){score=s;best={fr,pw:u.w,ph:u.h,rot:false}}}
      if(rotate&&u.h<=fr.w&&u.w<=fr.h){const s=Math.min(fr.w-u.h,fr.h-u.w);if(s<score){score=s;best={fr,pw:u.h,ph:u.w,rot:true}}}
    }
    if(!best)return false;
    const n={x:best.fr.x,y:best.fr.y,w:best.pw,h:best.ph,w0:best.rot?u.h0:u.w0,h0:best.rot?u.w0:u.h0,label:u.label,rot:best.rot};
    sh.items.push(n);
    const nf=[];
    for(const fr of sh.free){
      if(n.x>=fr.x+fr.w||n.x+n.w<=fr.x||n.y>=fr.y+fr.h||n.y+n.h<=fr.y){nf.push(fr);continue}
      if(n.x>fr.x)nf.push({x:fr.x,y:fr.y,w:n.x-fr.x,h:fr.h});
      if(n.x+n.w<fr.x+fr.w)nf.push({x:n.x+n.w,y:fr.y,w:fr.x+fr.w-(n.x+n.w),h:fr.h});
      if(n.y>fr.y)nf.push({x:fr.x,y:fr.y,w:fr.w,h:n.y-fr.y});
      if(n.y+n.h<fr.y+fr.h)nf.push({x:fr.x,y:n.y+n.h,w:fr.w,h:fr.y+fr.h-(n.y+n.h)});
    }
    sh.free=nf.filter((r,i)=>!nf.some((o,j)=>j!==i&&r.x>=o.x&&r.y>=o.y&&r.x+r.w<=o.x+o.w&&r.y+r.h<=o.y+o.h));
    return true;
  };
  for(const u of units){
    if(u.w0>W||u.h0>H){overflow.push(u);continue}
    let ok=false;
    for(const sh of sheets){if(place(sh,u)){ok=true;break}}
    if(!ok){const sh={free:[{x:0,y:0,w:W,h:H}],items:[]};sheets.push(sh);if(!place(sh,u))overflow.push(u)}
  }
  return {sheets,overflow};
}

function packBars(items,stock,kerf){
  const units=[];
  items.forEach((p,i)=>{const q=Math.max(0,Math.floor(p.qty||0));for(let k=0;k<q;k++)units.push({len:p.len,label:p.label||""})});
  units.sort((a,b)=>b.len-a.len);
  const bars=[],overflow=[];
  for(const u of units){
    if(u.len>stock){overflow.push(u);continue}
    let done=false;
    for(const b of bars){
      const need=u.len+(b.items.length?kerf:0);
      if(b.used+need<=stock){b.used+=need;b.items.push(u);done=true;break}
    }
    if(!done)bars.push({used:u.len,items:[u]});
  }
  return {bars,overflow};
}

function shU(){return (typeof S!=="undefined"&&S.set&&S.set.unit==="cm")?"سم":"مم"}
function shToDisp(mm){return (typeof S!=="undefined"&&S.set&&S.set.unit==="cm")?(Math.round(mm/10*10)/10):(Math.round(mm*10)/10)}
function shFromDisp(v){return (typeof S!=="undefined"&&S.set&&S.set.unit==="cm")?Math.round(v*10):v}
function areaM2(mm2){return (mm2/1e6).toFixed(2)}

/* ============ الألواح ============ */
function renderSheets(){
  const el=document.getElementById("t-sheets");if(!el)return;
  const u=shU();
  el.innerHTML=`<div class="card"><h2>١. مقاس اللوح</h2>
  <input id="shSearch" placeholder="ابحث: فيبر، صاج، MDF، 122، 244…" value="${esc(window.__shQ||"")}" style="margin-bottom:10px">
  <div class="row" id="shResults" style="gap:6px"></div>
  <div class="kv" id="shStockInfo"></div>
  <p class="mut" style="margin:8px 0 0">مقاسات استندر من موردين مصريين. أكّد المقاس مع موردك قبل القص.</p></div>
  <div class="card"><h2>٢. القطع المطلوبة</h2><div id="shItems"></div>
  <div class="row" style="margin-top:6px"><button class="b" id="shAdd">+ قطعة</button><button class="b sec" id="shClear">مسح الكل</button></div>
  <div class="grid" style="margin-top:12px"><div><label>سُمك المنشار (مم)</label><input inputmode="decimal" id="shKerf" value="${SH.kerf}"></div>
  <div><label>لف القطعة ٩٠°</label><select id="shRot"><option value="1"${SH.rot?" selected":""}>مسموح</option><option value="0"${SH.rot?"":" selected"}>ممنوع (اتجاه الخشب)</option></select></div></div></div>
  <div id="shOut"></div>`;
  shDrawResults();shDrawItems();shCalc();
}
function shDrawResults(){
  const box=document.getElementById("shResults");if(!box)return;
  const q=(window.__shQ||"").trim().toLowerCase();
  const list=SHEET_CAT.filter(s=>!q||(s.name+" "+s.cat+" "+s.w+" "+s.h+" "+s.th).toLowerCase().includes(q));
  box.innerHTML=list.length?list.map(s=>`<button class="b ${s.id===SH.stock.id?"":"sec"} sm" data-shp="${s.id}" style="font-size:13.5px">${esc(s.name)} · ${s.w/10}×${s.h/10}</button>`).join("")
    :'<span class="mut">مفيش نتائج. جرّب كلمة تانية أو "مقاس مخصص".</span>';
  const info=document.getElementById("shStockInfo");
  if(info)info.innerHTML=`<div>اللوح<b>${esc(SH.stock.name)}</b></div><div>المقاس<b>${shToDisp(SH.stock.w)} × ${shToDisp(SH.stock.h)} ${shU()}</b></div><div>المساحة<b>${areaM2(SH.stock.w*SH.stock.h)} م²</b></div>`;
}
function shDrawItems(){
  const box=document.getElementById("shItems");if(!box)return;
  const u=shU();
  box.innerHTML=SH.items.map((it,i)=>`<div class="line" data-shi="${i}"><div class="top"><span>قطعة ${i+1}</span><button class="b red sm" data-shdel="${i}">حذف</button></div>
  <div class="grid"><div><label>العرض (${u})</label><input inputmode="decimal" data-shf="w" value="${shToDisp(it.w)||""}"></div>
  <div><label>الطول (${u})</label><input inputmode="decimal" data-shf="h" value="${shToDisp(it.h)||""}"></div>
  <div><label>العدد</label><input inputmode="numeric" data-shf="qty" value="${it.qty||""}"></div>
  <div><label>الاسم</label><input data-shf="label" value="${esc(it.label||"")}"></div></div></div>`).join("");
}
function shCalc(){
  const out=document.getElementById("shOut");if(!out)return;
  const st=SH.stock;
  const items=SH.items.filter(x=>x.w>0&&x.h>0&&x.qty>0);
  if(!items.length){out.innerHTML=`<div class="card"><p class="mut" style="margin:0">اكتب عرض وطول وعدد قطعة واحدة على الأقل، والتقسيمة تظهر هنا.</p></div>`;return}
  const {sheets,overflow}=packSheets(items,st.w,st.h,SH.kerf,SH.rot);
  const pieceArea=sheets.reduce((a,sh)=>a+sh.items.reduce((b,x)=>b+x.w0*x.h0,0),0);
  const sheetArea=sheets.length*st.w*st.h;
  const waste=sheetArea>0?Math.max(0,1-pieceArea/sheetArea):0;
  let h=`<div class="card"><h2>٣. التقسيمة</h2><div class="kv"><div>عدد الألواح<b>${sheets.length}</b></div>
  <div>مساحة القطع<b>${areaM2(pieceArea)} م²</b></div><div>الهدر<b>${(waste*100).toFixed(1)}%</b></div>
  <div>هدر بالمتر<b>${areaM2(Math.max(0,sheetArea-pieceArea))} م²</b></div></div>`;
  if(overflow.length)h+=`<div class="banner bad">${overflow.length} قطعة أكبر من اللوح (${overflow.slice(0,3).map(x=>Math.round(x.w0/10)+"×"+Math.round(x.h0/10)).join("، ")}). كبّر اللوح أو قسّمها.</div>`;
  sheets.forEach((sh,si)=>{
    const used=sh.items.reduce((a,x)=>a+x.w0*x.h0,0);
    const W=st.w,H=st.h;
    h+=`<div style="margin:14px 0 6px;font-weight:600">لوح ${si+1} — استغلال ${((used/(W*H))*100).toFixed(1)}%</div>
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;border:1px solid var(--line2);border-radius:10px;background:#f5f3ec;display:block">
    ${sh.items.map((x,k)=>`<g><rect x="${x.x}" y="${x.y}" width="${x.w0}" height="${x.h0}" fill="${k%2?"#e3ae00":"#f5c21b"}" stroke="#fff" stroke-width="${Math.max(2,Math.round(W/300))}"/>${(x.w0>W*0.16&&x.h0>H*0.08)?`<text x="${x.x+x.w0/2}" y="${x.y+x.h0/2}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.round(W/24)}" fill="#111" font-family="AmSans,Tahoma,sans-serif">${Math.round(x.w0/10)}×${Math.round(x.h0/10)}</text>`:""}</g>`).join("")}
    </svg>`;
  });
  h+=`<p class="mut" style="margin-top:10px">الرسم توزيع تقريبي. على الماكينة ابدأ بالقطع الكبيرة، وسيب القطع الصغيرة في النص.</p></div>`;
  out.innerHTML=h;
}

/* ============ الأعواد ============ */
function renderBars(){
  const el=document.getElementById("t-bars");if(!el)return;
  const u=shU();
  el.innerHTML=`<div class="card"><h2>١. العود</h2><div class="row" style="gap:6px">${BARS_CAT.map(b=>`<button class="b ${BS.mat===b.id?"":"sec"} sm" data-bsm="${b.id}">${esc(b.name)} ${b.len/1000}م</button>`).join("")}</div>
  <div class="grid" style="margin-top:12px"><div><label>طول العود (${u})</label><input inputmode="decimal" id="bsStock" value="${shToDisp(BS.stock)}"></div>
  <div><label>سُمك المنشار (مم)</label><input inputmode="decimal" id="bsKerf" value="${BS.kerf}"></div></div></div>
  <div class="card"><h2>٢. القطع</h2><div id="bsItems"></div>
  <div class="row" style="margin-top:6px"><button class="b" id="bsAdd">+ قطعة</button><button class="b sec" id="bsClear">مسح الكل</button></div></div>
  <div id="bsOut"></div>`;
  bsDrawItems();bsCalc();
}
function bsDrawItems(){
  const box=document.getElementById("bsItems");if(!box)return;
  const u=shU();
  box.innerHTML=BS.items.map((it,i)=>`<div class="line" data-bsi="${i}"><div class="top"><span>قطعة ${i+1}</span><button class="b red sm" data-bsdel="${i}">حذف</button></div>
  <div class="grid"><div><label>الطول (${u})</label><input inputmode="decimal" data-bsf="len" value="${shToDisp(it.len)||""}"></div>
  <div><label>العدد</label><input inputmode="numeric" data-bsf="qty" value="${it.qty||""}"></div>
  <div><label>الاسم</label><input data-bsf="label" value="${esc(it.label||"")}"></div></div></div>`).join("");
}
function bsCalc(){
  const out=document.getElementById("bsOut");if(!out)return;
  const items=BS.items.filter(x=>x.len>0&&x.qty>0);
  if(!items.length){out.innerHTML=`<div class="card"><p class="mut" style="margin:0">اكتب الأطوال والأعداد والتقسيمة تظهر هنا.</p></div>`;return}
  const {bars,overflow}=packBars(items,BS.stock,BS.kerf);
  const cut=items.reduce((a,x)=>a+x.len*x.qty,0);
  const total=bars.length*BS.stock;
  const waste=total>0?Math.max(0,1-cut/total):0;
  let h=`<div class="card"><h2>٣. التقسيمة</h2><div class="kv"><div>عدد الأعواد<b>${bars.length}</b></div>
  <div>إجمالي القص<b>${(cut/1000).toFixed(2)} م</b></div><div>الهدر<b>${(waste*100).toFixed(1)}%</b></div>
  <div>الباقي<b>${((total-cut)/1000).toFixed(2)} م</b></div></div>`;
  if(overflow.length)h+=`<div class="banner bad">${overflow.length} قطعة أطول من العود.</div>`;
  bars.forEach((b,bi)=>{
    const rest=BS.stock-b.used;
    h+=`<div style="margin:12px 0 4px;font-weight:600">عود ${bi+1} — باقي ${shToDisp(rest)} ${shU()}</div>
    <div class="bar">${b.items.map(it=>`<i style="width:${(it.len/BS.stock*100).toFixed(2)}%"></i>`).join("")}${rest>0?`<b style="width:${(rest/BS.stock*100).toFixed(2)}%"></b>`:""}</div>
    <div class="mut">${b.items.map(it=>shToDisp(it.len)+(it.label?" "+esc(it.label):"")).join(" + ")}</div>`;
  });
  h+=`</div>`;
  out.innerHTML=h;
}

/* ============ أحداث ============ */
document.addEventListener("click",e=>{
  const t=e.target,d=t.dataset||{};
  if(d.shp){const s=SHEET_CAT.find(x=>x.id===d.shp);if(s){SH.stock={id:s.id,name:s.name,w:s.w,h:s.h};shSave();shDrawResults();shCalc()}return}
  if(t.id==="shCustom"){const w=prompt("عرض اللوح ("+shU()+")");if(!w)return;const hh=prompt("طول اللوح ("+shU()+")");if(!hh)return;
    const W=shFromDisp(parseFloat(w)),H=shFromDisp(parseFloat(hh));if(!(W>0&&H>0))return;
    SH.stock={id:"custom",name:"مقاس مخصص",w:W,h:H};shSave();shDrawResults();shCalc();return}
  if(t.id==="shAdd"){SH.items.push({w:0,h:0,qty:1,label:""});shSave();shDrawItems();return}
  if(t.id==="shClear"){if(confirm("مسح كل القطع؟")){SH.items=[];shSave();shDrawItems();shCalc()}return}
  if(d.shdel!=null){SH.items.splice(+d.shdel,1);shSave();shDrawItems();shCalc();return}
  if(d.bsm){const b=BARS_CAT.find(x=>x.id===d.bsm);if(b){BS.mat=b.id;BS.stock=b.len;bsSave();renderBars()}return}
  if(t.id==="bsAdd"){BS.items.push({len:0,qty:1,label:""});bsSave();bsDrawItems();return}
  if(t.id==="bsClear"){if(confirm("مسح كل القطع؟")){BS.items=[];bsSave();bsDrawItems();bsCalc()}return}
  if(d.bsdel!=null){BS.items.splice(+d.bsdel,1);bsSave();bsDrawItems();bsCalc();return}
});
document.addEventListener("input",e=>{
  const t=e.target;
  if(t.id==="shSearch"){window.__shQ=t.value;shDrawResults();return}
  if(t.id==="shKerf"){SH.kerf=parseFloat(t.value)||0;shSave();shCalc();return}
  if(t.id==="bsKerf"){BS.kerf=parseFloat(t.value)||0;bsSave();bsCalc();return}
  if(t.id==="bsStock"){BS.stock=shFromDisp(parseFloat(t.value)||0);bsSave();bsCalc();return}
  const sl=t.closest("[data-shi]");
  if(sl&&t.dataset.shf){const it=SH.items[+sl.dataset.shi];if(!it)return;const f=t.dataset.shf;
    if(f==="label")it.label=t.value;else if(f==="qty")it.qty=parseFloat(t.value)||0;else it[f]=shFromDisp(parseFloat(t.value)||0);
    shSave();shCalc();return}
  const bl=t.closest("[data-bsi]");
  if(bl&&t.dataset.bsf){const it=BS.items[+bl.dataset.bsi];if(!it)return;const f=t.dataset.bsf;
    if(f==="label")it.label=t.value;else if(f==="qty")it.qty=parseFloat(t.value)||0;else it.len=shFromDisp(parseFloat(t.value)||0);
    bsSave();bsCalc();return}
});
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.id==="shRot"){SH.rot=t.value==="1";shSave();shCalc()}
});
window.__renderTab=k=>{if(k==="sheets")renderSheets();if(k==="bars")renderBars()};
;
/* ================= جدول التخصيمات والمثال المحسوب ================= */
const DKEY="btaa-ded-ex";
let DX={w:2000,h:1500,glass:"",color:""};
try{const d=JSON.parse(localStorage.getItem(DKEY));if(d&&d.w)DX=d}catch(e){}
/* ===== كتالوج المصنع (اعتماد الورشة 3 ديسمبر 2026) ===== */
(function(){
  if(typeof S==="undefined"||!S.lib||!S.set)return;
  if(S.set.catv===1)return;
  const byId=id=>S.lib.find(x=>x.id===id);
  const set=(id,o)=>{const s=byId(id);if(s)Object.assign(s,o)};
  const SRCC="كتالوج جامبو 100 / سوناتا 45 — اعتماد الورشة 3 ديسمبر 2026";
  set("jumbo2",{a:-7,b:64,gw:129.5,gh:164,verified:true,source:SRCC,
    note:"كتالوج جامبو 100: الضلفة = (العرض − 0.7 سم) ÷ 2، ارتفاعها = الارتفاع − 6.4 سم، الزجاج = (العرض − 26.6) ÷ 2 × (الارتفاع − 22.8)."});
  set("jumbo4",{a:80,b:64,gw:149,gh:164,verified:true,source:SRCC,
    note:"كتالوج جامبو 100 (صفحة الـ4 ضلف: L+80 للضلفة، L−516 للزجاج، H−64): عرض الضلفة = (العرض + 8 سم) ÷ 4، ارتفاعها = الارتفاع − 6.4 سم، الزجاج = (العرض − 51.6) ÷ 4 × (الارتفاع − 22.8)."});
  if(!byId("jumbo3")){
    S.lib.push({id:"jumbo3",name:"جامبو 100 — 3 ضلفة",brand:"شريف علي حسن",kind:"sliding",n:3,fdw:0,fdh:0,a:70,b:64,railDed:0,gw:113,gh:164,mesh:null,
      profiles:P("جامبو 100"),acc:JSON.parse(JSON.stringify(ACC_SL)),verified:true,source:SRCC,
      note:"كتالوج جامبو 100: عرض الضلفة = (العرض + 7 سم) ÷ 3، ارتفاعها = الارتفاع − 6.4 سم. الزجاج المعتمد = (العرض − 26.9) ÷ 3 × (الارتفاع − 22.8). الكتالوج فيه نسختين تانيين لنفس الزجاج: 36.2 و 44.3 سم — متسجلين كتحذير ومش مطبقين."});
  }
  if(!byId("sonata45")){
    S.lib.push({id:"sonata45",name:"سوناتا 45 — ضلفة",brand:"سوناتا",kind:"sliding",n:2,fdw:0,fdh:0,a:-42,b:42,railDed:0,gw:141,gh:141,mesh:null,
      profiles:P("سوناتا 45"),acc:JSON.parse(JSON.stringify(ACC_SL)),verified:true,source:SRCC,
      note:"من الكتالوج: الضلفة تنقص 4.2 سم من العرض والارتفاع، والزجاج 14.1 سم. تحذير: طريقة الحساب محتاجة تأكيد — أنا حاسب عرض الضلفة = (العرض − 4.2 سم) ÷ عدد الضلف. لو الصح إن كل ضلفة تنقص 4.2 من نص العرض، الرقم هيختلف 2.1 سم للضلفة."});
  }
  if(!byId("sonata45d")){
    S.lib.push({id:"sonata45d",name:"سوناتا 45 — باب مفصلي",brand:"سوناتا",kind:"hinged",n:1,fdw:0,fdh:0,a:-42,b:42,railDed:0,gw:141,gh:141,mesh:null,
      profiles:P("سوناتا 45"),acc:JSON.parse(JSON.stringify(ACC_HG)),verified:true,source:SRCC,
      note:"نفس أرقام كتالوج سوناتا 45: الضلفة تنقص 4.2 سم من العرض والارتفاع، والزجاج 14.1 سم. راجع قواعد المفصلات. تحذير: طريقة الحساب محتاجة تأكيد (نفس ملاحظة ضلفة سوناتا)."});
  }
  S.set.catv=1;
  try{save()}catch(e){}
})();
function dxSave(){try{localStorage.setItem(DKEY,JSON.stringify(DX))}catch(e){}}

function renderDed(){
  const el=document.getElementById("t-ded");if(!el)return;
  const u=(S.set.unit==="cm")?"سم":"مم";
  const toD=mm=>S.set.unit==="cm"?(Math.round(mm/10*10)/10):(Math.round(mm*10)/10);
  if(!DX.glass)DX.glass=S.glass[0]||"";
  if(!DX.color)DX.color=S.colors[0]||"";
  let h=`<div class="card"><h2>المثال المحسوب</h2>
  <p class="mut" style="margin-top:0">شباك واحد من كل نظام بنفس المقاس، عشان تقارن الأرقام بحسابك اليدوي قبل ما الفريق يعتمد على الأداة.</p>
  <div class="grid"><div><label>العرض (${u})</label><input inputmode="decimal" id="dxW" value="${toD(DX.w)}"></div>
  <div><label>الارتفاع (${u})</label><input inputmode="decimal" id="dxH" value="${toD(DX.h)}"></div>
  <div><label>الزجاج</label><select id="dxGlass">${S.glass.map(g=>`<option value="${esc(g)}"${g===DX.glass?" selected":""}>${esc(g)}</option>`).join("")}</select></div>
  <div><label>اللون</label><select id="dxColor">${S.colors.map(c=>`<option value="${esc(c)}"${c===DX.color?" selected":""}>${esc(c)}</option>`).join("")}</select></div></div>
  <div class="row" style="margin-top:10px"><button class="b sec sm" id="dxPrint">طباعة المثال</button></div></div>`;
  h+=`<div class="banner bad">أرقام مؤقتة: كل التخصيمات هنا مبنية على مقاسات سوق عامة ومقاسات قياسية، مش من دفتر الورشة. راجع كل نظام وعدّل أرقامه واعتمدها؛ اللي مش معتمد بيفضل معلّم «مؤقت».</div>`;
  h+=`<div class="banner warn">كتالوج المصنع (اعتماد 3 ديسمبر): جامبو 100 (2 و3 و4 ضلف) وسوناتا 45 مطبّقين بأرقام الكتالوج. تحذيرات: (١) زجاج الـ3 ضلف: مطبّق (العرض − 26.9) ÷ 3، والكتالوج فيه نسختين تانيين 36.2 و 44.3 — لو الصح واحد منهم، الزجاج هيطلع أعرض 3.1 أو 5.8 سم. (٢) الكتالوج متعارض مع مواقع تانية — فرق 2 سم في ارتفاع الضلفة و3 سم في الزجاج. (٣) H-45 مش متأكد إنه GXY H45 — متساب placeholder. (٤) مفيش رقم اتأكد من دفتر الورشة لحد دلوقتي.</div>`;

  S.lib.forEach(sys=>{
    const L={label:"مثال",sys:sys.id,w:DX.w,h:DX.h,qty:1,color:DX.color,glass:DX.glass,type:"شباك"};
    let r=null;
    try{r=calcLine(L)}catch(e){r=null}
    const tag=sys.verified?'<span class="tag v">مؤكد</span>':'<span class="tag u">غير مؤكد حتى تعتمده</span>';
    h+=`<div class="card"><h2>${esc(sys.name)} ${tag}</h2>
    <div class="kv"><div>الماركة<b>${esc(sys.brand||"-")}</b></div><div>النوع<b>${sys.kind==="hinged"?"مفصلي":"جرار"}</b></div>
    <div>عدد الضلف<b>${sys.n}</b></div><div>العود<b>${sys.barLen?toD(sys.barLen)+" "+u:"من الإعدادات"}</b></div></div>`;
    if(!r){h+=`<p class="mut">مش قادر أحسب النظام ده.</p></div>`;return}
    if(r.warn&&r.warn.length)h+=r.warn.map(w=>`<div class="banner warn">${esc(w)}</div>`).join("");
    if(r.ded.length){
      h+=`<h3>التخصيمات</h3><div class="scroll"><table><tr><th>البند</th><th class="n">الناتج (${u})</th><th>الطريقة</th><th class="n">العدد</th></tr>
      ${r.ded.map(d=>`<tr><td>${esc(d[0])}</td><td class="n">${toD(d[1])}</td><td class="mut">${esc(d[2])}</td><td class="n">${d[3]}</td></tr>`).join("")}</table></div>`;
    }
    if(r.pieces.length){
      const tot=r.pieces.reduce((a,p)=>a+p.len*p.count,0);
      h+=`<h3>قائمة القص</h3><div class="scroll"><table><tr><th>القطعة</th><th>الكود</th><th class="n">الطول (${u})</th><th class="n">العدد</th></tr>
      ${r.pieces.map(p=>`<tr><td>${esc(p.role)}</td><td>${esc(p.name||"-")}</td><td class="n">${toD(p.len)}</td><td class="n">${p.count}</td></tr>`).join("")}</table></div>
      <p class="mut">إجمالي القص ${toD(tot)} ${u}${sys.kgPerM?` — الوزن التقريبي ${(tot/1000*sys.kgPerM).toFixed(2)} كجم (${sys.kgPerM} كجم/م)`:""}</p>`;
    }
    if(r.glass.length)h+=`<h3>الزجاج</h3><div class="scroll"><table><tr><th>النوع</th><th class="n">العرض</th><th class="n">الارتفاع</th><th class="n">العدد</th></tr>
      ${r.glass.map(g=>`<tr><td>${esc(g.type)}</td><td class="n">${toD(g.w)}</td><td class="n">${toD(g.h)}</td><td class="n">${g.count}</td></tr>`).join("")}</table></div>`;
    if(r.acc.length)h+=`<h3>الإكسسوار</h3><div class="scroll"><table><tr><th>الصنف</th><th class="n">العدد</th></tr>
      ${r.acc.map(a=>`<tr><td>${esc(a.name)}</td><td class="n">${a.count}</td></tr>`).join("")}</table></div>`;
    const ttag=sys.verified?'<span class="tag v">معتمد</span>':'<span class="tag u">مؤقت — غير معتمد</span>';
    h+=`<h3>أرقام النظام</h3>
    <div class="grid">
      <div><label>خصم الحلق من العرض (مم)</label><input inputmode="decimal" data-dxf="fdw" data-dxsys="${esc(sys.id)}" value="${sys.fdw!=null?fmtmm(sys.fdw):""}" placeholder="غير معروف"></div>
      <div><label>خصم الحلق من الارتفاع (مم)</label><input inputmode="decimal" data-dxf="fdh" data-dxsys="${esc(sys.id)}" value="${sys.fdh!=null?fmtmm(sys.fdh):""}" placeholder="غير معروف"></div>
      <div><label>طول العود (مم)</label><input inputmode="decimal" data-dxf="barLen" data-dxsys="${esc(sys.id)}" value="${sys.barLen!=null?fmtmm(sys.barLen):""}" placeholder="غير معروف"></div>
      <div><label>وزن المتر (كجم/م)</label><input inputmode="decimal" data-dxf="kgPerM" data-dxsys="${esc(sys.id)}" value="${sys.kgPerM!=null?sys.kgPerM:""}" placeholder="غير معروف"></div>
    </div>
    <div class="row" style="margin-top:10px;gap:6px;align-items:center">
      <button class="b sm" data-dxok="${esc(sys.id)}">اعتماد أرقام النظام</button>
      <button class="b sec sm" data-dxedit="${esc(sys.id)}">فتح شاشة النظام كاملة</button>
      <span class="mut">${ttag}</span>
    </div></div>`;
  });
  el.innerHTML=h;
}
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.id==="dxW"){DX.w=(num(t.value)||0)*U();dxSave();renderDed();return}
  if(t.id==="dxH"){DX.h=(num(t.value)||0)*U();dxSave();renderDed();return}
  if(t.id==="dxGlass"){DX.glass=t.value;dxSave();renderDed()}
  if(t.id==="dxColor"){DX.color=t.value;dxSave();renderDed()}
  const xf=t.dataset&&t.dataset.dxf;
  if(xf){const sy=sysById(t.dataset.dxsys);if(sy){
    if(t.value===""){delete sy[xf]}
    else{const v=parseFloat(t.value);if(isFinite(v)&&v>=0)sy[xf]=v}
    sy.verified=false;save();renderDed();
  }return}
});
document.addEventListener("click",e=>{
  const d=e.target.dataset||{};
  if(d.dxedit){libSel=d.dxedit;const b=document.querySelector('[data-t="lib"]');if(b)b.click();renderLib();return}
  if(d.dxok){const sy=sysById(d.dxok);if(sy){sy.verified=true;save();renderDed()}return}
  if(e.target.id==="dxPrint"){window.print();return}
});
window.__renderTab=window.__renderTab||function(){};
const __oldRenderTab=window.__renderTab;
window.__renderTab=function(k){if(k==="ded")renderDed();if(__oldRenderTab)__oldRenderTab(k)};
;
/* ================= وضع الزبون / وضع الصنايعي ================= */
const WA_NUM="201204433469";   /* واتساب الورشة 01204433469 */
function cuState(){return {type:(document.getElementById("cuType")||{}).value||"شباك",leaves:(document.getElementById("cuLeaves")||{}).value||"2",w:num((document.getElementById("cuW")||{}).value),h:num((document.getElementById("cuH")||{}).value),glass:(document.getElementById("cuGlass")||{}).value||"",color:(document.getElementById("cuColor")||{}).value||"",qty:Math.max(1,parseInt((document.getElementById("cuQty")||{}).value)||1)}}
function renderCust(){
  const sec=document.getElementById("t-cust"); if(!sec)return;
  if(!sec.dataset.built){
    sec.innerHTML='<div class="card"><h2 style="margin:0 0 6px">احسب مقاسك</h2>'
      +'<p style="color:var(--mut);font-size:13.5px;margin:0 0 12px">اكتب مقاس الفتحة بالسنتيمتر واختار الزجاج. الرقم تقديري، والسعر النهائي بعد المعاينة.</p>'
      +'<div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
      +'<div class="f"><label for="cuType">نوع الطلب</label><select id="cuType"><option>شباك</option><option>باب</option><option>مطبخ</option><option>سواتر / قواطيع</option><option>واجهة محل</option></select></div>'
      +'<div class="f"><label for="cuSector">القطاع</label><select id="cuSector"></select></div>'
      +'<div class="f"><label for="cuLeaves">عدد الضلف</label><select id="cuLeaves"><option value="1">ضلفة واحدة</option><option value="2" selected>2 ضلفة</option><option value="3">3 ضلفة</option><option value="4">4 ضلفة</option></select></div>'
      +'<div class="f"><label for="cuW">العرض (سم)</label><input id="cuW" type="number" inputmode="decimal" min="20" value="120"></div>'
      +'<div class="f"><label for="cuH">الارتفاع (سم)</label><input id="cuH" type="number" inputmode="decimal" min="20" value="120"></div>'
      +'<div class="f"><label for="cuGlass">الزجاج</label><select id="cuGlass"></select></div>'
      +'<div class="f"><label for="cuColor">اللون</label><select id="cuColor"></select></div>'
      +'<div class="f"><label for="cuQty">العدد</label><input id="cuQty" type="number" inputmode="numeric" min="1" value="1"></div>'
      +'</div></div><div id="cuOut"></div>';
    const gs=document.getElementById("cuGlass"); S.glass.forEach(g=>{const o=document.createElement("option");o.textContent=g;gs.appendChild(o)});
    const cs=document.getElementById("cuColor"); S.colors.forEach(c=>{const o=document.createElement("option");o.textContent=c;cs.appendChild(o)});
    const ss=document.getElementById("cuSector");
    if(ss){S.lib.forEach(sy=>{const o=document.createElement("option");o.value=sy.id;o.textContent=sy.name+(sy.brand?" — "+sy.brand:"");ss.appendChild(o)});
      const want=S.lib.find(x=>String(x.n)===String((document.getElementById("cuLeaves")||{}).value));
      if(want)ss.value=want.id;}
    sec.dataset.built="1";
  }
  cuOut();
}
function cuOut(){
  const box=document.getElementById("cuOut"); if(!box)return;
  const st=cuState(); const w=st.w,h=st.h;
  const ok=w&&h&&w>=20&&h>=20;
  const area=ok?(w*h/10000):0;
  const glassArea=ok?(Math.max(0,(w-10))*Math.max(0,(h-10))/10000):0; /* تقديري للفتحة ناقص الحلق */
  const title=st.type+" "+(st.leaves==="1"?"ضلفة واحدة":"جرار "+st.leaves+" ضلفة");
  const sid=(document.getElementById("cuSector")||{}).value||"";
  const sysx=sid?S.lib.find(x=>x.id===sid):null;
  let cut=null;
  if(sysx&&ok){try{cut=calcLine({sys:sid,w:Math.round(w*10),h:Math.round(h*10),qty:st.qty,color:st.color,glass:st.glass,type:st.type})}catch(e){cut=null}}
  const cm=v=>v==null?"غير معروف":(Math.round(v/10*10)/10);
  let cutRows="";
  if(sysx&&ok){
    const sw=cut&&cut.ded.find(d=>/عرض الضلفة/.test(d[0])),sh=cut&&cut.ded.find(d=>/ارتفاع الضلفة/.test(d[0]));
    const g0=cut&&cut.glass&&cut.glass[0]?cut.glass[0]:null;
    cutRows='<div class="cu-kv"><div>القطاع<b>'+esc(sysx.name)+'</b></div>'
      +'<div>عدد الضلف<b>'+esc(String(sysx.n||"-"))+'</b></div>'
      +'<div>مقاس الضلفة<bdi dir="ltr">'+(sw?cm(sw[1])+" × "+(sh?cm(sh[1]):"—"):"غير معروف")+' سم</bdi></div>'
      +'<div>مقاس الزجاج<bdi dir="ltr">'+(g0?cm(g0.w)+" × "+cm(g0.h):"غير معروف")+' سم</bdi></div></div>';
  }
  const msg="السلام عليكم، عايز أعرف السعر والتركيب: "+title+"، المقاس "+w+"×"+h+" سم، زجاج "+st.glass+"، لون "+st.color+"، العدد "+st.qty+".";
  box.innerHTML='<div class="card cu-res"><h3>'+esc(title)+'</h3>'
   +(ok?cutRows+'<div class="cu-kv"><div>المقاس<bdi dir="ltr">'+w+' × '+h+' سم</bdi></div><div>مساحة الفتحة<bdi dir="ltr">'+(Math.round(area*100)/100)+' م²</bdi></div><div>الزجاج<b>'+esc(st.glass)+'</b></div><div>اللون<b>'+esc(st.color)+'</b></div></div>'
       :'<p style="color:var(--bad)">اكتب العرض والارتفاع بالسنتيمتر.</p>')
   +'<a class="cu-wa" href="https://wa.me/'+WA_NUM+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">اطلب زيارة</a>'
   +'<p class="cu-note">ده تقدير مبدئي. المقاس النهائي والسعر بعد الرفع على المكان.</p></div>';
}
document.addEventListener("input",e=>{const t=e.target;if(t&&/^cu(Type|Leaves|W|H|Glass|Color|Qty|Sector)$/.test(t.id||""))cuOut()});
document.addEventListener("change",e=>{const t=e.target;if(t&&/^cu(Type|Leaves|W|H|Glass|Color|Qty|Sector)$/.test(t.id||""))cuOut()});
document.addEventListener("click",e=>{
  if(e.target.id==="enterW"){document.body.classList.add("gating");const gu=document.getElementById("gu");if(gu)gu.focus();return}
  if(e.target.id==="gateBack"){document.body.classList.remove("gating");return}
});
(function(){
  try{
    const parts=String(APP_NAME).trim().split(/\s+/);
    const h=document.getElementById("appName");
    if(h)h.innerHTML=esc(parts.slice(0,-1).join(" "))+' <span>'+esc(parts[parts.length-1])+'</span>';
    const g=document.getElementById("gateName");if(g)g.textContent=APP_NAME;
    document.title=APP_NAME+" - بتاع الوميتال";
  }catch(e){}
  renderCust();
})();
;
/* ================= كتالوج الألواح (سوق مصري) ================= */
const CATKEY="btaa-cat-v1";
const CAT_SHEETS=[{"id": "clad", "name": "كلادينج (ألواح مركبة)", "core": true, "thickness": [3, 4], "sizes": [[122, 244], [122, 305], [150, 305]], "makers": ["ويل بوند (Wellbond)", "ألومين بوند (AluminBond)", "يوني بوند (UniBond)", "سامان (Samman)"], "src": "wellbond.com.eg (عرض 1.22م، طول 2.44/3.05م، سمك 3-4مم)، blog.aluminbond.com، unibond-egy.com", "use": "واجهات، بلكونات، لافتات، تكسية"}, {"id": "alsheet", "name": "ألواح ألومنيوم", "core": true, "thickness": [1, 1.5, 2, 3], "sizes": [[100, 200], [122, 244], [150, 300]], "makers": ["مصر للألومنيوم (Egyptalum)", "السبتية ستيل (توريد)", "مستورد 1050/3003/5052"], "src": "elsabtiya.com (ألواح 1050 بمقاسات 1.5×3×2 مم)، egysteeltrade.com", "use": "أبواب، تكسية، حشوات، لافتات"}, {"id": "fiber", "name": "فيبر جلاس (GRP/FRP)", "core": true, "thickness": [1.5, 2, 3, 4, 5, 6], "sizes": [[100, 200], [122, 244], [150, 300]], "makers": ["العلا فاب (Ala Ulafab)", "FRP Composite - دمياط الجديدة", "مستورد (عرض حتى 3.1م)"], "src": "alaulafab.com، frpcomposite-eg.com، yinuofrp.com (0.3-8 مم، عرض حتى 3.1م)", "use": "حشوات مطابخ ودواليب، أسقف، واجهات"}, {"id": "glass", "name": "زجاج", "core": true, "thickness": [4, 5, 6, 8, 10, 12], "sizes": [[122, 183], [150, 200], [200, 244], [214, 305]], "makers": ["د. جريش (Dr Greiche)", "سان جوبان (Saint-Gobain)", "الاتحاد العربي للزجاج", "ميرور/لمش (سيكوريت)"], "src": "securitglass.com، lamsh.net، arabunionglass.com، glasstown-eg.com، drgreiche.com", "use": "شبابيك، أبواب، كبائن، واجهات"}, {"id": "mirror", "name": "مرايا", "core": true, "thickness": [3, 4, 5, 6], "sizes": [[122, 183], [150, 200], [200, 244], [214, 305]], "makers": ["د. جريش (Dr Greiche)", "سان جوبان", "لميرا (لمرايا)"], "src": "drgreiche.com (تصنيع مصري منذ 1985)، lamira (4 مم أساسي و6 مم بالطلب)، saint-gobain (4/5/6 مم)", "use": "دواليب، حمامات، ديكور"}, {"id": "sheet", "name": "صاج (مجرى/أسود)", "core": false, "thickness": [0.5, 0.7, 1, 1.2, 1.5, 2], "sizes": [[100, 200], [125, 250], [150, 300]], "makers": ["تجار الصاج المصري (egysteeltrade، الكيان ستيل)"], "src": "egysteeltrade.com (عروض 1 / 1.25 / 1.5 م)، elkayansteel.com", "use": "أبواب، حشوات، أعمال حديد"}, {"id": "mdf", "name": "MDF / ميلامين", "core": false, "thickness": [3, 6, 9, 12, 16, 18, 25], "sizes": [[122, 244]], "makers": ["ووديفاي (Woodify)", "مصانع خشب مصرية"], "src": "woodifygroup.com (244×122 سم)", "use": "مطابخ، دواليب"}, {"id": "acrylic", "name": "أكريليك", "core": false, "thickness": [2, 3, 4, 5, 6, 8, 10], "sizes": [[122, 244], [205, 305]], "makers": ["الشرق للبوليمرات"], "src": "elsharqpolymers.com (الشائع 122×244)", "use": "ديكور، لافتات"}, {"id": "polycarb", "name": "بولي كربونيت", "core": false, "thickness": [4, 6, 8, 10], "sizes": [[210, 580], [122, 244]], "makers": ["مستورد"], "src": "shop.polyeeplast.com (قياسي 2.1×5.8 م)", "use": "مظلات، أسقف شفافة"}];
let CATEDIT={};try{CATEDIT=JSON.parse(localStorage.getItem(CATKEY))||{}}catch(e){CATEDIT={}}
function catSave(){try{localStorage.setItem(CATKEY,JSON.stringify(CATEDIT))}catch(e){}}
function catGet(m){const e=CATEDIT[m.id]||{};return{th:(e.th&&e.th.length?e.th:m.thickness),sz:(e.sz&&e.sz.length?e.sz:m.sizes)}}
function catThTxt(m){return catGet(m).th.join(" / ")}
function catSzTxt(m){return catGet(m).sz.map(x=>x[0]+"×"+x[1]).join(" ، ")}
function renderCat(){
  const sec=document.getElementById("t-cat");if(!sec)return;
  if(!sec.dataset.built){
    sec.innerHTML='<div class="card"><h2 style="margin:0 0 6px">كتالوج الألواح</h2>'
     +'<p style="color:var(--mut);font-size:13.5px;margin:0 0 10px">كل نوع لوح بسماكاته ومقاساته وأسماء المصانع/الموردين في السوق المصري. الأرقام دي مرجعية ومحتاجة تأكيد من كتالوج المورد عندك، وكل خانة قابلة للتعديل.</p>'
     +'<div class="f"><label for="catQ">ابحث</label><input id="catQ" type="search" placeholder="كلادينج، فيبر، زجاج، مرايا، ألومنيوم..."></div></div>'
     +'<div id="catList"></div>';
    sec.dataset.built="1";
  }
  catList();
}
function catList(){
  const box=document.getElementById("catList");if(!box)return;
  const q=((document.getElementById("catQ")||{}).value||"").trim();
  const rows=CAT_SHEETS.filter(m=>!q||[m.name,m.makers.join(" "),m.use].join(" ").includes(q));
  box.innerHTML=rows.map(m=>{
    const g=catGet(m);
    return '<div class="card"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px">'
     +'<h3 style="margin:0;font-size:17px">'+esc(m.name)+'</h3>'
     +(m.core?'<span style="background:#fff4d1;border:1px solid var(--gold);color:#7a5a00;border-radius:99px;padding:3px 10px;font-size:12px;font-weight:700">أساسي</span>':'')
     +'</div>'
     +'<div style="display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px">'+g.th.map(t=>'<span style="background:var(--cream);border-radius:99px;padding:5px 12px;font-size:13px">'+esc(t)+' مم</span>').join("")+'</div>'
     +'<div style="font-size:13px;color:var(--mut);margin-bottom:4px">المقاسات: <b style="color:var(--ink)">'+esc(catSzTxt(m))+' سم</b></div>'
     +'<div style="font-size:13px;color:var(--mut);margin-bottom:4px">المصانع/الموردين: '+esc(m.makers.join(" · "))+'</div>'
     +'<div style="font-size:13px;color:var(--mut);margin-bottom:8px">الاستخدام: '+esc(m.use)+'</div>'
     +'<div style="font-size:12px;color:var(--mut);margin-bottom:8px">المصدر: '+esc(m.src)+'</div>'
     +'<details><summary style="cursor:pointer;font-size:13px;color:var(--ink2);font-weight:700">تعديل الأرقام</summary>'
     +'<div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'
     +'<div class="f"><label>السماكات (مم، افصل بـ /)</label><input data-cid="'+m.id+'" data-cf="th" value="'+esc(catThTxt(m))+'"></div>'
     +'<div class="f"><label>المقاسات (ع×ط سم، افصل بـ ،)</label><input data-cid="'+m.id+'" data-cf="sz" value="'+esc(catSzTxt(m))+'"></div>'
     +'</div><p style="font-size:12px;color:var(--mut);margin:4px 0 0">غير مؤكد حتى تعتمده من كتالوج المورد.</p></details>'
     +'</div>';
  }).join("")||'<div class="card">مفيش نتايج للبحث ده.</div>';
}
document.addEventListener("input",e=>{if(e.target.id==="catQ")catList()});
document.addEventListener("change",e=>{
  const t=e.target;const id=t.dataset&&t.dataset.cid;if(!id)return;
  const m=CAT_SHEETS.find(x=>x.id===id);if(!m)return;
  const f=t.dataset.cf;
  if(f==="th"){const arr=String(t.value).split("/").map(x=>parseFloat(String(x).replace(",","."))).filter(x=>!isNaN(x));if(!arr.length)return;CATEDIT[id]=Object.assign(CATEDIT[id]||{},{th:arr})}
  if(f==="sz"){const arr=String(t.value).split(/[،,]/).map(x=>x.trim()).filter(Boolean).map(x=>x.split(/[×x*]/).map(y=>parseFloat(String(y).replace(",",".")))).filter(a=>a.length===2&&!isNaN(a[0])&&!isNaN(a[1]));if(!arr.length)return;CATEDIT[id]=Object.assign(CATEDIT[id]||{},{sz:arr})}
  catSave();catList();
});
;
/* ================= كتالوج القطاعات + كتالوج الإكسسوارات ================= */
const PROF_BRANDS=[{"id": "mac", "n": "الشريف علي حسن (MAC)", "src": "https://msquareeg.com/ar/guides/al-sherif-ali-hassan-aluminium-mac-systems/"}, {"id": "ps", "n": "PS — السلام للألومنيوم", "src": "https://msquareeg.com/ar/guides/ps-aluminium-al-salam-systems/"}, {"id": "alumil", "n": "ألوميل (Alumil)", "src": "https://msquareeg.com/ar/guides/alumil-aluminium-systems-egypt/"}, {"id": "valve", "n": "فالفيه (Valve)", "src": "https://msquareeg.com/ar/guides/valve-aluminium-systems-egypt/"}];
const PROF=[{"b": "mac", "n": "Tendu Slim Plus (تندو 120)", "f": "سحاب", "d": "98 – 134", "dn": 98, "g": "27", "s": "250", "c": "Class 3 / 6A / B3", "u": "ضلف كبيرة وتقيلة، إطلالات واسعة، وخيار القلاب السحاب بجوانات EPDM", "note": ""}, {"b": "mac", "n": "جامبو 100", "f": "سحاب", "d": "74 – 134", "dn": 74, "g": "26", "s": "200", "c": "Class 3 / 8A / B2", "u": "فتحات كبيرة، مجرى مزدوج أو ثلاثي، حتى 6 ضلف، وكوالين متعددة النقاط", "note": ""}, {"b": "mac", "n": "تمبو 84", "f": "سحاب", "d": "76 – 169", "dn": 76, "g": "24", "s": "200", "c": "Class 3 / 9A / C4", "u": "بيوت حديثة وتجديد، عتبة منخفضة للتراسات، سكة ألومنيوم أو استانلس، سلك مدمج", "note": ""}, {"b": "mac", "n": "كلاسيك 80", "f": "سحاب", "d": "80 – 124", "dn": 80, "g": "21", "s": "80", "c": "غير منشور", "u": "فتحات متوسطة وإسكان اقتصادي", "note": ""}, {"b": "mac", "n": "ألتو 70", "f": "سحاب", "d": "56 – 74", "dn": 56, "g": "18", "s": "100", "c": "غير منشور", "u": "شبابيك سكنية صغيرة ومتوسطة بسعر معتدل", "note": ""}, {"b": "mac", "n": "تانجو 60", "f": "سحاب", "d": "48 – 147", "dn": 48, "g": "20", "s": "120", "c": "Class 3 / 5A / C4", "u": "القطاع العملي اليومي: أنواع ضلف كثيرة، حتى 6 ضلف، كالون متعدد النقاط، وسلك مدمج", "note": ""}, {"b": "mac", "n": "نانو 55", "f": "سحاب", "d": "56 – 125", "dn": 56, "g": "8", "s": "60", "c": "غير منشور", "u": "الشبابيك الصغيرة في الإسكان الاقتصادي، زجاج مفرد فقط", "note": ""}, {"b": "mac", "n": "روك 60", "f": "مفصلي", "d": "61 – 104", "dn": 61, "g": "36", "s": "160", "c": "Class 4 / E900 / C4", "u": "فتحات كبيرة، زجاج دبل أو تريبل، وخيار الضلفة المخفية", "note": ""}, {"b": "mac", "n": "سوناتا 45", "f": "مفصلي", "d": "45 – 154", "dn": 45, "g": "44", "s": "160", "c": "Class 4 / E900 / C4", "u": "شبابيك تفتح للداخل والخارج وأبواب مستوية، ويندمج مع الواجهات", "note": ""}, {"b": "mac", "n": "سامبا 40", "f": "مفصلي", "d": "40 – 56", "dn": 40, "g": "18", "s": "90", "c": "Class 4 / E1050 / C4", "u": "شبابيك اقتصادية، والقطاع نفسه يعمل حلق أو ضلفة", "note": ""}, {"b": "mac", "n": "فولتا 40", "f": "مفصلي", "d": "40 – 64", "dn": 40, "g": "18", "s": "90", "c": "Class 4 / E1050 / C4", "u": "شبابيك وأبواب اقتصادية للداخل والخارج", "note": ""}, {"b": "mac", "n": "بانوراما 52", "f": "كرتن وول", "d": "52", "dn": 52, "g": "—", "s": "130", "c": "هواء AE750 / مياه RE900 / رياح 2000 باسكال", "u": "قائم 52×85–245 مم، عارضة 52×45–135 مم، تزجيج تقليدي أو استراكشر كامل", "note": ""}, {"b": "mac", "n": "بانوراما 62", "f": "كرتن وول", "d": "62", "dn": 62, "g": "—", "s": "130", "c": "غير منشور", "u": "قائم 62×92–187 مم، عارضة 62×77–122 مم، تقليدي أو استراكشر أو نصف استراكشر", "note": ""}, {"b": "mac", "n": "أكاسيا 50", "f": "شيش", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "شيش للتهوية: ثابت أو سحاب أو مفصلي أو مطوي", "note": ""}, {"b": "mac", "n": "أكاسيا 42", "f": "كاسرات", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "كاسرات شمس أفقية أو رأسية أو مائلة، ريش 60–200 مم وزوايا 30°/45°/60°/90°", "note": ""}, {"b": "mac", "n": "رامك 80", "f": "شيش", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "EN 13030 / EN 13181", "u": "شيش مصيدة رمال لفتحات التهوية، حتى 2000×1300 مم", "note": ""}, {"b": "mac", "n": "إكسبو 44", "f": "معارض", "d": "44", "dn": 44, "g": "—", "s": "—", "c": "غير منشور", "u": "قطاعات ثمانية لأجنحة المعارض والأكشاك", "note": ""}, {"b": "mac", "n": "سلك كيتو", "f": "سلك", "d": "28", "dn": 28, "g": "—", "s": "—", "c": "غير منشور", "u": "السلك في السوق المصري: ثابت أو مفصلي أو سحاب، مستقل أو مدمج، حلق 28 مم", "note": ""}, {"b": "ps", "n": "PS-6600", "f": "سحاب", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "القطاع المدمج: شبابيك سحاب للشقق والمشروعات الاقتصادية", "note": "رقم القطاع اسم موديل مش مقاس."}, {"b": "ps", "n": "PS-8000", "f": "سحاب", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "شبابيك سحاب يومية وأبواب بلكونات", "note": "رقم القطاع اسم موديل مش مقاس."}, {"b": "ps", "n": "PS-9000", "f": "سحاب", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "شبابيك وأبواب سحاب متوسطة وكبيرة", "note": "رقم القطاع اسم موديل مش مقاس."}, {"b": "ps", "n": "PS-9600", "f": "سحاب", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "الفتحات السحاب الكبيرة", "note": "رقم القطاع اسم موديل مش مقاس."}, {"b": "ps", "n": "PS-9900", "f": "سحاب", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "سحاب ثقيل للفتحات الكبيرة والعالية بضلف ثقيلة", "note": "رقم القطاع اسم موديل مش مقاس."}, {"b": "ps", "n": "PS-4800", "f": "مفصلي", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "شبابيك وأبواب مفصلي", "note": ""}, {"b": "ps", "n": "PS-5600", "f": "مفصلي", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "مفصلي بمجموعة قطاعات أوسع للفتحات الأكبر", "note": ""}, {"b": "ps", "n": "PS-100", "f": "كرتن وول", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "استراكشر زجاج للواجهات", "note": ""}, {"b": "ps", "n": "PS-200", "f": "كرتن وول", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "استراكشر أوميجا للواجهات", "note": ""}, {"b": "alumil", "n": "M14600 (SMARTIA)", "f": "سحاب", "d": "35 (عمق الضلفة)", "dn": 35, "g": "26", "s": "180", "c": "هواء 4 / مياه 7A / رياح C2-B2", "u": "رفيع 23 مم، فرش تراي فين على مستويين، كالون محيطي، مجرى مزدوج وثلاثي وجيب", "note": ""}, {"b": "alumil", "n": "M12500 PHOS", "f": "سحاب", "d": "45 (عمق الضلفة)", "dn": 45, "g": "32", "s": "250", "c": "هواء 4 / مياه 6A / رياح C2-B2", "u": "سحاب ثقيل بشكل بسيط للواجهات الزجاجية الكبيرة", "note": ""}, {"b": "alumil", "n": "M9200 (COMFORT)", "f": "سحاب", "d": "38 (عمق الضلفة)", "dn": 38, "g": "4 – 20", "s": "120", "c": "غير منشور", "u": "واجهة خارجية منحنية وجوانات هاي فين، مجرى مزدوج وثلاثي وجيب", "note": ""}, {"b": "alumil", "n": "M900 (COMFORT)", "f": "سحاب", "d": "28 (عمق الضلفة)", "dn": 28, "g": "3 – 21", "s": "80", "c": "غير منشور", "u": "أصغر وأخف قطاع سحاب، للفتحات الصغيرة", "note": ""}, {"b": "alumil", "n": "M940 Mini", "f": "مفصلي", "d": "37", "dn": 37, "g": "4 – 24", "s": "130", "c": "هواء 4 / مياه 8A", "u": "بدون عزل حراري", "note": ""}, {"b": "alumil", "n": "M9400 Soft Line", "f": "مفصلي", "d": "45", "dn": 45, "g": "4 – 39", "s": "180", "c": "هواء 4 / مياه E750 / رياح C5 / 36 ديسيبل", "u": "بدون عزل حراري", "note": ""}, {"b": "alumil", "n": "M15000", "f": "مفصلي", "d": "50 (الضلفة 59)", "dn": 50, "g": "4 – 47", "s": "180", "c": "هواء 4 / مياه E1050 / سرقة RC2", "u": "بدون عزل حراري، ثلاثة مستويات جوانات EPDM", "note": ""}, {"b": "alumil", "n": "M9660", "f": "مفصلي", "d": "56 (الضلفة 63.5)", "dn": 56, "g": "20 – 49", "s": "180", "c": "هواء 4 / مياه E1650 / 45 ديسيبل / RC2", "u": "عزل حراري بولي أميد 24 مم، Uf 1.8–2.5", "note": ""}, {"b": "alumil", "n": "S67", "f": "مفصلي", "d": "67 (الضلفة 75)", "dn": 67, "g": "حتى 58", "s": "180", "c": "هواء 4 / مياه E1200 / رياح C5", "u": "بولي أميد 30 مم، Uf 1.1–2.6", "note": ""}, {"b": "alumil", "n": "S77", "f": "مفصلي", "d": "77", "dn": 77, "g": "24 – 72", "s": "180", "c": "هواء 4 / مياه E1350 / رياح C5-B5", "u": "بولي أميد 40 مم، Uw 0.85–2.42", "note": ""}, {"b": "alumil", "n": "M9800 فولدينج", "f": "مفصلي", "d": "—", "dn": 0, "g": "24 – 32", "s": "80", "c": "—", "u": "باب مطوي معلق، عرض ضلفة حتى 1.0 م وارتفاع حتى 2.5 م", "note": ""}, {"b": "alumil", "n": "P100 بارتشن", "f": "كرتن وول", "d": "70 (الظاهر 39)", "dn": 39, "g": "5+5 أو 10+10", "s": "—", "c": "عزل صوت 45 ديسيبل", "u": "بارتشن مكاتب، قطاع مخفي للأسلاك", "note": ""}, {"b": "alumil", "n": "M8200 درابزين", "f": "شيش", "d": "—", "dn": 0, "g": "5+5 إلى 12+12", "s": "—", "c": "حمل خطي 4.0 كيلونيوتن/م", "u": "درابزين زجاج بدون إطار، ارتفاع حتى 1.6 م", "note": ""}, {"b": "valve", "n": "V170", "f": "سحاب", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "حلوق بسكتين، وحلق خارجي بحاجز ناموس مدمج", "note": "كتالوج فالفيه رسومات مش جداول؛ رقم القطاع مش عمق."}, {"b": "valve", "n": "V140 رويال", "f": "سحاب", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "سحاب للشبابيك والأبواب", "note": "كتالوج فالفيه رسومات مش جداول؛ رقم القطاع مش عمق."}, {"b": "valve", "n": "V120", "f": "مفصلي", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "شبابيك وأبواب مفصلي، مع خيار حلق خارجي بغطاء ديكوري", "note": ""}, {"b": "valve", "n": "MV100 ميني فالف", "f": "سحاب", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "قطاع سحاب مدمج", "note": ""}, {"b": "valve", "n": "MV200 ميني فالف", "f": "مفصلي", "d": "غير منشور", "dn": 0, "g": "—", "s": "—", "c": "غير منشور", "u": "قطاع مفصلي مدمج", "note": ""}];
const PROF_ROLES={"سحاب": [["حلق أفقي", "إطار الفتحة فوق وتحت"], ["حلق رأسي", "إطار الفتحة على الجنبين"], ["سكينة", "أسفل الضلفة، وفيها العجل"], ["عادة", "أعلى الضلفة"], ["قايم الضلفة", "جنب الضلفة"], ["رباط", "تعشيق الضلفتين في النص"], ["وسط / مفصل", "قسمة الفتحة لفتحتين"], ["عتبة / سكة", "سكة الجرار (ألومنيوم أو استانلس)"], ["إطار سلك", "حلق السلك لو مدمج"], ["غطاء / طبة", "تغطية المسامير والتثبيت"]], "مفصلي": [["حلق", "إطار الفتحة"], ["ضلفة", "بروفيل الضلفة نفسه"], ["قايم الضلفة", "جنب الضلفة"], ["عادة الضلفة", "أعلى الضلفة"], ["سكينة الضلفة", "أسفل الضلفة"], ["وسط / مفصل", "قسمة الفتحة"], ["شبك زجاج", "بيز الزجاج والجوان"], ["عتبة", "أسفل الفتحة"]], "كرتن وول": [["قائم (Mullion)", "رأسي بين الألواح"], ["عارضة (Transom)", "أفقي بين الألواح"], ["غطاء ضغط", "تثبيت الزجاج من بره"], ["شبك زجاج", "بيز وجوان الزجاج"], ["وصلة زاوية", "زوايا الواجهة"]], "سلك": [["حلق سلك", "إطار السلك"], ["قايم سلك", "جنب الضلفة"], ["عادة سلك", "أعلى الضلفة"], ["سكينة سلك", "أسفل الضلفة"], ["شبكة", "السلك نفسه (كيتو أو شبك حشرات)"]], "شيش": [["حلق شيش", "إطار الشيش"], ["قايم", "جنب الريشة/الضلفة"], ["عادة", "أعلى"], ["سكينة", "أسفل"], ["شبكة / سلك", "الشبكة أو السلك"]], "كاسرات": [["حلق كاسرة", "إطار الكاسرة"], ["ريشة", "الريشة نفسها (60–200 مم)"], ["محور / مفصل", "محور دوران الريشة"], ["مشبك", "تثبيت زاوية الريشة"]], "معارض": [["قطاع رأسي", "قايم الجناح"], ["قطاع أفقي", "عادة الجناح"], ["وصلة", "ربط القطاعات الثمانية"]]};
const ACC=[["حركة", "عجل / بكر جرار", "عجل جرار، كراسي عجل", "يحمل الضلف السحاب ويحدد نعومة وهدوء الانزلاق", "ضلفة السحاب (٢ لكل ضلفة، و٤ للضلفة العريضة)", "Giesse · Savio · Fapim · Kinlong · ألوميل · محلي", "طقم/ضلفة"], ["حركة", "ليفت آند سلايد", "ليفت آند سلايد", "يرفع الضلفة الثقيلة عن جواناتها لتنزلق، وينزلها تعزل", "أبواب وضلف سحاب تقيلة (مشاريع وأبواب بلكونات كبيرة)", "Roto · Siegenia · GU · MACO · ألوميل · Giesse · Savio", "طقم/ضلفة"], ["حركة", "عجل شبك", "عجل سلك", "حركة ضلفة السلك", "ضلفة السلك السحاب", "محلي · Giesse · Kinlong", "طقم/ضلفة"], ["تأمين", "كالون متعدد النقاط", "كالون، كوالين", "يقفل الضلفة في كذا نقطة للأمان والعزل", "ضلفة السحاب والمفصلي", "Domus · GU · Roto · Siegenia · MACO · Fapim · Savio · Kinlong", "١ لكل ضلفة"], ["تأمين", "سلندر", "كوالين بمفتاح، سلندر", "الجزء اللي بيفتح بالمفتاح", "الأبواب والفتحات اللي محتاجة مفتاح", "Domus · Kale", "١ للكالون"], ["تأمين", "سبانيوليت", "سبانيوليت", "قفل بذراع على الضلفة المفصلية", "الشبابيك المفصلي والقلاب", "Domus · Alpha · Savio · Giesse", "١ لكل ضلفة"], ["تأمين", "كالون شبك", "قفل سلك", "يقفل ضلفة السلك", "ضلفة السلك", "محلي · Kinlong", "١ لكل ضلفة"], ["فتح", "مفصلات ظاهرة", "مفصلة، مفصلي", "تحمل الضلفة المفصلية وتدورها", "ضلفة المفصلي والأبواب", "Giesse · Sobinco · Savio · Fapim · Kinlong · ألوميل", "٣ لكل ضلفة (٢ للصغيرة)"], ["فتح", "مفصلات مخفية", "مفصلة مخفية", "مفصلة مش باينة من بره، بضبط ثلاثي الأبعاد", "أبواب وشبابيك مفصلي عايزة شكل نضيف", "Giesse C.H.I.C. · Sobinco · ألوميل", "٣ لكل ضلفة"], ["فتح", "ميكانيزم قلاب مفصلي", "قلاب، ميكانيزم قلاب", "يفتح للداخل كباب ويميل للتهوية الآمنة", "شباك قلاب مفصلي", "Roto · Siegenia · GU · MACO · Giesse · Savio · Sobinco · Fapim", "طقم لكل ضلفة"], ["فتح", "مزاليج / ترباس", "مزاج، ترباس", "تثبيت الضلفة المقفولة", "الضلفة الثابتة والمفصلية", "محلي · Giesse · Domus", "١ لكل ضلفة"], ["فتح", "ذراع باب / بانيك بار", "ذراع، بانيك بار", "فتح الباب بالزق وفي الطوارئ", "أبواب المحلات والمخارج", "Savio · Giesse · Fapim · GEZE · dormakaba", "١ لكل باب"], ["إمساك", "مقبض / أوكر / يد", "أوكر، يد شباك، مقبض", "تشغيل القفل، وبعضه يمنع الفتح من بره", "كل ضلفة بتتفتح", "HOPPE · Giesse · Alpha · Savio · Sobinco · Fapim · Kinlong", "١ لكل ضلفة"], ["عزل", "كاوتش EPDM (جوان)", "كاوتش، جوان", "يمنع التراب والمية والصوت ويهدّي الغلق", "حلق وضلفة كل الأنظمة، وأهم في المفصلي", "PS · MAC · ألوميل (جوانات البيت نفسه)", "بالمتر — حسب محيط الضلفة"], ["عزل", "فرش (شريط شعر)", "فرش، فرش تراي فين", "يسهل الانزلاق ويسد الفراغ في السحاب", "مجاري الضلف السحاب (صفين غالباً)", "بيوت الأنظمة · مستورد", "بالمتر — حسب طول المجرى"], ["عزل", "سيليكون", "سيليكون", "سد الفراغ بين الحلق والحيطة وحواف الزجاج", "تركيب الحلق والزجاج", "محلي ومستورد", "أنبوبة لكل فتحة تقريباً"], ["تجميع", "زوايا ومسامير زنق", "زاوية، كورنر", "تربط قطاعات الحلق والضلفة في الزاوية", "كل زاوية في الحلق والضلفة", "محلي · بيوت الأنظمة", "٤ لكل حلق و٤ لكل ضلفة (تقريبي)"], ["تجميع", "برشام / مسامير تثبيت", "برشام، مسامير", "تثبيت الاكسسوار والغطيان", "كل الفتحات", "محلي", "حسب الشغل"], ["تجميع", "عتبة / سكة", "عتبة، سكة جرار", "مسار الضلفة السفلية", "السحاب (ألومنيوم أو استانلس)", "بيوت الأنظمة · ورش استانلس", "بالمتر — بعرض الفتحة"], ["تجميع", "غطاء / طبة", "غطا، طبة", "تغطية المسامير وشكل نضيف", "حلق وضلفة", "بيوت الأنظمة", "حسب الطول"], ["شبك", "سلك حشرات (كيتو) وشبك مصيدة رمال", "سلك، كيتو، ناموسية", "يمنع الحشرات والرمل مع التهوية", "ضلفة السلك والفتحات الساحلية", "MAC سلك كيتو · محلي", "بالمتر المربع"]];
const PF_KEY="btaa-prof-v1", AC_KEY="btaa-acc-v1";
let PFED={};try{PFED=JSON.parse(localStorage.getItem(PF_KEY))||{}}catch(e){PFED={}}
let ACED={};try{ACED=JSON.parse(localStorage.getItem(AC_KEY))||{}}catch(e){ACED={}}
function pfSave(){try{localStorage.setItem(PF_KEY,JSON.stringify(PFED))}catch(e){}}
function acSave(){try{localStorage.setItem(AC_KEY,JSON.stringify(ACED))}catch(e){}}
function pfId(s){return s.b+"|"+s.n}
function pfO(id){return PFED[id]||{}}
function pfV(id,k,def){const o=pfO(id);return (o[k]===undefined||o[k]==="")?def:o[k]}
function pfCode(id,role){const o=pfO(id);const c=(o.codes||{})[role];return c||""}

function svgProf(s){
  const D=parseFloat(pfV(pfId(s),"dn",s.dn))||0;
  const G=parseFloat(String(pfV(pfId(s),"g",s.g)).replace(/[^0-9.]/g,""))||0;
  const W=150,H=118;
  const frameW=D?Math.max(26,Math.min(52,18+D*0.22)):34;
  const sashW=D?Math.max(20,frameW*0.72):24;
  const x0=8,y0=20,fh=76;
  const gth=G?Math.max(3,Math.min(10,G*0.35)):4;
  const x1=x0+frameW+10, x2=x1+sashW;
  const glx=x2+8;
  let t="";
  t+='<rect x="'+x0+'" y="'+y0+'" width="'+frameW+'" height="'+fh+'" rx="3" fill="#e8e4d6" stroke="#8a8478" stroke-width="1.4"/>';
  t+='<rect x="'+(x0+4)+'" y="'+(y0+4)+'" width="'+(frameW-8)+'" height="'+(fh-8)+'" rx="2" fill="#fff" stroke="#c9c3b2" stroke-width="1"/>';
  t+='<rect x="'+x1+'" y="'+(y0+10)+'" width="'+sashW+'" height="'+(fh-20)+'" rx="3" fill="#e8e4d6" stroke="#8a8478" stroke-width="1.4"/>';
  t+='<rect x="'+(x1+4)+'" y="'+(y0+14)+'" width="'+(sashW-8)+'" height="'+(fh-28)+'" rx="2" fill="#fff" stroke="#c9c3b2" stroke-width="1"/>';
  t+='<rect x="'+glx+'" y="'+(y0+12)+'" width="'+gth+'" height="'+(fh-24)+'" fill="#bcd7e6" stroke="#7fa8bf" stroke-width="0.8"/>';
  t+='<line x1="'+(x2+2)+'" y1="'+(y0+fh/2)+'" x2="'+glx+'" y2="'+(y0+fh/2)+'" stroke="#7fa8bf" stroke-width="1"/>';
  const dy=y0+fh+13;
  t+='<line x1="'+x0+'" y1="'+dy+'" x2="'+(x0+frameW)+'" y2="'+dy+'" stroke="#b58a00" stroke-width="1"/>';
  t+='<line x1="'+x0+'" y1="'+(dy-4)+'" x2="'+x0+'" y2="'+(dy+4)+'" stroke="#b58a00" stroke-width="1"/>';
  t+='<line x1="'+(x0+frameW)+'" y1="'+(dy-4)+'" x2="'+(x0+frameW)+'" y2="'+(dy+4)+'" stroke="#b58a00" stroke-width="1"/>';
  t+='<text x="'+(x0+frameW/2)+'" y="'+(dy+13)+'" text-anchor="middle" font-size="11" fill="#8a6d00">'+(D?D+" مم":"؟")+'</text>';
  t+='<text x="'+(x0+frameW/2)+'" y="'+(y0-6)+'" text-anchor="middle" font-size="10" fill="#6b6659">حلق</text>';
  t+='<text x="'+(x1+sashW/2)+'" y="'+(y0+4)+'" text-anchor="middle" font-size="10" fill="#6b6659">ضلفة</text>';
  t+='<text x="'+(glx+gth+4)+'" y="'+(y0+8)+'" font-size="9" fill="#6b6659">زجاج</text>';
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" height="112" role="img" aria-label="مقطع تخطيطي">'+t+'</svg>';
}

function pfCard(s){
  const id=pfId(s);
  const roles=PROF_ROLES[s.f]||PROF_ROLES["سحاب"];
  const br=PROF_BRANDS.filter(b=>b.id===s.b)[0]||{n:s.b,src:""};
  let rows="";
  roles.forEach(r=>{
    const c=pfCode(id,r[0]);
    rows+='<tr><td>'+r[0]+'</td><td><input class="pf-in" data-pf="code" data-id="'+id+'" data-role="'+r[0]+'" value="'+(c?esc(c):"")+'" placeholder="من الكتالوج" style="width:96px"></td><td class="mut" style="font-size:12px">'+r[1]+'</td></tr>';
  });
  return '<div class="card pf-card" data-f="'+s.f+'" data-b="'+s.b+'" data-txt="'+(s.n+" "+s.f+" "+br.n+" "+s.u).toLowerCase()+'">'
   +'<div style="display:grid;grid-template-columns:118px 1fr;gap:12px;align-items:start">'
   +'<div><div style="background:#fbfaf5;border:1px solid var(--line2);border-radius:14px;padding:4px">'+svgProf(s)+'</div><div class="mut" style="font-size:10.5px;text-align:center;margin-top:2px">رسم تخطيطي</div></div>'
   +'<div><h3 style="margin:0 0 4px;font-size:16px">'+esc(s.n)+' <span class="tag">'+esc(s.f)+'</span></h3>'
   +'<div class="kv" style="grid-template-columns:1fr 1fr;margin:4px 0">'
   +'<div>عمق الحلق<b><input class="pf-in" data-pf="d" data-id="'+id+'" value="'+esc(String(pfV(id,"d",s.d)))+'" style="width:100%;font-size:14px"></b></div>'
   +'<div>أقصى سمك زجاج<b><input class="pf-in" data-pf="g" data-id="'+id+'" value="'+esc(String(pfV(id,"g",s.g)))+'" style="width:100%;font-size:14px"></b></div>'
   +'<div>أقصى وزن ضلفة (كجم)<b><input class="pf-in" data-pf="s" data-id="'+id+'" value="'+esc(String(pfV(id,"s",s.s)))+'" style="width:100%;font-size:14px"></b></div>'
   +'<div>التصنيف المنشور<b style="font-size:13px">'+esc(s.c)+'</b></div>'
   +'</div>'
   +'<p class="mut" style="font-size:12.5px;margin:2px 0 8px">'+esc(s.u)+(s.note?' <span style="color:#b58a00">('+esc(s.note)+')</span>':'')+'</p>'
   +'<button class="b sec pf-more" data-id="'+id+'">القطاعات وأكوادها</button>'
   +(br.src?' <a class="mut" style="font-size:12px" href="'+br.src+'" target="_blank" rel="noopener">دليل الشركة</a>':'')
   +'</div></div>'
   +'<div class="pf-detail hide" id="pfd-'+id.replace(/[^A-Za-z0-9]/g,"_")+'"><table style="margin-top:10px"><thead><tr><th>القطاع</th><th>الكود</th><th>وظيفته</th></tr></thead><tbody>'+rows+'</tbody></table>'
   +'<p class="mut" style="font-size:11.5px;margin:6px 0 0">الأكواد دي بتتكتب مرة واحدة وبتتحفظ على جهازك.</p></div>'
   +'</div>';
}

function pfList(){
  const list=document.getElementById("pfList");if(!list)return;
  const q=(document.getElementById("pfQ")||{}).value||"";
  const fam=(document.getElementById("pfFam")||{}).value||"الكل";
  const brd=(document.getElementById("pfBrand")||{}).value||"الكل";
  const qq=q.trim().toLowerCase();
  let out="";
  PROF_BRANDS.forEach(b=>{
    if(brd!=="الكل"&&b.id!==brd)return;
    const rows=PROF.filter(s=>s.b===b.id&&(fam==="الكل"||s.f===fam));
    let cards="";
    rows.forEach(s=>{
      const id=pfId(s);
      const hay=(s.n+" "+s.f+" "+s.u+" "+Object.values(pfO(id).codes||{}).join(" ")).toLowerCase();
      if(qq&&hay.indexOf(qq)<0)return;
      cards+=pfCard(s);
    });
    if(!cards)return;
    out+='<div class="card" style="background:#fffdf6"><h2 style="margin:0 0 2px">'+esc(b.n)+'</h2><p class="mut" style="font-size:12.5px;margin:0">'+rows.length+' قطاع في الكتالوج</p></div>'+cards;
  });
  if(!out)out='<div class="card"><p class="mut">مفيش نتايج. جرّب كلمة تانية أو غيّر الفلتر.</p></div>';
  list.innerHTML=out;
}

function renderProf(){
  const sec=document.getElementById("t-prof");if(!sec)return;
  if(!sec.dataset.built){
    const fams=["الكل","سحاب","مفصلي","كرتن وول","سلك","شيش","كاسرات","معارض"];
    let opts="";fams.forEach(f=>{opts+='<option>'+f+'</option>'});
    let bopts='<option>الكل</option>';PROF_BRANDS.forEach(b=>{bopts+='<option value="'+b.id+'">'+esc(b.n)+'</option>'});
    sec.innerHTML='<div class="card"><h2 style="margin:0 0 6px">كتالوج القطاعات</h2>'
     +'<p class="mut" style="font-size:13px;margin:0 0 10px">كل قطاع في السوق المصري بنوعه وعمقه وأقصى زجاج ووزن ضلفة، وجانبه مقطع تخطيطي. العمق والزجاج منشورين من الشركة؛ أكواد القطاعات ووزن المتر بتتكتب من كتالوج الشركة أو كراسة الورشة وبتتحفظ على جهازك.</p>'
     +'<div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">'
     +'<div class="f"><label for="pfQ">ابحث</label><input id="pfQ" type="search" placeholder="جامبو، تانجو، PS، مفصلي، M14600..."></div>'
     +'<div class="f"><label for="pfFam">النوع</label><select id="pfFam">'+opts+'</select></div>'
     +'<div class="f" style="grid-column:1/-1"><label for="pfBrand">الشركة</label><select id="pfBrand">'+bopts+'</select></div>'
     +'</div></div><div id="pfList"></div>';
    sec.dataset.built="1";
  }
  pfList();
}

function renderAcc(){
  const sec=document.getElementById("t-acc");if(!sec)return;
  if(!sec.dataset.built){
    sec.innerHTML='<div class="card"><h2 style="margin:0 0 6px">كتالوج الإكسسوارات</h2>'
     +'<p class="mut" style="font-size:13px;margin:0 0 10px">كل إكسسوار في الوميتال: اسمه في السوق، وظيفته، بيتحط فين، والماركات المعروفة. العدد لكل ضلفة أو وحدة قابل للتعديل وبيتحفظ.</p>'
     +'<div class="f"><label for="acQ">ابحث</label><input id="acQ" type="search" placeholder="عجل، كالون، كاوتش، فرش، زوايا، سلك..."></div></div><div id="acList"></div>';
    sec.dataset.built="1";
  }
  acList();
}

function acList(){
  const list=document.getElementById("acList");if(!list)return;
  const q=((document.getElementById("acQ")||{}).value||"").trim().toLowerCase();
  const groups={};
  ACC.forEach(a=>{(groups[a[0]]=groups[a[0]]||[]).push(a)});
  let out="";
  Object.keys(groups).forEach(g=>{
    let rows="";
    groups[g].forEach(a=>{
      const key=g+"|"+a[1];
      const hay=(a.join(" ")).toLowerCase();
      if(q&&hay.indexOf(q)<0)return;
      const qv=(ACED[key]===undefined?a[6]:ACED[key]);
      rows+='<tr><td><b>'+esc(a[1])+'</b><div class="mut" style="font-size:11.5px">'+esc(a[2])+'</div></td>'
        +'<td style="font-size:12.5px">'+esc(a[3])+'</td>'
        +'<td style="font-size:12.5px">'+esc(a[4])+'</td>'
        +'<td style="font-size:11.5px" class="mut">'+esc(a[5])+'</td>'
        +'<td><input class="ac-in" data-key="'+key+'" value="'+esc(qv)+'" style="width:86px;font-size:12px"></td></tr>';
    });
    if(!rows)return;
    out+='<div class="card"><h3 style="margin:0 0 6px">'+esc(g)+'</h3><div class="scroll"><table><thead><tr><th>الإكسسوار</th><th>وظيفته</th><th>بيتحط فين</th><th>ماركات</th><th>العدد</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>';
  });
  if(!out)out='<div class="card"><p class="mut">مفيش نتايج.</p></div>';
  list.innerHTML=out;
}

document.addEventListener("input",e=>{
  const t=e.target;
  if(t.id==="pfQ"||t.id==="pfFam"||t.id==="pfBrand"){pfList();return}
  if(t.id==="acQ"){acList();return}
  if(t.classList&&t.classList.contains("pf-in")){
    const id=t.dataset.id,f=t.dataset.pf;
    if(f==="code"){const o=PFED[id]||(PFED[id]={});o.codes=o.codes||{};o.codes[t.dataset.role]=t.value.trim();pfSave();return}
    const o=PFED[id]||(PFED[id]={});o[f]=t.value.trim();pfSave();
    if(f==="dn"||f==="d"||f==="g"){const card=t.closest(".pf-card");if(card){const i=PROF.findIndex(s=>pfId(s)===id);if(i>=0){const tmp=document.createElement("div");tmp.innerHTML=pfCard(PROF[i]);card.innerHTML=tmp.firstChild.innerHTML}}}
    return;
  }
  if(t.classList&&t.classList.contains("ac-in")){ACED[t.dataset.key]=t.value.trim();acSave();return}
});
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.id==="pfFam"||t.id==="pfBrand")pfList();
});
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.classList&&t.classList.contains("pf-more")){
    const d=document.getElementById("pfd-"+t.dataset.id.replace(/[^A-Za-z0-9]/g,"_"));
    if(d){d.classList.toggle("hide");t.textContent=d.classList.contains("hide")?"القطاعات وأكوادها":"إخفاء القطاعات"}
  }
});
;
/* ================= استيراد من المصمم (المطبخ) ================= */
const KIT_KEY="btaa-kit-v1";
let KIT={project:"",units:[],w:{},codes:{}};
try{const st=JSON.parse(localStorage.getItem(KIT_KEY));if(st&&st.units){KIT=st;KIT.w=KIT.w||{};KIT.codes=KIT.codes||{}}}catch(e){}
function kitSave(){try{localStorage.setItem(KIT_KEY,JSON.stringify(KIT))}catch(e){}}
function kitMsg(h){const e=document.getElementById("kitMsg");if(e)e.innerHTML=h||""}
function kitM(mm){return (mm/1000).toFixed(2)}
function kitParse(txt){
  let d;
  try{d=JSON.parse(txt)}catch(e){return {err:"النص مش JSON صحيح: "+e.message}}
  if(!d||!Array.isArray(d.units))return {err:"الملف لازم يكون فيه units (لستة وحدات)."}
  const units=[];
  for(let i=0;i<d.units.length;i++){
    const u=d.units[i];
    if(!u||!Array.isArray(u.pieces))return {err:"الوحدة رقم "+(i+1)+" مفيهاش pieces."};
    const pieces=[];
    for(let j=0;j<u.pieces.length;j++){
      const p=u.pieces[j]||{};
      const len=Number(p.length_mm),q=Math.floor(Number(p.qty));
      if(!p.profile||!isFinite(len)||len<=0||!(q>0))return {err:"قطعة ناقصة في الوحدة "+(i+1)+": لازم profile و length_mm و qty."};
      pieces.push({profile:String(p.profile).trim(),code:String(p.code||"").trim(),len:len,qty:q});
    }
    units.push({unit:String(u.unit||("وحدة "+(i+1))),type:String(u.type||""),color:String(u.color||"أبيض"),pieces:pieces});
  }
  return {project:String(d.project||"مشروع"),units:units};
}
function kitImport(){
  const ta=document.getElementById("kitPaste");
  const r=kitParse((ta&&ta.value)||"");
  if(r.err){kitMsg('<div class="banner bad">'+esc(r.err)+'</div>');return}
  KIT.project=r.project;KIT.units=r.units;
  KIT.codes=KIT.codes||{};
  kitSave();kitMsg('<div class="banner ok">تم الاستيراد: '+r.units.length+' وحدة.</div>');kitOut();
}
function kitExample(){
  const ex={project:"مطبخ-1",units:[{unit:"وحدة 1",type:"سفلية",color:"أبيض",pieces:[{profile:"H-45",code:"",length_mm:720,qty:2},{profile:"S-19",code:"",length_mm:560,qty:4}]}]};
  const ta=document.getElementById("kitPaste");if(ta)ta.value=JSON.stringify(ex,null,1);
  kitMsg("");
}
function kitClear(){
  KIT={project:"",units:[],w:KIT.w||{},codes:{}};kitSave();
  const ta=document.getElementById("kitPaste");if(ta)ta.value="";
  kitMsg("");kitOut();
}
function kitCalc(){
  const g={};
  KIT.units.forEach(u=>{
    (u.pieces||[]).forEach(p=>{
      const k=p.profile+"||"+u.color;
      const G=g[k]||(g[k]={profile:p.profile,color:u.color,items:{},units:[]});
      const ik=p.len.toFixed(2);
      const it=G.items[ik]||(G.items[ik]={len:p.len,count:0,where:{}});
      it.count+=p.qty;it.where[u.unit]=1;
      if(G.units.indexOf(u.unit)<0)G.units.push(u.unit);
      if(p.code&&!KIT.codes[p.profile]){KIT.codes[p.profile]=p.code}
    });
  });
  const bar=S.set.bar,kerf=S.set.kerf,trim=S.set.trim;
  const groups=Object.keys(g).map(k=>{
    const G=g[k];
    const items=Object.keys(G.items).map(x=>G.items[x]).sort((a,b)=>b.len-a.len);
    const lens=[];
    items.forEach(i=>{for(let c=0;c<i.count;c++)lens.push(i.len)});
    const opt=optimise(lens,bar,kerf,trim);
    const total=lens.reduce((a,x)=>a+x,0);
    const bought=opt.bars.length*bar;
    return {profile:G.profile,color:G.color,items:items,units:G.units,opt:opt,total:total,bought:bought,waste:bought-total};
  }).sort((a,b)=>(a.profile+a.color).localeCompare(b.profile+b.color,"ar"));
  return {groups:groups,bar:bar,kerf:kerf,trim:trim};
}
function kitOut(){
  const box=document.getElementById("kitOut");if(!box)return;
  if(!KIT.units.length){box.innerHTML='<div class="card"><p class="mut" style="margin:0">لسه مفيش تصميم مستورد. الزق JSON من المصمم أو ارفع الملف.</p></div>';return}
  const A=kitCalc(),gs=A.groups;
  let pieces=0,metres=0,bars=0,bought=0;
  gs.forEach(g=>{pieces+=g.items.reduce((a,i)=>a+i.count,0);metres+=g.total;bars+=g.opt.bars.length;bought+=g.bought});
  const waste=bought-metres;
  const wsum=gs.reduce((a,g)=>a+(KIT.w[g.profile]?KIT.w[g.profile]*g.total/1000:0),0);
  let h='<div class="card"><h2 style="margin:0 0 6px">'+esc(KIT.project||"مشروع")+'</h2>'
   +'<div class="kv"><div>عدد الوحدات<b>'+KIT.units.length+'</b></div><div>عدد القطع<b>'+pieces+'</b></div>'
   +'<div>إجمالي الأمتار<b>'+kitM(metres)+' م</b></div><div>عدد الأعواد<b>'+bars+'</b></div>'
   +'<div>الهالك<b>'+(bought?(waste/bought*100).toFixed(1):"0")+'% · '+kitM(waste)+' م</b></div>'
   +'<div>الوزن التقديري<b>'+(wsum?wsum.toFixed(1)+" كجم":"—")+'</b></div></div>'
   +'<p class="mut" style="font-size:12px;margin:6px 0 0">عود '+kitM(A.bar)+' م · سُمك منشار '+A.kerf+' مم'+(A.trim?' · تشطيب '+A.trim+' مم من كل طرف':'')+'</p></div>';
  gs.forEach(g=>{
    const w=KIT.w[g.profile]||"";
    const kg=w?w*g.total/1000:0;
    h+='<div class="card"><h3 style="margin:0 0 6px">'+esc(g.profile)
     +(KIT.codes[g.profile]?' <span class="mut" style="font-size:12px">كود '+esc(KIT.codes[g.profile])+'</span>':'')
     +' <span class="tag">'+esc(g.color)+'</span></h3>'
     +'<div class="kv"><div>إجمالي الأمتار<b>'+kitM(g.total)+' م</b></div><div>عدد القطع<b>'+g.items.reduce((a,i)=>a+i.count,0)+'</b></div>'
     +'<div>الأعواد<b>'+g.opt.bars.length+'</b></div><div>الهالك<b>'+(g.bought?(g.waste/g.bought*100).toFixed(1):"0")+'% · '+kitM(g.waste)+' م</b></div></div>'
     +'<div class="f" style="max-width:220px"><label>وزن المتر (كجم) — '+esc(g.profile)+'</label><input class="kit-w" data-p="'+esc(g.profile)+'" inputmode="decimal" value="'+esc(String(w))+'"></div>'
     +(w?'<p class="mut" style="font-size:12.5px;margin:2px 0 8px">الوزن التقديري: <b>'+kg.toFixed(1)+' كجم</b></p>':'<p class="mut" style="font-size:12.5px;margin:2px 0 8px">اكتب وزن المتر يتحسب الوزن.</p>');
    if(g.opt.over.length)h+='<div class="banner bad">فيه قطع أطول من العود: '+g.opt.over.map(x=>x).join("، ")+' مم</div>';
    h+='<div class="scroll"><table><tr><th class="n">الطول (مم)</th><th class="n">العدد</th><th class="n">إجمالي (م)</th><th>في وحدات</th></tr>'
     +g.items.map(i=>'<tr><td class="n"><b>'+i.len+'</b></td><td class="n">'+i.count+'</td><td class="n">'+kitM(i.len*i.count)+'</td><td class="mut">'+esc(Object.keys(i.where).join("، "))+'</td></tr>').join("")
     +'</table></div>';
    g.opt.bars.forEach((b,bi)=>{
      const segs=b.cuts.map(c=>'<i style="width:'+(c/A.bar*100).toFixed(2)+'%"></i>').join("");
      h+='<div class="mut" style="font-size:12px">عود '+(bi+1)+': '+b.cuts.join(" + ")+' ← باقي '+b.rest+' مم</div><div class="bar">'+segs+'<b style="flex:1"></b></div>';
    });
    h+='</div>';
  });
  h+='<div class="card"><h2 style="margin:0 0 6px">الوحدات</h2><div class="scroll"><table><tr><th>الوحدة</th><th>النوع</th><th>اللون</th><th class="n">قطع</th><th class="n">أمتار</th></tr>'
   +KIT.units.map(u=>{const mm=(u.pieces||[]).reduce((a,p)=>a+p.len*p.qty,0);const n=(u.pieces||[]).reduce((a,p)=>a+p.qty,0);
     return '<tr><td>'+esc(u.unit)+'</td><td class="mut">'+esc(u.type||"")+'</td><td>'+esc(u.color)+'</td><td class="n">'+n+'</td><td class="n">'+kitM(mm)+'</td></tr>'}).join("")
   +'</table></div></div>';
  box.innerHTML=h;
}
function renderKit(){
  const sec=document.getElementById("t-kit");if(!sec)return;
  if(!sec.dataset.built){
    sec.innerHTML='<div class="card noprint"><h2 style="margin:0 0 6px">استيراد من المصمم</h2>'
     +'<p class="mut" style="font-size:13px;margin:0 0 10px">صدّر قائمة القطع من برنامج المطبخ (JSON) وارفعها أو الزقها هنا. الحاسبة تجمّع بالبروفايل واللون، وتحسب الأمتار والأعواد والهالك والوزن.</p>'
     +'<div class="f"><label for="kitFile">ملف JSON من المصمم</label><input id="kitFile" type="file" accept=".json,application/json"></div>'
     +'<div class="f" style="margin-top:8px"><label for="kitPaste">أو الزق النص هنا</label><textarea id="kitPaste" rows="6" style="width:100%;font-family:ui-monospace,monospace;font-size:12px" placeholder=\'{"project":"مطبخ-1","units":[...]}\'></textarea></div>'
     +'<div class="row" style="gap:8px;margin-top:8px"><button class="b" id="kitGo">استيراد</button><button class="b sec" id="kitEx">مثال</button><button class="b sec" id="kitCl">مسح</button></div>'
     +'<div id="kitMsg" style="margin-top:8px"></div></div><div id="kitOut"></div>';
    sec.dataset.built="1";
    document.getElementById("kitGo").addEventListener("click",kitImport);
    document.getElementById("kitEx").addEventListener("click",kitExample);
    document.getElementById("kitCl").addEventListener("click",kitClear);
    document.getElementById("kitFile").addEventListener("change",e=>{
      const f=e.target.files&&e.target.files[0];if(!f)return;
      const rd=new FileReader();
      rd.onload=()=>{document.getElementById("kitPaste").value=String(rd.result||"");kitImport()};
      rd.onerror=()=>kitMsg('<div class="banner bad">مقدرتش أقرا الملف.</div>');
      rd.readAsText(f,"utf-8");
    });
  }
  kitOut();
}
document.addEventListener("input",e=>{
  const t=e.target;
  if(t.classList&&t.classList.contains("kit-w")){
    const p=t.dataset.p;const v=parseFloat(String(t.value).replace(",","."));
    if(isFinite(v)&&v>0){KIT.w[p]=v}else{delete KIT.w[p]}
    kitSave();kitOut();
  }
});
;
/* ================= تصدير ورقة القص (طباعة + CSV + واتساب) ================= */
function kitSummary(){
  const A=kitCalc(),gs=A.groups;
  let pieces=0,metres=0,bars=0,bought=0;
  gs.forEach(g=>{pieces+=g.items.reduce((a,i)=>a+i.count,0);metres+=g.total;bars+=g.opt.bars.length;bought+=g.bought});
  return {A:A,gs:gs,pieces:pieces,metres:metres,bars:bars,bought:bought,waste:bought-metres};
}
function kitCsvText(){
  const S1=kitSummary(),bar=S1.A.bar,kerf=S1.A.kerf;
  const q=v=>{const x=String(v==null?"":v);return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x};
  const rows=[];
  rows.push(["project","unit","type","color","profile","code","length_mm","qty"].join(","));
  KIT.units.forEach(u=>(u.pieces||[]).forEach(p=>{
    rows.push([KIT.project,u.unit,u.type||"",u.color,p.profile,KIT.codes[p.profile]||p.code||"",p.len,p.qty].map(q).join(","));
  }));
  rows.push("");
  rows.push(["summary","bar_mm","kerf_mm","pieces","total_m","bars","waste_m","waste_pct"].join(","));
  rows.push(["",bar,kerf,S1.pieces,(S1.metres/1000).toFixed(2),S1.bars,(S1.waste/1000).toFixed(2),(S1.bought?(S1.waste/S1.bought*100).toFixed(1):"0")].map(q).join(","));
  rows.push("");
  rows.push(["profile","color","code","total_m","pieces","bars","waste_m","waste_pct","kg_per_m","weight_kg"].join(","));
  S1.gs.forEach(g=>{
    const n=g.items.reduce((a,i)=>a+i.count,0);
    const w=KIT.w[g.profile]||"";
    rows.push([g.profile,g.color,KIT.codes[g.profile]||"",(g.total/1000).toFixed(2),n,g.opt.bars.length,(g.waste/1000).toFixed(2),(g.bought?(g.waste/g.bought*100).toFixed(1):"0"),w,w?(w*g.total/1000).toFixed(2):""].map(q).join(","));
  });
  rows.push("");
  rows.push(["cutting_plan","bar_no","profile","color","cuts_mm","rest_mm"].join(","));
  S1.gs.forEach(g=>{
    g.opt.bars.forEach((b,i)=>{
      rows.push(["",i+1,g.profile,g.color,b.cuts.join(" + "),b.rest].map(q).join(","));
    });
  });
  return rows.join("\r\n");
}
function kitWaText(){
  const S1=kitSummary();
  let t=(KIT.project||"مشروع")+" — قائمة القص\n";
  t+=S1.pieces+" قطعة · "+(S1.metres/1000).toFixed(2)+" م · "+S1.bars+" عود ("+(S1.A.bar/1000)+" م) · هالك "+(S1.waste/1000).toFixed(2)+" م ("+(S1.bought?(S1.waste/S1.bought*100).toFixed(1):"0")+"%)\n";
  t+="سُمك المنشار "+S1.A.kerf+" مم\n";
  S1.gs.forEach(g=>{
    t+="\n"+g.profile+(KIT.codes[g.profile]?" ("+KIT.codes[g.profile]+")":"")+" — "+g.color+" — "+(g.total/1000).toFixed(2)+" م · "+g.opt.bars.length+" عود";
    const w=KIT.w[g.profile];
    if(w)t+=" · "+(w*g.total/1000).toFixed(1)+" كجم";
    t+="\n";
    t+=g.items.map(i=>i.len+" × "+i.count).join(" · ")+"\n";
    g.opt.bars.forEach((b,i)=>{t+="عود "+(i+1)+": "+b.cuts.join(" + ")+" ← باقي "+b.rest+" مم\n"});
  });
  return t;
}
function kitCsv(){
  const txt="\ufeff"+kitCsvText();
  try{
    const b=new Blob([txt],{type:"text/csv;charset=utf-8"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(b);
    a.download=(KIT.project||"cutlist").replace(/[^\w\u0600-\u06FF-]+/g,"-")+"-cutlist.csv";
    document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
  }catch(e){
    const d=document.getElementById("kitShare");if(d){d.classList.remove("hide");d.innerHTML='<div class="banner warn">المتصفح منع التنزيل. انسخ النص من هنا:</div><textarea rows="10" style="width:100%;font-size:12px" dir="ltr">'+esc(kitCsvText())+'</textarea>'}
  }
}
function kitWa(){
  const d=document.getElementById("kitShare");if(!d)return;
  const t=kitWaText();
  d.classList.remove("hide");
  d.innerHTML='<div class="card" style="margin-top:10px"><h3 style="margin:0 0 6px">نص واتساب جاهز</h3>'
   +'<textarea id="kitWaBox" rows="12" style="width:100%;font-size:12.5px">'+esc(t)+'</textarea>'
   +'<div class="row" style="gap:8px;margin-top:8px"><button class="b sec" id="kitWaCopy">انسخ</button>'
   +'<a class="b" style="text-decoration:none" href="https://wa.me/?text='+encodeURIComponent(t)+'" target="_blank" rel="noopener">افتح واتساب</a></div></div>';
  const c=document.getElementById("kitWaCopy");
  if(c)c.addEventListener("click",()=>{
    const b=document.getElementById("kitWaBox");
    b.select();
    let ok=false;
    try{ok=document.execCommand("copy")}catch(e){}
    if(!ok&&navigator.clipboard){navigator.clipboard.writeText(b.value);ok=true}
    c.textContent=ok?"اتنسخ":"مقدرتش أنسخ — انسخه بإيدك";
  });
}
function kitToolbar(){
  const sec=document.getElementById("t-kit");
  if(!sec||!sec.dataset.built)return;
  if(document.getElementById("kitTools"))return;
  const first=sec.querySelector(".card");
  if(!first)return;
  const bar=document.createElement("div");
  bar.id="kitTools";
  bar.className="row noprint";
  bar.style.cssText="gap:8px;margin-top:10px";
  bar.innerHTML='<button class="b" id="kitPrint">طباعة ورقة القص</button><button class="b sec" id="kitCsv">تنزيل CSV</button><button class="b sec" id="kitWa">نص واتساب</button>';
  first.appendChild(bar);
  const sh=document.createElement("div");
  sh.id="kitShare";sh.className="hide";
  first.appendChild(sh);
  document.getElementById("kitPrint").addEventListener("click",()=>window.print());
  document.getElementById("kitCsv").addEventListener("click",kitCsv);
  document.getElementById("kitWa").addEventListener("click",kitWa);
  const ta=document.getElementById("kitPaste");if(ta)ta.setAttribute("dir","ltr");
}
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.closest&&t.closest("nav button")){setTimeout(kitToolbar,60)}
},true);
const st=document.createElement("style");
st.textContent="@media print{#t-kit .f,#t-kit .noprint,#t-kit textarea{display:none!important}#t-kit .bar{background:#eee!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}#t-kit .bar i{background:#f5c21b!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}}";
document.head.appendChild(st);
;
/* ============ نظام مطبخ في المكتبة + ربط المصمم ============ */
const KL_KEY="btaa-kitlib-v1";
let KITLIB=[];
try{const a=JSON.parse(localStorage.getItem(KL_KEY));if(Array.isArray(a))KITLIB=a}catch(e){KITLIB=[]}
function klSave(){try{localStorage.setItem(KL_KEY,JSON.stringify(KITLIB))}catch(e){}}
function klFind(n){for(let i=0;i<KITLIB.length;i++){if(KITLIB[i].n===n)return KITLIB[i]}return null}
function klSync(){
  (KIT.units||[]).forEach(u=>{(u.pieces||[]).forEach(p=>{
    const e=klFind(p.profile);
    if(!e){KITLIB.push({n:p.profile,role:"",code:p.code||"",kgm:(KIT.w&&KIT.w[p.profile])||""})}
    else if(p.code&&!e.code){e.code=p.code}
  })});
  klSave();
}
function klDraw(){
  const box=document.getElementById("kitLibRows");if(!box)return;
  if(!KITLIB.length){box.innerHTML='<p class="mut" style="margin:0">مفيش بروفايلات لسه. زوّد بروفايل، أو استورد تصميم والمصمم بيبعت بروفايلاته لوحده.</p>';return}
  const roles=["—","جسم","ضلفة","درج","فيبر","حشو","أخرى"];
  box.innerHTML=KITLIB.map((p,i)=>{
    const r=p.role||"";
    return '<div class="line" data-kli="'+i+'"><div class="grid" style="grid-template-columns:1.2fr .9fr .8fr .9fr auto;gap:6px">'
     +'<div><label>البروفايل</label><input data-kl="n" data-i="'+i+'" value="'+esc(p.n||"")+'"></div>'
     +'<div><label>الدور</label><select data-kl="role" data-i="'+i+'">'+roles.map(x=>'<option'+(r===x||(x==="—"&&!r)?" selected":"")+'>'+x+'</option>').join("")+'</select></div>'
     +'<div><label>الكود</label><input data-kl="code" data-i="'+i+'" value="'+esc(p.code||"")+'"></div>'
     +'<div><label>وزن المتر (كجم)</label><input data-kl="kgm" data-i="'+i+'" inputmode="decimal" value="'+esc(p.kgm||"")+'"></div>'
     +'<div style="align-self:end"><button class="b red sm" data-kldel="'+i+'">حذف</button></div></div></div>';
  }).join("");
}
function kitLibCard(){
  const el=document.getElementById("t-lib");if(!el)return;
  const old=document.getElementById("kitLibCard");if(old)old.remove();
  const d=document.createElement("div");
  d.className="card";d.id="kitLibCard";
  d.innerHTML='<h2 style="margin:0 0 6px">نظام مطبخ (قطع مباشرة)</h2>'
   +'<p class="mut" style="font-size:13px;margin:0 0 8px">بروفايلات المطبخ اللي المصمم بيستخدمها (جسم، ضلفة، درج، فيبر). دي بتتاخد من الاستيراد لوحدها، وتقدر تظبط الكود ووزن المتر هنا مرة واحدة — والحاسبة تستخدمهم في الأمتار والوزن من غير أي تخصيم.</p>'
   +'<div id="kitLibRows"></div>'
   +'<div class="row" style="gap:8px;margin-top:8px"><button class="b sec" id="kitLibAdd">+ بروفايل</button></div>';
  el.appendChild(d);
  klDraw();
  document.getElementById("kitLibAdd").addEventListener("click",()=>{
    KITLIB.push({n:"",role:"",code:"",kgm:""});klSave();klDraw();
  });
}
document.addEventListener("input",e=>{
  const t=e.target;if(!t.dataset||!t.dataset.kl)return;
  const i=parseInt(t.dataset.i,10);if(!(i>=0&&i<KITLIB.length))return;
  const f=t.dataset.kl,v=t.value.trim();
  if(f==="n"){
    const oldn=KITLIB[i].n;KITLIB[i].n=v;
    if(oldn&&KIT.w&&KIT.w[oldn]!==undefined&&v){KIT.w[v]=KIT.w[oldn];delete KIT.w[oldn];kitSave()}
  }else if(f==="kgm"){
    const num=parseFloat(String(v).replace(",","."));
    KITLIB[i].kgm=isFinite(num)&&num>0?v:"";
    KIT.w=KIT.w||{};
    if(isFinite(num)&&num>0){KIT.w[KITLIB[i].n]=num}else{delete KIT.w[KITLIB[i].n]}
    kitSave();
  }else{KITLIB[i][f]=v}
  klSave();
  if(document.getElementById("kitOut")&&KIT.units.length){try{kitOut()}catch(e){}}
});
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.kldel!==undefined){
    const i=parseInt(t.dataset.kldel,10);
    if(i>=0&&i<KITLIB.length){KITLIB.splice(i,1);klSave();klDraw()}
  }
});
/* ---- ربط المصمم: نفس صيغة JSON، إما لينك أو لصق ---- */
function kitB64Dec(s){
  s=String(s).replace(/-/g,"+").replace(/_/g,"/");
  while(s.length%4)s+="=";
  const bin=atob(s);const arr=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
  return new TextDecoder().decode(arr);
}
function kitFromLink(){
  let m=location.search.match(/[?&]kit=([^&]*)/)||location.hash.match(/[#&]kit=([^&]*)/);
  if(!m||!m[1])return false;
  let raw="";
  try{raw=decodeURIComponent(m[1])}catch(e){raw=m[1]}
  if(raw.trim().charAt(0)!=="{"){try{raw=kitB64Dec(raw)}catch(e){return false}}
  const r=kitParse(raw);
  if(r.err){window.__kitLinkErr=r.err;return false}
  KIT.project=r.project;KIT.units=r.units;
  kitSave();klSync();
  window.__kitFromLink=true;
  return true;
}
function kitLink(){
  const data=JSON.stringify({project:KIT.project,units:KIT.units});
  const url=location.origin+location.pathname+"?kit="+encodeURIComponent(data);
  const d=document.getElementById("kitShare");
  if(d){
    d.classList.remove("hide");
    d.innerHTML='<div class="card" style="margin-top:10px"><h3 style="margin:0 0 6px">لينك التصميم</h3>'
     +'<p class="mut" style="font-size:12.5px;margin:0 0 6px">اللينك ده فيه التصميم كله. أي حد يفتحه على نفس اللينك الحاسبة تستورد القطع لوحدها.</p>'
     +'<textarea id="kitLinkBox" rows="3" dir="ltr" style="width:100%;font-size:12px">'+esc(url)+'</textarea>'
     +'<div class="row" style="gap:8px;margin-top:8px"><button class="b sec" id="kitLinkCopy">انسخ اللينك</button></div></div>';
    const c=document.getElementById("kitLinkCopy");
    if(c)c.addEventListener("click",()=>{
      const b=document.getElementById("kitLinkBox");b.select();
      let ok=false;try{ok=document.execCommand("copy")}catch(e){}
      if(!ok&&navigator.clipboard){navigator.clipboard.writeText(b.value);ok=true}
      c.textContent=ok?"اتنسخ":"انسخه بإيدك";
    });
  }
}
function kitLinkBtn(){
  const t=document.getElementById("kitTools");if(!t||document.getElementById("kitLink"))return;
  const b=document.createElement("button");b.className="b sec";b.id="kitLink";b.textContent="لينك التصميم";
  t.appendChild(b);
  b.addEventListener("click",kitLink);
}
/* ---- ربط بدون كسر أي حاجة موجودة ---- */
const _renderKit=renderKit;
renderKit=function(){try{klSync()}catch(e){};_renderKit.apply(this,arguments);try{kitToolbar()}catch(e){}try{kitLinkBtn()}catch(e){}};
const _renderLib=renderLib;
renderLib=function(){_renderLib.apply(this,arguments);try{kitLibCard()}catch(e){}};
const _unlock=unlock;
unlock=function(){_unlock.apply(this,arguments);if(window.__kitFromLink){const b=document.querySelector('[data-t="kit"]');if(b)b.click()}};
(function init(){
  const ok=kitFromLink();
  if(ok&&document.body.classList.contains("workshop")){const b=document.querySelector('[data-t="kit"]');if(b)b.click()}
  if(window.__kitLinkErr){
    const host=document.getElementById("kitMsg");
    if(host)host.innerHTML='<div class="banner bad">لينك التصميم فيه مشكلة: '+esc(window.__kitLinkErr)+'</div>';
  }
  document.addEventListener("click",e=>{
    if(e.target.closest&&e.target.closest("nav button")){setTimeout(()=>{try{kitLibCard()}catch(x){};try{kitLinkBtn()}catch(x){}},80)}
  },true);
})();
;
/* ============ استقبال التصميم من المصمم (postMessage) ============ */
window.addEventListener("message",function(e){
  if(e.origin!==location.origin)return;              /* نفس الهوست بس */
  let d=e.data;
  if(!d)return;
  if(typeof d==="string"){try{d=JSON.parse(d)}catch(x){return}}
  if(!d||typeof d!=="object")return;
  if(typeof d.type==="string"&&d.type.indexOf("btaa-")===0)return;   /* ردود الحاسبة نفسها */
  const payload=(d.units?d:(d.data&&d.data.units?d.data:null));
  if(!payload||!Array.isArray(payload.units))return;
  if(!payload)return;
  const r=kitParse(JSON.stringify(payload));
  if(r.err){
    const host=document.getElementById("kitMsg");
    if(host)host.innerHTML='<div class="banner bad">التصميم اللي وصل من المصمم فيه مشكلة: '+esc(r.err)+'</div>';
    try{if(e.source)e.source.postMessage({type:"btaa-kit-error",error:r.err},e.origin)}catch(x){}
    return;
  }
  KIT.project=r.project;KIT.units=r.units;
  kitSave();klSync();
  window.__kitFromLink=true;
  if(document.body.classList.contains("workshop")){
    const b=document.querySelector('[data-t="kit"]');if(b)b.click();
  }
  const host=document.getElementById("kitMsg");
  if(host)host.innerHTML='<div class="banner ok">وصل تصميم من المصمم: '+r.units.length+' وحدة · '+r.units.reduce(function(a,u){return a+(u.pieces||[]).reduce(function(c,p){return c+p.qty},0)},0)+' قطعة.</div>';
  try{if(e.source)e.source.postMessage({type:"btaa-kit-ok",units:r.units.length,project:r.project},e.origin)}catch(x){}
},false);
/* لو الحاسبة اتفتحت في نافذة/إطار من المصمم، نبلّغه إننا جاهزين */
try{
  if(window.opener&&window.opener!==window)window.opener.postMessage({type:"btaa-calc-ready"},location.origin);
  if(window.parent&&window.parent!==window)window.parent.postMessage({type:"btaa-calc-ready"},location.origin);
}catch(e){}
;
/* ===== إعدادات جوجل وفايربيز — تتحط هنا أول ما توصل من الكونسول ===== */
window.BTAA_CFG = {
  googleClientId: "1030576223270-3u510klo6u5qra891fpvnnp678qgp2s4.apps.googleusercontent.com",
  firebase: {
    apiKey: "AIzaSyC6d00GBRPPFOsGF1c84cG5NwhqPUD5hYk",
    authDomain: "btaa-alumetal.firebaseapp.com",
    projectId: "btaa-alumetal",
    storageBucket: "btaa-alumetal.firebasestorage.app",
    messagingSenderId: "1030576223270",
    appId: "1:1030576223270:web:3dda701bd455647ed0a2e7"
  }
};
;
/* ============ حساب المستخدم (تسجيل بجوجل) + مشاريعي ============ */
(function(){
const A_KEY="btaa-auth-v1", M_KEY="btaa-mine-v1";
const CFG=window.BTAA_CFG||{};
const FBCFG=CFG.firebase||{};
const hasFB=!!(FBCFG.apiKey&&FBCFG.projectId);
const hasG=!!CFG.googleClientId;
let USER=null,FB=null,DB=null;

function ls(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function jwt(t){
  try{
    const b=t.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
    const bin=atob(b),arr=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(arr));
  }catch(e){return null}
}
function loadScript(src){
  return new Promise(function(res,rej){
    const s=document.createElement("script");s.src=src;s.async=true;
    s.onload=function(){res()};s.onerror=function(){rej(new Error(src))};
    document.head.appendChild(s);
  });
}
function fbInit(){
  if(FB)return Promise.resolve(FB);
  return loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js")
   .then(function(){return loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js")})
   .then(function(){return loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js")})
   .then(function(){
     if(!firebase.apps.length)firebase.initializeApp(FBCFG);
     FB=firebase;DB=firebase.firestore();return FB;
   });
}
function mode(){return hasFB?"cloud":"local"}
function modeText(){return hasFB?"على حساب جوجل (Firestore)":"على الجهاز"}

/* ---------- بوابة الدخول ---------- */
function gateShow(){
  let g=document.getElementById("gGate");
  if(!g){
    g=document.createElement("div");g.id="gGate";
    g.style.cssText="position:fixed;inset:0;background:#faf9f6;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px";
    g.innerHTML='<div style="max-width:420px;width:100%;background:#fff;border:1px solid #e6e2d8;border-radius:16px;padding:26px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.08)">'
      +'<div style="font-weight:800;font-size:20px;margin-bottom:6px">بتاع الوميتال</div>'
      +'<div style="color:#6b6b6b;font-size:14px;margin-bottom:18px">ادخل بحساب جوجل عشان مشاريعك تتحفظ على حسابك وتفتحها من أي جهاز.</div>'
      +'<div id="gbtn" style="display:flex;justify-content:center"></div>'
      +'<div id="gMsg" style="color:#b3261e;font-size:13px;margin-top:12px;min-height:18px"></div></div>';
    document.body.appendChild(g);
  }
  g.style.display="flex";
}
function gateHide(){const g=document.getElementById("gGate");if(g)g.style.display="none"}
function gateMsg(t){const m=document.getElementById("gMsg");if(m)m.textContent=t}

function chip(){
  let el=document.getElementById("gUser");
  const host=document.getElementById("whoName");
  if(!host)return;
  if(!el){el=document.createElement("span");el.id="gUser";host.parentNode.insertBefore(el,host.nextSibling)}
  el.style.cssText="font-size:12px;color:#6b6b6b;margin-inline-start:8px";
  if(USER&&USER.email){
    el.innerHTML='<a href="#" id="gOut" style="color:#b8860b;text-decoration:none">خروج</a>';
    const o=document.getElementById("gOut");
    if(o)o.addEventListener("click",function(e){e.preventDefault();signOut()});
  }else{
    el.textContent=hasG?"":"(التسجيل بجوجل لسه متفعّلش)";
  }
}
function signOut(){
  try{if(FB&&FB.auth)FB.auth().signOut()}catch(e){}
  USER=null;lsSet(A_KEY,null);chip();
  if(hasG)gateShow();else renderMine();
}

function onCred(resp){
  const p=jwt(resp.credential)||{};
  if(!hasFB){
    USER={uid:p.sub,name:p.name||"",email:p.email||"",photo:p.picture||""};
    lsSet(A_KEY,USER);gateHide();chip();renderMine();return;
  }
  fbInit().then(function(){
    const cred=FB.auth.GoogleAuthProvider.credential(resp.credential);
    return FB.auth().signInWithCredential(cred);
  }).then(function(){
    const u=FB.auth().currentUser||{};
    USER={uid:u.uid||p.sub,name:p.name||u.displayName||"",email:p.email||u.email||"",photo:p.picture||""};
    lsSet(A_KEY,USER);gateHide();chip();renderMine();
  }).catch(function(){gateMsg("الدخول محتاج يتأكد. جرّب تاني.")});
}

function gateTeamLink(){
  const g=document.getElementById("gGate");if(!g||document.getElementById("gTeam"))return;
  const box=g.firstChild;if(!box)return;
  const d=document.createElement("div");d.id="gTeam";d.style.cssText="margin-top:16px;font-size:13px";
  d.innerHTML='<a href="#" style="color:#8a6d1f;text-decoration:none;border-bottom:1px dotted #c9b46a">دخول فريق الورشة</a>';
  box.appendChild(d);
  const a=d.querySelector("a");
  if(a)a.addEventListener("click",function(e){
    e.preventDefault();gateHide();
    const b=document.getElementById("enterW");if(b)b.click();
  });
  if(!window.__gTeamObs){
    try{
      window.__gTeamObs=new MutationObserver(function(){
        if(document.body.classList.contains("workshop"))gateHide();
      });
      window.__gTeamObs.observe(document.body,{attributes:true,attributeFilter:["class"]});
    }catch(e){}
  }
}
function startAuth(){
  if(!hasG){
    chip();
    if(/[?&]gate=1/.test(location.search)){
      gateShow();
      gateMsg("دي معاينة لبوابة الدخول. هتشتغل فعليًا أول ما إعدادات جوجل تتحط.");
    }
    return;
  }
  const saved=ls(A_KEY);
  if(!hasFB&&saved&&saved.email){USER=saved;chip();return}
  if(document.body.classList.contains("workshop")){chip();return}
  gateShow();
  gateTeamLink();
  if(hasFB){
    fbInit().then(function(){
      FB.auth().onAuthStateChanged(function(u){
        if(u){
          USER={uid:u.uid,name:u.displayName||"",email:u.email||"",photo:u.photoURL||""};
          lsSet(A_KEY,USER);gateHide();chip();
          const sec=document.getElementById("t-mine");
          if(sec&&!sec.classList.contains("hide"))renderMine();
        }
      });
    }).catch(function(){gateMsg("مقدرتش أحمّل فايربيز — اتأكد من الاتصال بالنت.")});
  }
  loadScript("https://accounts.google.com/gsi/client").then(function(){
    if(!window.google||!google.accounts){gateMsg("مقدرتش أحمّل تسجيل جوجل.");return}
    google.accounts.id.initialize({client_id:CFG.googleClientId,callback:onCred});
    const b=document.getElementById("gbtn");
    if(b)google.accounts.id.renderButton(b,{theme:"filled_blue",size:"large",text:"signin_with",locale:"ar",width:280});
  }).catch(function(){gateMsg("مقدرتش أحمّل تسجيل جوجل.")});
}

/* ---------- التخزين: محلي أو Firestore ---------- */
function localList(){const a=ls(M_KEY);return Array.isArray(a)?a:[]}
function summary(){
  let pieces=0,mm=0,bars=0;
  try{
    const A=kitCalc();
    A.groups.forEach(function(g){
      g.items.forEach(function(i){pieces+=i.count});
      mm+=g.total;bars+=g.opt.bars.length;
    });
  }catch(e){}
  return {pieces:pieces,metres:Math.round(mm/10)/100,bars:bars,units:(KIT.units||[]).length};
}
function currentProject(){
  const S=summary();
  return {name:(document.getElementById("mineName")||{}).value||KIT.project||"مشروع",
    saved_at:Date.now(),owner:(USER&&USER.email)||"",units:S.units,pieces:S.pieces,
    metres:S.metres,bars:S.bars,
    kit:{project:KIT.project,units:KIT.units,w:KIT.w||{}}};
}
function mineSave(){
  const rec=currentProject();
  rec.name=(rec.name||"").trim()||"مشروع";
  if(!(KIT.units||[]).length){mineMsg('<div class="banner bad">مفيش تصميم محمّل عشان يتحفظ. استورد تصميم الأول.</div>');return}
  if(!hasFB){
    const a=localList();rec.id="p"+rec.saved_at;a.unshift(rec);lsSet(M_KEY,a.slice(0,200));
    mineMsg('<div class="banner ok">اتحفظ على الجهاز: '+esc(rec.name)+'</div>');renderMine();return;
  }
  fbInit().then(function(){
    const u=FB.auth().currentUser;
    if(!u)throw new Error("no-user");
    rec.uid=u.uid;
    return DB.collection("users").doc(u.uid).collection("projects").doc("p"+rec.saved_at).set(rec);
  }).then(function(){
    mineMsg('<div class="banner ok">اتحفظ على حسابك: '+esc(rec.name)+'</div>');renderMine();
  }).catch(function(){mineMsg('<div class="banner bad">الحفظ على الحساب فشل. جرّب تاني.</div>')});
}
function mineList(){
  if(!hasFB)return Promise.resolve(localList());
  return fbInit().then(function(){
    const u=FB.auth().currentUser;
    if(!u)return [];
    return DB.collection("users").doc(u.uid).collection("projects").orderBy("saved_at","desc").limit(100).get()
      .then(function(q){const out=[];q.forEach(function(d){const o=d.data()||{};o.id=d.id;out.push(o)});return out});
  }).catch(function(){return []});
}
function mineOpen(id){
  mineList().then(function(a){
    const r=a.filter(function(x){return x.id===id})[0];
    if(!r||!r.kit)return;
    KIT.project=r.kit.project||r.name||"";
    KIT.units=r.kit.units||[];
    KIT.w=r.kit.w||{};
    kitSave();try{klSync()}catch(e){}
    const b=document.querySelector('[data-t="kit"]');if(b)b.click();
    try{kitOut()}catch(e){}
  });
}
function mineDel(id){
  if(!confirm("تحذف المشروع ده؟"))return;
  if(!hasFB){
    const a=localList().filter(function(x){return x.id!==id});lsSet(M_KEY,a);renderMine();return;
  }
  fbInit().then(function(){
    const u=FB.auth().currentUser;if(!u)return;
    return DB.collection("users").doc(u.uid).collection("projects").doc(id).delete();
  }).then(function(){renderMine()}).catch(function(){mineMsg('<div class="banner bad">الحذف فشل.</div>')});
}
function mineMsg(h){const m=document.getElementById("mineMsg");if(m)m.innerHTML=h}

function fmtDate(t){
  try{return new Date(t).toLocaleString("ar-EG",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}
  catch(e){return ""}
}
function renderMine(){
  const sec=document.getElementById("t-mine");if(!sec)return;
  if(!sec.dataset.built){
    sec.innerHTML='<div class="card noprint"><h2 style="margin:0 0 6px">مشاريعي</h2>'
     +'<p class="mut" style="font-size:13px;margin:0 0 10px" id="mineMode"></p>'
     +'<div class="row" style="gap:8px;align-items:flex-end"><div style="flex:1"><label for="mineName">اسم المشروع</label>'
     +'<input id="mineName" placeholder="مثال: مطبخ-الرصافة"></div>'
     +'<button class="b" id="mineSave">حفظ المشروع الحالي</button>'
     +'<button class="b sec" id="mineRefresh">تحديث</button></div>'
     +'<div id="mineMsg" style="margin-top:8px"></div></div><div id="mineList"></div>';
    sec.dataset.built="1";
    document.getElementById("mineSave").addEventListener("click",mineSave);
    document.getElementById("mineRefresh").addEventListener("click",renderMine);
    const nm=document.getElementById("mineName");
    if(nm)nm.value=KIT.project||"";
  }
  const md=document.getElementById("mineMode");
  if(md)md.textContent="التخزين: "+modeText()+(USER&&USER.email?(" · الحساب: "+USER.email):" · مفيش حساب مسجّل");
  const box=document.getElementById("mineList");if(!box)return;
  box.innerHTML='<div class="card"><p class="mut" style="margin:0">بيحمّل…</p></div>';
  mineList().then(function(a){
    if(!a.length){box.innerHTML='<div class="card"><p class="mut" style="margin:0">مفيش مشاريع محفوظة لسه. حمّل تصميم واضغط «حفظ المشروع الحالي».</p></div>';return}
    box.innerHTML=a.map(function(r){
      return '<div class="card"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px">'
       +'<div><div style="font-weight:700">'+esc(r.name||"مشروع")+'</div>'
       +'<div class="mut" style="font-size:12px">'+esc(fmtDate(r.saved_at))+' · '+esc(String(r.units||0))+' وحدة · '+esc(String(r.pieces||0))+' قطعة · '+esc(String(r.metres||0))+' م · '+esc(String(r.bars||0))+' عود</div></div>'
       +'<div class="row" style="gap:6px"><button class="b sm" data-mopen="'+esc(r.id)+'">فتح</button>'
       +'<button class="b red sm" data-mdel="'+esc(r.id)+'">حذف</button></div></div></div>';
    }).join("");
    Array.prototype.forEach.call(box.querySelectorAll("[data-mopen]"),function(b){b.addEventListener("click",function(){mineOpen(b.dataset.mopen)})});
    Array.prototype.forEach.call(box.querySelectorAll("[data-mdel]"),function(b){b.addEventListener("click",function(){mineDel(b.dataset.mdel)})});
  });
}
window.renderMine=renderMine;

/* ---------- تشغيل ---------- */
(function init(){
  const saved=ls(A_KEY);
  if(saved&&saved.email)USER=saved;
  startAuth();
  const old=window.__renderTab;
  window.__renderTab=function(t){if(typeof old==="function")old(t);if(t==="mine")renderMine();if(t==="kit"){const nm=document.getElementById("mineName");if(nm&&!nm.value)nm.value=KIT.project||""}};
})();
})();
;
/* ============ إنشاء حساب لفريق الورشة ============ */
(function(){
function show(f){const a=document.getElementById("gform"),b=document.getElementById("gformNew");if(!a||!b)return;
  a.style.display=(f===1)?"":"none";b.style.display=(f===1)?"none":"";}
function err(t){const e=document.getElementById("snErr");if(e)e.textContent=t||""}
function rnd(){const a=new Uint8Array(8);crypto.getRandomValues(a);return Array.from(a).map(x=>x.toString(16).padStart(2,"0")).join("")}
function isMail(v){return /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)}
function isPhone(v){const d=v.replace(/[^\d]/g,"");return d.length>=8&&d.length<=15}

document.getElementById("gateSignup").addEventListener("click",function(){
  err("");show(2);const n=document.getElementById("snName");if(n)n.focus();
});
document.getElementById("snBack").addEventListener("click",function(){err("");show(1)});

document.getElementById("gformNew").addEventListener("submit",async function(e){
  e.preventDefault();
  const nm=(document.getElementById("snName").value||"").trim();
  const id=(document.getElementById("snId").value||"").trim();
  const pw=(document.getElementById("snPw").value||"");
  err("");
  if(nm.length<2){err("اكتب الاسم.");return}
  if(!isMail(id)&&!isPhone(id)){err("اكتب إيميل صحيح أو رقم موبايل.");return}
  if(pw.length<6){err("كلمة المرور ٦ حروف أو أرقام على الأقل.");return}
  const u=id.toLowerCase();
  if(USERS.find(x=>x.u===u)||luFind(u)){err("الاسم ده مستخدم بالفعل. جرّب تدخل بيه.");return}
  let h="";
  try{const salt=rnd();h=await sha(salt+":"+u+":"+pw);var rec={n:nm,u:u,salt:salt,h:h,mail:isMail(u)?u:"",tel:isPhone(u)&&!isMail(u)?u:"",at:Date.now()}}
  catch(x){err("المتصفح لا يدعم تشفير كلمة المرور. افتح الرابط من متصفح حديث.");return}
  const a=luList();a.push(rec);luSave(a);
  try{localStorage.setItem("btaa-cutcalc-auth",JSON.stringify({u:u,h:h}))}catch(x){}
  unlock(nm);
  document.getElementById("snName").value="";document.getElementById("snId").value="";document.getElementById("snPw").value="";
  show(1);
});
})();
;
/* ============ أسعار المتر + كتالوج الألوان (قابل للتعديل من غير كود) ============ */
(function(){
const PK="btaa-price-v1";
const CATS=["شباك","باب","مطبخ","سواتر / قواطيع","واجهة محل"];
const TYPES=[
 ["شباك","شباك جرار"],["شباك","شباك مفصلي (فتح)"],["شباك","شباك قلاب (تلتة)"],["شباك","شباك ثابت (فيكس)"],["شباك","شباك سلك"],
 ["باب","باب مفصلي"],["باب","باب جرار"],["باب","باب حمام"],["باب","باب سلك"],
 ["مطبخ","مطبخ ألومنيوم"],["مطبخ","ضلفة مطبخ"],
 ["سواتر / قواطيع","ساتر"],["سواتر / قواطيع","قاطع حمام"],["سواتر / قواطيع","قاطع زجاج"],
 ["واجهة محل","واجهة كلادينج"],["واجهة محل","واجهة زجاج سيكوريت"],["واجهة محل","باب محل"]
];
const FAMS=["رش إلكتروستاتيك","خشمنيوم (خشبي)","أنودة / طبيعي","ألوان خاصة"];
const COLORS=[
 ["رش إلكتروستاتيك","أبيض"],["رش إلكتروستاتيك","بيج"],["رش إلكتروستاتيك","كريمي"],["رش إلكتروستاتيك","رمادي فاتح"],
 ["رش إلكتروستاتيك","رمادي غامق"],["رش إلكتروستاتيك","أسود مطفي"],["رش إلكتروستاتيك","بني"],["رش إلكتروستاتيك","أخضر زيتي"],
 ["رش إلكتروستاتيك","أزرق"],["رش إلكتروستاتيك","ذهبي"],["رش إلكتروستاتيك","نحاسي"],["رش إلكتروستاتيك","فضي"],
 ["رش إلكتروستاتيك","برتقالي"],["رش إلكتروستاتيك","أحمر"],
 ["خشمنيوم (خشبي)","بني محروق"],["خشمنيوم (خشبي)","جوزي"],["خشمنيوم (خشبي)","بلوط فاتح"],["خشمنيوم (خشبي)","بلوط غامق"],
 ["خشمنيوم (خشبي)","ونج"],["خشمنيوم (خشبي)","أبيض خشبي"],["خشمنيوم (خشبي)","رمادي خشبي"],["خشمنيوم (خشبي)","شامواه"],
 ["أنودة / طبيعي","فضي طبيعي"],["أنودة / طبيعي","شامبين"],["أنودة / طبيعي","برونزي"],
 ["ألوان خاصة","أي لون RAL حسب الطلب"],["ألوان خاصة","لامع"],["ألوان خاصة","مطفي"]
];
let PR=null;
function prDefault(){
  const o={pm:{},dc:{},temp:true};
  TYPES.forEach(t=>{o.pm[t[1]]=""});
  COLORS.forEach(c=>{o.dc[c[1]]=""});
  return o;
}
try{const a=JSON.parse(localStorage.getItem(PK)||"null");PR=(a&&a.pm)?a:prDefault()}catch(e){PR=prDefault()}
function prSave(){try{localStorage.setItem(PK,JSON.stringify(PR))}catch(e){}}
function pnum(v){const n=parseFloat(String(v==null?"":v).replace(",","."));return isFinite(n)&&n>0?n:0}
function money(n){
  const r=Math.round(n);
  return r.toLocaleString("en-US").replace(/,/g,",");
}
function kinds(cat){return TYPES.filter(t=>t[0]===cat).map(t=>t[1])}
function famOf(c){for(let i=0;i<COLORS.length;i++){if(COLORS[i][1]===c)return COLORS[i][0]}return "ألوان خاصة"}
function priceOf(type,color){
  const pm=pnum(PR.pm[type]),d=pnum(PR.dc[color]);
  return {pm:pm,d:d,ok:pm>0};
}

/* ---------- شاشة الأسعار (ورشة) ---------- */
function renderPrice(){
  const sec=document.getElementById("t-price");if(!sec)return;
  if(!sec.dataset.built){
    let h='<div class="card"><h2 style="margin:0 0 6px">أسعار المتر المربع</h2>'
     +'<p class="mut" style="font-size:13px;margin:0 0 10px">دي الأسعار اللي الزبون بيشوفها في «حساب الزبون». سعر المتر المربع لكل نوع، وفرق سعر اللون (بيتزاد على المتر). سيبها فاضية لو مش عايز سعر يظهر — الزبون هيشوف «السعر لسه متحددش».</p>'
     +'<div class="banner bad" style="margin-bottom:10px">أرقام مؤقتة/فاضية لحد ما الورشة تدّي الأسعار الحقيقية. متتحطش للزبون قبل المراجعة.</div>';
    CATS.forEach(cat=>{
      h+='<h3 style="margin:14px 0 6px">'+esc(cat)+'</h3>';
      kinds(cat).forEach(t=>{
        h+='<div class="row" style="gap:8px;align-items:flex-end;margin-bottom:6px"><div style="flex:1"><label>'+esc(t)+'</label></div>'
         +'<div style="width:150px"><label>سعر المتر (ج.م)</label><input data-pm="'+esc(t)+'" inputmode="decimal" value="'+esc(PR.pm[t]||"")+'"></div></div>';
      });
    });
    h+='</div><div class="card"><h2 style="margin:0 0 6px">فرق سعر الألوان</h2>'
     +'<p class="mut" style="font-size:13px;margin:0 0 10px">الفرق لكل متر مربع. سيبها فاضية يعني مفيش فرق.</p>';
    FAMS.forEach(f=>{
      h+='<h3 style="margin:14px 0 6px">'+esc(f)+'</h3>';
      COLORS.filter(c=>c[0]===f).forEach(c=>{
        h+='<div class="row" style="gap:8px;align-items:flex-end;margin-bottom:6px"><div style="flex:1"><label>'+esc(c[1])+'</label></div>'
         +'<div style="width:150px"><label>فرق المتر (ج.م)</label><input data-dc="'+esc(c[1])+'" inputmode="decimal" value="'+esc(PR.dc[c[1]]||"")+'"></div></div>';
      });
    });
    h+='<div class="row" style="margin-top:12px"><button class="b sec" id="prReset">رجّع الجدول فاضي</button></div>'
     +'<p class="mut" style="font-size:12.5px;margin:10px 0 0">التعديل بيتحفظ لوحده على الجهاز.</p></div>';
    sec.innerHTML=h;
    sec.dataset.built="1";
    document.getElementById("prReset").addEventListener("click",function(){
      if(!confirm("ترجّع كل الأسعار فاضية؟"))return;
      PR=prDefault();prSave();renderPrice();renderCust();
    });
  }
}
document.addEventListener("input",function(e){
  const t=e.target;if(!t||!t.dataset)return;
  if(t.dataset.pm){PR.pm[t.dataset.pm]=t.value;prSave();return}
  if(t.dataset.dc){PR.dc[t.dataset.dc]=t.value;prSave();return}
});
window.renderPrice=renderPrice;

/* ---------- حساب الزبون: النوع واللون والسعر ---------- */
function fillCustControls(){
  const t=document.getElementById("cuType");if(!t)return;
  if(!t.dataset.pr){
    t.innerHTML=CATS.map(c=>'<option>'+esc(c)+'</option>').join("");
    t.dataset.pr="1";
  }
  let k=document.getElementById("cuKind");
  if(!k){
    const wrap=document.createElement("div");wrap.className="f";
    wrap.innerHTML='<label for="cuKind">النوع</label><select id="cuKind"></select>';
    t.parentNode.parentNode.insertBefore(wrap,t.parentNode.nextSibling);
    k=document.getElementById("cuKind");
    k.addEventListener("change",function(){cuOut()});
    t.addEventListener("change",function(){fillKinds();cuOut()});
  }
  fillKinds();
  const c=document.getElementById("cuColor");
  if(c&&!c.dataset.pr){
    c.innerHTML=FAMS.map(function(f){
      return '<optgroup label="'+esc(f)+'">'+COLORS.filter(x=>x[0]===f).map(x=>'<option>'+esc(x[1])+'</option>').join("")+'</optgroup>';
    }).join("");
    c.dataset.pr="1";
    c.addEventListener("change",function(){cuOut()});
  }
}
function fillKinds(){
  const t=document.getElementById("cuType"),k=document.getElementById("cuKind");
  if(!t||!k)return;
  const cur=k.value;
  const list=kinds(t.value);
  k.innerHTML=list.map(x=>'<option>'+esc(x)+'</option>').join("");
  if(list.indexOf(cur)>=0)k.value=cur;
}
function priceBlock(){
  const st=cuState();
  const kind=(document.getElementById("cuKind")||{}).value||"";
  const okSize=st.w>=20&&st.h>=20;
  const p=priceOf(kind,st.color);
  const area=okSize?(st.w*st.h/10000):0;
  if(!okSize)return '<div class="card"><p class="mut" style="margin:0">اكتب العرض والارتفاع عشان السعر يظهر.</p></div>';
  if(!p.ok)return '<div class="card"><p class="mut" style="margin:0">السعر لسه متحددش للورشة للنوع ده — ابعت الطلب وهيوصلك السعر.</p></div>';
  const per=p.pm+p.d;
  const one=area*per;
  const tot=one*st.qty;
  return '<div class="card"><h3 style="margin:0 0 8px">السعر التقديري</h3>'
   +'<div class="cu-kv"><div>النوع<b>'+esc(kind||st.type)+'</b></div>'
   +'<div>اللون<b>'+esc(st.color)+'</b></div>'
   +'<div>المساحة<bdi dir="ltr">'+(Math.round(area*100)/100)+' م²</bdi></div>'
   +'<div>سعر المتر<bdi dir="ltr">'+money(p.pm)+(p.d?' + '+money(p.d)+' لون':'')+' ج.م</bdi></div>'
   +'<div>الواحدة<bdi dir="ltr">'+money(one)+' ج.م</bdi></div>'
   +'<div>الإجمالي ('+esc(String(st.qty))+')<b><bdi dir="ltr">'+money(tot)+' ج.م</bdi></b></div></div>'
   +'<p class="cu-note">سعر تقديري بيتحسب من المقاس والنوع واللون. السعر النهائي بعد المعاينة.</p></div>';
}
const _cuOut=cuOut;
cuOut=function(){
  _cuOut.apply(this,arguments);
  try{
    const box=document.getElementById("cuOut");if(!box)return;
    const d=document.createElement("div");d.id="cuPrice";d.innerHTML=priceBlock();box.appendChild(d);
  }catch(e){}
};
const _renderCust=renderCust;
renderCust=function(){
  _renderCust.apply(this,arguments);
  try{fillCustControls()}catch(e){}
};
try{fillCustControls();cuOut()}catch(e){}
})();
;
(function(){
  function mk(){
    if(document.getElementById("backSite"))return;
    var a=document.createElement("a");a.id="backSite";
    a.href=new URL("../",location.href).href;
    a.textContent="→ موقع الورشة";
    a.style.cssText="position:fixed;top:10px;left:10px;z-index:100000;background:#fff;border:1px solid #e6e2d8;border-radius:99px;padding:9px 15px;font:700 13px/1 var(--font-head);color:#8a6d1f;text-decoration:none;box-shadow:0 2px 10px rgba(0,0,0,.08)";
    document.body.appendChild(a);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mk);else mk();
})();
;
(function(){
  function lib(){try{return (typeof S!=="undefined"&&S&&S.lib)?S.lib:null}catch(e){return null}}
  function sysOf(v){const L=lib();if(!L)return null;return L.find(x=>String(x.id)===String(v))||null}
  function leavesSel(){return document.getElementById("cuLeaves")}
  function warnEl(){
    let w=document.getElementById("cuWarn");
    if(w)return w;
    const box=document.getElementById("cuOut");
    if(!box)return null;
    w=document.createElement("p");
    w.id="cuWarn";
    w.setAttribute("style","margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#fdecec;border:1.5px solid #d9534f;color:#8a1f1b;font-weight:700;font-size:13.5px;line-height:1.5");
    box.insertBefore(w,box.firstChild);
    return w;
  }
  function checkWarn(){
    try{
      const sel=document.getElementById("cuSector");
      const lv=leavesSel();
      const sy=sel?sysOf(sel.value):null;
      const box=document.getElementById("cuOut");
      if(!box)return;
      const bad=sy&&lv&&lv.value&&sy.n!=null&&String(sy.n)!==String(lv.value);
      const w=document.getElementById("cuWarn");
      if(!bad){if(w&&w.parentNode)w.parentNode.removeChild(w);return}
      const el=warnEl();
      if(el)el.textContent="تنبيه: القطاع المختار "+sy.n+" ضلفة وعدد الضلف "+lv.value+" — الأرقام فوق محسوبة على القطاع ("+sy.n+" ضلفة). ظبّط عدد الضلف أو اختار القطاع المطابق.";
    }catch(e){}
  }
  document.addEventListener("change",function(e){
    const t=e.target;
    if(!t||t.id!=="cuSector")return;
    try{
      const sy=sysOf(t.value);
      const lv=leavesSel();
      if(sy&&sy.n!=null&&lv){
        const opt=[].slice.call(lv.options).filter(o=>String(o.value)===String(sy.n))[0];
        if(opt&&String(lv.value)!==String(sy.n)){
          lv.value=opt.value;
          lv.dispatchEvent(new Event("change",{bubbles:true}));
        }
      }
      if(typeof cuOut==="function")cuOut();
    }catch(e){}
  },true);
  const _w=window.cuOut;
  if(typeof _w==="function"){
    window.cuOut=function(){
      const r=_w.apply(this,arguments);
      checkWarn();
      return r;
    };
    try{cuOut()}catch(e){}
  }
})();
;
/* ============ استقبال تصميم المصمم — عقد v2 (متسامح) ============ */
(function(){
  var MATS=["MDF","ألومنيوم","ستانلس","رخامة","جهاز"];
  function num(v){var n=Number(v);return isFinite(n)?n:null}
  function inferMat(profile){
    var p=String(profile||"");
    if(/رخام/.test(p))return "رخامة";
    if(/حوض|بوتاجاز|جهاز|شفاط|فرن/.test(p))return "جهاز";
    if(/قايمة|بلينث|شريط|بروفيل/.test(p))return "ألومنيوم";
    if(/ستانلس/.test(p))return "ستانلس";
    return "MDF";
  }
  function parseV2(txt){
    var d;
    try{d=JSON.parse(txt)}catch(e){return {err:"النص مش JSON صحيح: "+e.message}}
    if(!d||typeof d!=="object")return {err:"الملف فاضي أو مش كائن JSON."};
    var rawUnits=Array.isArray(d.units)?d.units:[];
    if(!rawUnits.length)return {err:"الملف مفيهوش units."};
    var warnings=[],units=[];
    for(var i=0;i<rawUnits.length;i++){
      var u=rawUnits[i]||{};
      var w=num(u.unit_w_mm),dp=num(u.unit_d_mm),h=num(u.unit_h_mm);
      var rawP=Array.isArray(u.pieces)?u.pieces:[];
      if(!rawP.length)warnings.push("الوحدة «"+(u.unit||("وحدة "+(i+1)))+"» مفيهاش قطع — اتجاهلت.");
      var pieces=[];
      for(var j=0;j<rawP.length;j++){
        var p=rawP[j]||{};
        var len=num(p.length_mm),wid=num(p.width_mm),q=num(p.qty);
        var prof=String(p.profile||"").trim();
        if(!prof){warnings.push("قطعة من غير اسم في الوحدة "+(i+1)+" — اتجاهلت.");continue}
        if(len==null||len<=0){warnings.push("«"+prof+"» في الوحدة "+(i+1)+" من غير طول — اتجاهلت.");continue}
        if(q==null||q<=0){q=1;warnings.push("«"+prof+"» في الوحدة "+(i+1)+" من غير عدد — اتحسب 1.")}
        var mat=String(p.material||"").trim();
        if(!mat||MATS.indexOf(mat)<0){mat=inferMat(prof);warnings.push("«"+prof+"» من غير خامة — اتحسبت "+mat+".")}
        pieces.push({profile:prof,code:String(p.code||"").trim(),len:len,wid:(wid!=null&&wid>0)?wid:null,qty:Math.floor(q),material:mat});
      }
      if(!w&&pieces.length){w=Math.max.apply(null,pieces.map(function(x){return x.len}));warnings.push("الوحدة "+(i+1)+" من غير عرض — اتحسب من أطول قطعة ("+w+" مم).")}
      units.push({unit:String(u.unit||("وحدة "+(i+1))),type:String(u.type||""),color:String(u.color||""),color_code:String(u.color_code||""),w:w,d:dp,h:h,pieces:pieces});
    }
    return {project:String(d.project||"مشروع"),units:units,warnings:warnings};
  }
  /* تجميع الكميات: لكل (خامة + بروفايل) */
  function aggregate(design){
    var map={},order=[];
    design.units.forEach(function(u){
      u.pieces.forEach(function(p){
        var k=p.material+"|"+p.profile;
        if(!map[k]){map[k]={material:p.material,profile:p.profile,qty:0,len_mm:0,area_m2:0,wid:null};order.push(k)}
        var r=map[k];
        r.qty+=p.qty;
        r.len_mm+=p.len*p.qty;
        if(p.wid){r.area_m2+=(p.len*p.wid*p.qty)/1e6;r.wid=p.wid}
      });
    });
    return order.map(function(k){return map[k]});
  }
  /* الأوزان: كثافات معلنة صريحة في التقرير */
  var DENS={MDF:{d:720,t:18},رخامة:{d:2700,t:20},ستانلس:{d:8000,t:1}};
  function weights(rows){
    var out=[];
    rows.forEach(function(r){
      var spec=DENS[r.material];
      if(!spec||!r.area_m2)return;
      out.push({material:r.material,area_m2:r.area_m2,kg:r.area_m2*(spec.t/1000)*spec.d,note:spec.d+" كجم/م³ × "+(spec.t/1000)+" م"});
    });
    return out;
  }
  function summary(design){
    var rows=aggregate(design);
    return {project:design.project,units:design.units.length,pieces:design.units.reduce(function(a,u){return a+u.pieces.reduce(function(b,p){return b+p.qty},0)},0),rows:rows,weights:weights(rows),warnings:design.warnings};
  }
  var api={parseV2:parseV2,aggregate:aggregate,weights:weights,summary:summary,inferMat:inferMat};
  if(typeof module!=="undefined"&&module.exports){module.exports=api;return}
  window.BTAA_IMPORT_V2=api;
})();

;
/* ============ تقرير الزبون — مسقط تنفيذي + جدول كميات + سعر تقديري ============ */
(function(){
  var AR={MDF:"MDF", "ألومنيوم":"ألومنيوم", "ستانلس":"ستانلس", "رخامة":"رخامة", "جهاز":"أجهزة"};
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function f2(n){return (Math.round(n*100)/100).toLocaleString("en-US")}
  function planSVG(design){
    var units=design.units.filter(function(u){return u.w});
    if(!units.length)return "";
    var gap=60, x=0, W=0, D=0;
    units.forEach(function(u){u._x=x;x+=u.w+gap;D=Math.max(D,u.d||600)});
    W=x-gap;
    var targetW=820, pad=46;
    var sc=Math.min((targetW-pad*2)/Math.max(W,1), 0.42);
    var wpx=targetW, hpx=Math.round(D*sc)+pad*2+30;
    var s='<svg viewBox="0 0 '+wpx+' '+hpx+'" preserveAspectRatio="xMidYMid meet" width="100%" style="display:block;width:100%;height:auto;margin:0 auto;background:#fff;border:1px solid #e6e2d8;border-radius:12px">';
    s+='<text x="'+(wpx/2)+'" y="'+(pad-16)+'" font-size="15" text-anchor="middle" fill="#5b5347">مسقط أفقي — العرض الكلي '+Math.round(W)+' مم · العمق '+Math.round(D)+' مم</text>';
    units.forEach(function(u,i){
      var uw=Math.max(26,Math.round(u.w*sc)), uh=Math.max(18,Math.round((u.d||600)*sc));
      var ux=Math.round(pad+(u._x)*sc), uy=pad;
      s+='<rect x="'+ux+'" y="'+uy+'" width="'+uw+'" height="'+uh+'" fill="#fdf6e3" stroke="#b98a00" stroke-width="2" rx="4"/>';
      s+='<text x="'+(ux+uw/2)+'" y="'+(uy+uh/2+5)+'" font-size="15" text-anchor="middle" fill="#8a6a00">'+Math.round(u.w)+'</text>';
      s+='<text x="'+(ux+uw/2)+'" y="'+(uy+uh+22)+'" font-size="14" text-anchor="middle" fill="#5b5347">'+esc(String(i+1))+' — '+esc(u.type||"")+'</text>';
    });
    s+='</svg>';
    return s;
  }
  function build(design, opts){
    opts=opts||{};
    var rows=[], byMat={}, kg={}, order=[];
    design.units.forEach(function(u){
      u.pieces.forEach(function(p){
        var k=p.material+"|"+p.profile;
        if(!byMat[k]){byMat[k]={material:p.material,profile:p.profile,qty:0,len:0,area:0};order.push(k)}
        var r=byMat[k];
        r.qty+=p.qty; r.len+=p.len*p.qty/1000;
        if(p.wid)r.area+=(p.len*p.wid*p.qty)/1e6;
      });
    });
    order.forEach(function(k){rows.push(byMat[k])});
    var DENS={MDF:{d:720,t:18},"رخامة":{d:2700,t:20},"ستانلس":{d:8000,t:1}};
    rows.forEach(function(r){
      var sp=DENS[r.material];
      if(sp&&r.area){kg[r.material]=(kg[r.material]||0)+r.area*(sp.t/1000)*sp.d}
    });
    var price=opts.pricePerM2||null;
    var mdfArea=0; rows.forEach(function(r){if(r.material==="MDF")mdfArea+=r.area});
    var total=price?mdfArea*price:null;
    var d=new Date(); var stamp=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);

    var h='<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">';
    h+='<title>تقرير مطبخ — '+esc(design.project)+'</title><style>';
    h+='@page{size:A4;margin:12mm}body{font-family:Tahoma,Arial,sans-serif;margin:0;background:#f6f4ee;color:#1d1a14}';
    h+='.wrap{max-width:820px;margin:0 auto;padding:16px}.card{background:#fff;border:1px solid #e6e2d8;border-radius:16px;padding:16px;margin:0 0 14px}';
    h+='h1{font-size:22px;margin:0 0 6px}h2{font-size:16px;margin:0 0 10px;color:#8a6a00}.mut{color:#6b6355;font-size:13px}';
    h+='table{width:100%;border-collapse:collapse;font-size:13px}th,td{border-bottom:1px solid #eee;padding:8px 6px;text-align:right}th{background:#fbf7ea;color:#5b5347;font-weight:700}';
    h+='.num{font-variant-numeric:tabular-nums;direction:ltr;text-align:left}.tot{background:#fdf6e3;font-weight:700}';
    h+='.badge{display:inline-block;background:#fff3cd;color:#7a5b00;border:1px solid #f0d98a;border-radius:99px;padding:4px 10px;font-size:12px;font-weight:700}';
    h+='.btn{display:block;text-align:center;background:#f5c21b;color:#141310;font-weight:900;border:0;border-radius:12px;padding:14px;font-size:16px;margin:12px 0;width:100%}';
    h+='ul{margin:6px 18px 0;padding:0;font-size:13px;color:#6b6355}@media print{.btn{display:none}body{background:#fff}.card{border:0;padding:0;margin:0 0 10px;break-inside:avoid}}';
    h+='</style></head><body><div class="wrap">';
    h+='<div class="card"><h1>تقرير مطبخ — '+esc(design.project)+'</h1><div class="mut">بتاع الوميتال — الرصافة، محرم بك، الإسكندرية · '+stamp+'</div>';
    h+='<div style="margin-top:10px"><span class="badge">تقديري — يتأكد بعد المعاينة</span></div>';
    h+='<button class="btn" onclick="window.print()">اطبع أو احفظ PDF</button></div>';

    h+='<div class="card"><h2>المسقط التنفيذي</h2>'+planSVG(design);
    h+='<table style="margin-top:12px"><tr><th>الوحدة</th><th>النوع</th><th>العرض × العمق × الارتفاع (مم)</th><th>اللون</th></tr>';
    design.units.forEach(function(u,i){
      h+='<tr><td>'+esc(u.unit||("وحدة "+(i+1)))+'</td><td>'+esc(u.type)+'</td><td class="num">'+(u.w||"—")+' × '+(u.d||"—")+' × '+(u.h||"—")+'</td><td>'+esc(u.color)+(u.color_code?" ("+esc(u.color_code)+")":"")+'</td></tr>';
    });
    h+='</table></div>';

    h+='<div class="card"><h2>جدول الكميات</h2><table><tr><th>الخامة</th><th>القطعة</th><th>العدد</th><th>الطول (م)</th><th>المساحة (م²)</th></tr>';
    rows.forEach(function(r){
      h+='<tr><td>'+esc(AR[r.material]||r.material)+'</td><td>'+esc(r.profile)+'</td><td class="num">'+r.qty+'</td><td class="num">'+f2(r.len)+'</td><td class="num">'+(r.area?f2(r.area):"—")+'</td></tr>';
    });
    h+='</table>';
    var wk=Object.keys(kg);
    if(wk.length){
      h+='<h2 style="margin-top:14px">الوزن التقديري</h2><table><tr><th>الخامة</th><th>الوزن (كجم)</th></tr>';
      wk.forEach(function(k){h+='<tr><td>'+esc(AR[k]||k)+'</td><td class="num">'+f2(kg[k])+'</td></tr>'});
      h+='</table><div class="mut" style="margin-top:8px">الكثافات المستخدمة: MDF 720 كجم/م³ بسماكة 18 مم · رخامة 2700 كجم/م³ بسماكة 2 سم · ستانلس 8000 كجم/م³ بسماكة 1 مم.</div>';
    }
    h+='</div>';

    h+='<div class="card"><h2>السعر</h2>';
    if(total!=null){
      h+='<table><tr><th>البند</th><th>القيمة</th></tr>';
      h+='<tr><td>مساحة MDF</td><td class="num">'+f2(mdfArea)+' م²</td></tr>';
      h+='<tr><td>سعر المتر</td><td class="num">'+f2(price)+' ج.م</td></tr>';
      h+='<tr class="tot"><td>الإجمالي التقديري</td><td class="num">'+f2(total)+' ج.م</td></tr></table>';
      h+='<div class="mut" style="margin-top:8px">سعر تقديري — السعر النهائي بعد المعاينة والرفع على المكان.</div>';
    }else{
      h+='<p class="mut" style="margin:0">السعر لسه ما اتحددش من الورشة. الكميات فوق نهائية والتسعير هيوصلك بعد المعاينة.</p>';
    }
    h+='</div>';

    if(design.warnings&&design.warnings.length){
      h+='<div class="card"><h2>ملاحظات على الملف</h2><ul>';
      design.warnings.slice(0,12).forEach(function(w){h+='<li>'+esc(w)+'</li>'});
      h+='</ul></div>';
    }
    h+='</div></body></html>';
    return h;
  }
  var api={build:build,planSVG:planSVG};
  if(typeof module!=="undefined"&&module.exports){module.exports=api;return}
  window.BTAA_REPORT_V2=api;
})();

;
/* ============ واجهة استيراد تصميم المصمم + تقرير الزبون ============ */
(function(){
  function byId(id){return document.getElementById(id)}
  function msg(h){var e=byId("v2Msg");if(e)e.innerHTML=h||""}
  function card(){
    var p=byId("t-kit");if(!p)return;
    if(byId("v2Card"))return;
    var d=document.createElement("div");d.id="v2Card";d.className="card";
    d.innerHTML='<h3 style="margin:0 0 6px">تقرير الزبون من تصميم المصمم</h3>'
      +'<p class="mut" style="margin:0 0 10px;font-size:13px">حمّل ملف JSON من زرار التصدير في المصمم، أو الصق محتواه هنا. التقرير بيطلع بالمسقط التنفيذي وجدول الكميات والأوزان، ويتطبع من الموبايل.</p>'
      +'<div class="f"><label for="v2File">ملف التصميم (JSON)</label><input id="v2File" type="file" accept=".json,application/json"></div>'
      +'<div class="f" style="margin-top:8px"><label for="v2Paste">أو الصق الـJSON</label><textarea id="v2Paste" rows="3" style="width:100%;border:1px solid #ddd6c6;border-radius:12px;padding:10px;font-size:13px"></textarea></div>'
      +'<button type="button" id="v2Go" style="margin-top:10px;width:100%;background:#f5c21b;color:#141310;font-weight:900;border:0;border-radius:12px;padding:13px;font-size:15px">اعمل تقرير الزبون</button>'
      +'<div id="v2Msg" style="margin-top:8px"></div>';
    p.appendChild(d);
    byId("v2Go").addEventListener("click",go);
  }
  function pricePerM2(){
    try{
      if(typeof PRICING!=="undefined"&&PRICING&&isFinite(PRICING.m2))return Number(PRICING.m2);
      if(window.S&&S.price&&isFinite(S.price.m2))return Number(S.price.m2);
    }catch(e){}
    return null;
  }
  function openReport(html){
    var ov=byId("v2Ov");
    if(!ov){
      ov=document.createElement("div");ov.id="v2Ov";
      ov.style.cssText="position:fixed;inset:0;background:#fff;z-index:1000000;display:flex;flex-direction:column";
      ov.innerHTML='<div style="display:flex;gap:8px;padding:8px;background:#141310;color:#fff;align-items:center">'
        +'<button type="button" id="v2Print" style="background:#f5c21b;color:#141310;font-weight:900;border:0;border-radius:10px;padding:9px 14px">اطبع / PDF</button>'
        +'<button type="button" id="v2Close" style="background:#3a3730;color:#fff;font-weight:700;border:0;border-radius:10px;padding:9px 14px">رجوع</button>'
        +'<span style="font-size:13px;opacity:.8">تقرير الزبون</span></div>'
        +'<iframe id="v2Frame" style="flex:1;border:0;width:100%"></iframe>';
      document.body.appendChild(ov);
      byId("v2Close").addEventListener("click",function(){ov.remove()});
      byId("v2Print").addEventListener("click",function(){try{byId("v2Frame").contentWindow.focus();byId("v2Frame").contentWindow.print()}catch(e){}});
    }
    var f=byId("v2Frame");
    f.srcdoc=html;
  }
  function go(){
    msg("");
    var A=window.BTAA_IMPORT_V2,R=window.BTAA_REPORT_V2;
    if(!A||!R){msg('<div class="banner bad">وحدة الاستيراد مش محمّلة.</div>');return}
    var fin=byId("v2File"),ta=byId("v2Paste");
    function run(txt){
      var p=A.parseV2(txt);
      if(p.err){msg('<div class="banner bad">'+p.err+'</div>');return}
      var html=R.build(p,{pricePerM2:pricePerM2()});
      msg('<div class="banner ok">التقرير جاهز: '+p.units.length+' وحدة'+(p.warnings.length?(' · '+p.warnings.length+' ملاحظة على الملف'):'')+'.</div>');
      openReport(html);
    }
    if(fin&&fin.files&&fin.files[0]){
      var fr=new FileReader();
      fr.onload=function(){run(String(fr.result||""))};
      fr.onerror=function(){msg('<div class="banner bad">مش قادر أقرا الملف.</div>')};
      fr.readAsText(fin.files[0]);
      return;
    }
    var t=(ta&&ta.value||"").trim();
    if(!t){msg('<div class="banner bad">اختار ملف أو الصق الـJSON.</div>');return}
    run(t);
  }
  window.BTAA_UI_V2={card:card,openReport:openReport};
  function boot(){
    card();
    var n=0;
    var iv=setInterval(function(){card();if(++n>40)clearInterval(iv)},700);
    document.addEventListener("click",function(e){
      var t=e.target;
      if(t&&t.closest&&t.closest('button[data-t="kit"]'))setTimeout(card,200);
    },true);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
  var _render=window.render;
  if(typeof _render==="function"){window.render=function(){var r=_render.apply(this,arguments);try{card()}catch(e){};return r}}
})();

;
/* ============ شريط علوي ثابت لزرار الرجوع — من غير تراكب مع الـnav ============ */
(function(){
  function build(){
    if(document.getElementById("btaaTop"))return;
    var old=document.getElementById("backSite");
    if(old&&old.parentNode)old.parentNode.removeChild(old);
    if(!document.getElementById("btaaTopCss")){
      var st=document.createElement("style");st.id="btaaTopCss";
      st.textContent="@media screen{body{padding-top:46px}.am-nav{top:46px!important}}@media print{.btaa-topbar{display:none!important}body{padding-top:0!important}}";
      document.head.appendChild(st);
    }
    var bar=document.createElement("div");
    bar.id="btaaTop";bar.className="btaa-topbar noprint";
    bar.style.cssText="position:fixed;top:0;left:0;right:0;height:46px;background:#fffef8;border-bottom:1px solid #eceadf;z-index:100001;display:flex;align-items:center;padding:0 10px;box-sizing:border-box;direction:ltr";
    var a=document.createElement("a");
    a.id="backSite";a.href=new URL("../",location.href).href;
    a.textContent="→ موقع الورشة";
    a.style.cssText="direction:rtl;display:inline-flex;align-items:center;background:#f5c21b;color:#141310;font:800 13px/1 Tahoma,Arial,sans-serif;text-decoration:none;padding:9px 14px;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.12);white-space:nowrap";
    bar.appendChild(a);
    document.body.appendChild(bar);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
  setTimeout(build,500);
  setTimeout(build,1500);
})();

;
/* ============ علامة «مراجعة» + منع التصدير كأمر قص للأرقام غير المحسومة ============ */
(function(){
  var R={
    jumbo3:{f:"زجاج 3 ضلفة",m:"الكتالوج فيه 3 نسخ لنفس الرقم: 26.9 (المطبّق حاليًا) و36.2 و44.3 سم — الفرق يطلع الزجاج أعرض 3.1 أو 5.8 سم."},
    sonata45:{f:"عرض الضلفة",m:"قاعدتين مختلفتين: (العرض − 42 مم) ÷ عدد الضلف = 979 مم، أو العرض ÷ العدد − 42 مم = 958 مم — فرق 21 مم في الضلفة."},
    sonata45d:{f:"عرض الضلفة (باب مفصلي)",m:"نفس اختلاف سوناتا 45: (العرض − 42) ÷ العدد = 979، أو العرض ÷ العدد − 42 = 958."}
  };
  function sysName(id){
    try{var s=(typeof S!=="undefined"&&S&&S.lib)?S.lib.find(function(x){return x.id===id}):null;return s?s.name:id}catch(e){return id}
  }
  function activeTab(){
    var b=document.querySelector(".am-tabs button.on")||document.querySelector("button[data-t].on");
    return b?b.getAttribute("data-t"):"";
  }
  function style(){
    if(document.getElementById("rvCss"))return;
    var st=document.createElement("style");st.id="rvCss";
    st.textContent=".rv-badge{display:inline-block;background:#d9534f;color:#fff;font:800 11px/1 Tahoma,Arial,sans-serif;padding:4px 8px;border-radius:99px;margin-inline-start:8px;vertical-align:middle}"
      +".rv-note{background:#fdecec;border:1.5px solid #d9534f;color:#8a1f1b;border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.6;margin:8px 0;font-weight:700}"
      +"#rvOv{position:fixed;inset:0;background:#000000aa;z-index:1000002;display:flex;align-items:center;justify-content:center;padding:18px}"
      +"#rvOv .bx{background:#fff;border-radius:16px;max-width:460px;width:100%;padding:16px;font-family:Tahoma,Arial,sans-serif}"
      +"#rvOv h3{margin:0 0 8px;font-size:17px;color:#8a1f1b}#rvOv p{margin:0 0 8px;font-size:13.5px;line-height:1.6;color:#3a352c}"
      +"#rvOv button{width:100%;margin-top:6px;border:0;border-radius:12px;padding:12px;font-weight:900;font-size:14px}";
    document.head.appendChild(st);
  }
  function blockOverlay(list){
    style();
    var old=document.getElementById("rvOv");if(old)old.remove();
    var ov=document.createElement("div");ov.id="rvOv";
    var html='<div class="bx"><h3>التصدير كأمر قص متوقف</h3><p>فيه أرقام في الحساب ده لسه محتاجة تأكيد من الكتالوج أو دفتر الورشة:</p>';
    list.forEach(function(id){
      html+='<p><b>'+esc(sysName(id))+' — '+esc(R[id].f)+':</b><br>'+esc(R[id].m)+'</p>';
    });
    html+='<p>مينفعش يطلع أمر قص برقم مش محسوم. راجع الرقم أو اختار نظام مؤكد.</p>'
      +'<button id="rvOk" style="background:#141310;color:#fff">تمام</button></div>';
    ov.innerHTML=html;
    document.body.appendChild(ov);
    document.getElementById("rvOk").addEventListener("click",function(){ov.remove()});
  }
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function badInCalc(){
    try{var L=(typeof S!=="undefined"&&S&&S.lines)||[];var ids=L.map(function(l){return l.sys}).filter(function(id){return R[id]});return ids.filter(function(v,i){return ids.indexOf(v)===i})}catch(e){return []}
  }
  function decorate(){
    style();
    var tab=activeTab();
    var box=document.getElementById("t-"+tab);
    if(!box)return;
    if(tab!=="calc"&&tab!=="ded"){var o=document.getElementById("rvBanner");if(o)o.remove();return}
    var ids=tab==="ded"?Object.keys(R):badInCalc();
    var old=document.getElementById("rvBanner");
    if(old&&old.parentNode!==box){box.insertBefore(old,box.firstChild)}
    if(!ids.length){if(old)old.remove();return}
    if(!old){
      old=document.createElement("div");old.id="rvBanner";
      box.insertBefore(old,box.firstChild);
    }
    var h='<div class="rv-note">أرقام تحت المراجعة — التصدير كأمر قص متوقف لحد ما تتأكد:<br>';
    ids.forEach(function(id){h+='• '+esc(sysName(id))+' — '+esc(R[id].f)+': '+esc(R[id].m)+'<br>'});
    h+='</div>';
    if(old.innerHTML!==h)old.innerHTML=h;
    if(tab==="ded"){
      var cards=box.querySelectorAll(".card h2");
      for(var i=0;i<cards.length;i++){
        var h2=cards[i];
        var txt=h2.textContent||"";
        var hit=null;
        for(var id in R){if(txt.indexOf(sysName(id))>=0){hit=id;break}}
        if(!hit)continue;
        var tag=h2.querySelector(".tag.v");
        if(tag){tag.textContent="محتاج تأكيد";tag.className="rv-badge";continue}
        if(h2.querySelector(".rv-badge"))continue;
        var b=document.createElement("span");b.className="rv-badge";b.textContent="مراجعة";h2.appendChild(b);
      }
    }
  }
  var _print=window.print?window.print.bind(window):function(){};
  window.print=function(){
    var tab=activeTab();
    if(tab==="ded"){blockOverlay(Object.keys(R));return}
    if(tab==="calc"){var b=badInCalc();if(b.length){blockOverlay(b);return}}
    return _print();
  };
  document.addEventListener("click",function(){setTimeout(decorate,80)},true);
  setInterval(decorate,1200);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",decorate);else decorate();
})();

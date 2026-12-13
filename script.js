'use strict';
const $=s=>document.querySelector(s);
const st=(t,a,h)=>({t,a:a&&[...a],h:h||[]});
const nums=s=>{const a=s.split(/[\s,،]+/).filter(Boolean).map(Number);if(!a.length||a.some(isNaN))throw Error('فقط عدد وارد کن (با فاصله یا ویرگول جدا شود).');if(a.length>40)throw Error('حداکثر ۴۰ عدد.');return a};
const fmt=d=>d.map((x,i)=>i+':'+(x===Infinity?'∞':x)).join('   ');
const row=s=>s.trim().split('\n').map(l=>l.trim().split(/[\s,]+/).map(Number));

const A=[
{name:'مرتب‌سازی درجی',d:'هر عنصر را برمی‌دارد و در جای درستش بین عنصرهای مرتب‌شده قبلی می‌گذارد.',cx:['O(n)','O(n²)','O(n²)','O(1)'],note:'بهترین حالت: آرایه از قبل مرتب است.',opn:'مقایسه',
f:[{id:'a',l:'اعداد',v:'5 2 9 1 5 6 3'}],
run(v){const a=nums(v.a),S=[st('آرایه اولیه: ['+a+']',a)];let c=0;
for(let i=1;i<a.length;i++){const k=a[i];let j=i-1;
while(j>=0){c++;if(a[j]>k){a[j+1]=a[j];j--}else break}
a[j+1]=k;S.push(st(`مرحله ${i}: کلید ${k} در جایگاه ${j+1} درج شد ← [${a}]`,a,[j+1]))}
return{S,res:'['+a+']',ops:c,n:a.length,sorted:a}}},
{name:'مرتب‌سازی سریع',d:'یک پیووت انتخاب می‌کند، کوچک‌ترها را چپ و بزرگ‌ترها را راست می‌گذارد و روی هر طرف تکرار می‌کند.',cx:['O(n log n)','O(n log n)','O(n²)','O(log n)'],note:'پیووت: عنصر آخر هر بازه. بدترین حالت: آرایه از قبل مرتب.',opn:'مقایسه',
f:[{id:'a',l:'اعداد',v:'8 3 7 1 9 2 5 6'}],
run(v){const a=nums(v.a),S=[st('آرایه اولیه: ['+a+']',a)];let c=0;
const qs=(l,h)=>{if(l>=h)return;const p=a[h];let i=l-1;
for(let j=l;j<h;j++){c++;if(a[j]<=p){i++;[a[i],a[j]]=[a[j],a[i]]}}
[a[i+1],a[h]]=[a[h],a[i+1]];S.push(st(`بازه [${l}..${h}]، پیووت ${p} در جایگاه ${i+1} ← [${a}]`,a,[i+1]));qs(l,i);qs(i+2,h)};
qs(0,a.length-1);return{S,res:'['+a+']',ops:c,n:a.length,sorted:a}}},
{name:'فروشنده دوره‌گرد',d:'کوتاه‌ترین مسیری که از شهر ۰ شروع می‌شود، همه شهرها را یک بار می‌بیند و برمی‌گردد.',cx:['O(n!)','O(n!)','O(n!)','O(n)'],note:'روش کامل. راه بهتر: Held-Karp با O(n²·2ⁿ). حداکثر ۹ شهر.',opn:'مسیر بررسی‌شده',
f:[{id:'m',l:'ماتریس فاصله (هر سطر در یک خط)',v:'0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0',t:1}],
run(v){const M=row(v.m),n=M.length;
if(n<2||n>9||M.some(r=>r.length!==n||r.some(isNaN)))throw Error('ماتریس n×n با n بین ۲ تا ۹ وارد کن.');
let best=Infinity,bp=null,c=0;const S=[st(`${n} شهر؛ شروع و پایان از شهر 0`)],u=Array(n).fill(0);u[0]=1;
const rec=(p,cost)=>{if(p.length===n){c++;const t=cost+M[p[n-1]][0];if(t<best){best=t;bp=[...p];S.push(st(`مسیر بهتر: ${p.join(' ← ')} ← 0 ، هزینه ${t}`))}return}
for(let i=1;i<n;i++)if(!u[i]){u[i]=1;p.push(i);rec(p,cost+M[p[p.length-2]][i]);p.pop();u[i]=0}};
rec([0],0);S.push(st(`در کل ${c} مسیر کامل بررسی شد`));
return{S,res:`کوتاه‌ترین مسیر: ${bp.join(' → ')} → 0\nهزینه: ${best}`,ops:c,n}}},
{name:'بلمن‌فورد',d:'کوتاه‌ترین فاصله از یک مبدأ تا همه رأس‌ها، حتی با یال منفی؛ چرخه منفی را هم تشخیص می‌دهد.',cx:['O(E)','O(V·E)','O(V·E)','O(V)'],note:'اگر در یک تکرار تغییری نباشد، زودتر متوقف می‌شود.',opn:'بررسی یال',
f:[{id:'n',l:'تعداد رأس‌ها (V)',v:'5'},{id:'s',l:'رأس مبدأ',v:'0'},{id:'e',l:'یال‌ها: «مبدأ مقصد وزن» در هر خط',v:'0 1 6\n0 2 7\n1 2 8\n1 3 5\n1 4 -4\n2 3 -3\n2 4 9\n3 1 -2\n4 3 7',t:1}],
run(v){const n=+v.n,s=+v.s,E=row(v.e);
if(!(n>=1&&n<=30)||!(s>=0&&s<n)||E.some(e=>e.length!==3||e.some(isNaN)||e[0]<0||e[0]>=n||e[1]<0||e[1]>=n))throw Error('ورودی نامعتبر است (رأس‌ها از 0 تا V-1، حداکثر ۳۰ رأس).');
const d=Array(n).fill(Infinity);d[s]=0;let c=0;const S=[st('شروع: '+fmt(d))];
for(let i=1;i<n;i++){let ch=false;for(const[a,b,w]of E){c++;if(d[a]+w<d[b]){d[b]=d[a]+w;ch=true;S.push(st(`   تکرار ${i}: یال ${a}→${b} (وزن ${w}) ← d[${b}] = ${d[b]}`))}}
S.push(st(`پایان تکرار ${i}: ${fmt(d)}`));if(!ch){S.push(st('تغییری رخ نداد؛ توقف زودهنگام'));break}}
let neg=false;for(const[a,b,w]of E){c++;if(d[a]+w<d[b])neg=true}
S.push(st(neg?'بررسی نهایی: چرخه منفی پیدا شد!':'بررسی نهایی: چرخه منفی وجود ندارد'));
return{S,res:neg?'چرخه منفی وجود دارد؛ کوتاه‌ترین مسیر تعریف نمی‌شود.':'فاصله از مبدأ '+s+':\n'+fmt(d),ops:c,n}}},
{name:'کوله‌پشتی ۰/۱',d:'با برنامه‌ریزی پویا بیشترین ارزش ممکن را وقتی هر آیتم را یا کامل برمی‌داریم یا نه، پیدا می‌کند.',cx:['O(n·W)','O(n·W)','O(n·W)','O(n·W)'],note:'n تعداد آیتم‌ها و W ظرفیت است (حداکثر ظرفیت ۱۰۰).',opn:'خانه جدول',
f:[{id:'w',l:'ظرفیت کوله‌پشتی (W)',v:'8'},{id:'i',l:'آیتم‌ها: «وزن ارزش» در هر خط',v:'2 3\n3 4\n4 5\n5 6',t:1}],
run(v){const W=+v.w,I=row(v.i),n=I.length;
if(!(W>=1&&W<=100)||n>30||I.some(x=>x.length!==2||x.some(y=>isNaN(y)||y<0)))throw Error('ورودی نامعتبر است (ظرفیت ۱ تا ۱۰۰، حداکثر ۳۰ آیتم).');
const dp=Array.from({length:n+1},()=>Array(W+1).fill(0));let c=0;const S=[st('ستون‌ها: ظرفیت 0 تا '+W),st('ردیف 0: ['+dp[0]+']')];
for(let i=1;i<=n;i++){const[w,val]=I[i-1];for(let j=0;j<=W;j++){c++;dp[i][j]=dp[i-1][j];if(j>=w&&dp[i-1][j-w]+val>dp[i][j])dp[i][j]=dp[i-1][j-w]+val}
S.push(st(`آیتم ${i} (وزن ${w}، ارزش ${val}): [${dp[i]}]`))}
const sel=[];let j=W;for(let i=n;i>=1;i--)if(dp[i][j]!==dp[i-1][j]){sel.push(i);j-=I[i-1][0]}
S.push(st('برگشت از جدول: آیتم‌های انتخاب‌شده = '+(sel.reverse().join(', ')||'هیچ')));
return{S,res:`بیشترین ارزش: ${dp[n][W]}\nآیتم‌های انتخاب‌شده: ${sel.join(', ')||'هیچ'}`,ops:c,n}}},
{name:'هافمن',d:'برای نویسه‌های پرتکرار کد کوتاه و برای کم‌تکرارها کد بلند می‌سازد تا متن فشرده شود.',cx:['O(n log n)','O(n log n)','O(n log n)','O(n)'],note:'n تعداد نویسه‌های متمایز است. در این نسخه به‌جای هیپ از مرتب‌سازی ساده استفاده شده.',opn:'ادغام',
f:[{id:'t',l:'متن',v:'abracadabra'}],
run(v){const t=v.t;if(!t||t.length>500)throw Error('یک متن (حداکثر ۵۰۰ نویسه) وارد کن.');
const f={};for(const ch of t)f[ch]=(f[ch]||0)+1;const sh=x=>x===' '?'␣':x;
let q=Object.entries(f).map(([ch,w])=>({ch,w}));const S=[st('فراوانی: '+q.map(x=>`${sh(x.ch)}=${x.w}`).join('  '))];let c=0;
const nm=x=>x.ch!==undefined?`'${sh(x.ch)}'`:'گره';
while(q.length>1){q.sort((a,b)=>a.w-b.w);const a=q.shift(),b=q.shift();c++;const o={w:a.w+b.w,l:a,r:b};S.push(st(`ادغام ${nm(a)}(${a.w}) و ${nm(b)}(${b.w}) ← گره با وزن ${o.w}`));q.push(o)}
const codes={};const go=(x,p)=>{if(x.ch!==undefined){codes[x.ch]=p||'0';return}go(x.l,p+'0');go(x.r,p+'1')};go(q[0],'');
S.push(st('درخت کامل شد؛ کدها با پیمایش درخت ساخته شدند (چپ 0، راست 1)'));
const bits=[...t].reduce((s,ch)=>s+codes[ch].length,0);
return{S,res:Object.entries(codes).map(([k,c2])=>`'${sh(k)}' → ${c2}`).join('\n')+`\n\nطول رمزگذاری: ${bits} بیت (ASCII: ${t.length*8} بیت)`,ops:c,n:Object.keys(f).length}}}
];

/* ---------- رابط کاربری ---------- */
const cell=(b,s)=>{const d=document.createElement('div'),x=document.createElement('b'),y=document.createElement('span');x.textContent=b;y.textContent=s;d.append(x,y);return d};
function bars(el,a,h,done){el.textContent='';const mn=Math.min(...a),mx=Math.max(...a),sp=mx-mn||1;
a.forEach((x,i)=>{const d=document.createElement('div');d.style.height=(14+(x-mn)/sp*86)+'%';
if(done)d.className='d';else if(h.includes(i))d.className='on';
if(a.length<=24){const s=document.createElement('span');s.textContent=x;d.appendChild(s)}el.appendChild(d)})}

let cur=0,S=[],k=0,res=null,timer=null;
const rail=$('#rail');
A.forEach((a,i)=>{const b=document.createElement('button');b.append(a.name);const s=document.createElement('small');s.textContent='بدترین حالت: '+a.cx[2];b.appendChild(s);b.onclick=()=>pick(i);rail.appendChild(b)});

function pick(i){cur=i;const a=A[i];stop();
[...rail.children].forEach((b,j)=>b.setAttribute('aria-current',j===i));
$('#aname').textContent=a.name;$('#adesc').textContent=a.d;
const fm=$('#form');fm.textContent='';
a.f.forEach(x=>{const l=document.createElement('label');l.textContent=x.l;l.htmlFor='f_'+x.id;const e=document.createElement(x.t?'textarea':'input');e.id='f_'+x.id;e.value=x.v;fm.append(l,e)});
const cx=$('#cx');cx.textContent='';[['بهترین حالت',0],['حالت متوسط',1],['بدترین حالت',2],['حافظه',3]].forEach(([n,j])=>cx.appendChild(cell(a.cx[j],n)));
$('#note').textContent=a.note;$('#err').textContent='';$('#out').hidden=true}

function draw(){const box=$('#steps');box.textContent='';
for(let i=0;i<=k;i++){const d=document.createElement('div');d.className='st'+(i===k?' cur':'');d.textContent=(i+1)+'. '+S[i].t;box.appendChild(d)}
$('#cnt').textContent=`مرحله ${k+1} از ${S.length}`;
const c=box.querySelector('.cur');if(c)c.scrollIntoView({block:'nearest'});
if(res.sorted){let j=k;while(j>0&&!S[j].a)j--;const last=k===S.length-1;bars($('#bars'),last?res.sorted:S[j].a,last?[]:S[j].h,last)}}
function stop(){clearInterval(timer);timer=null;$('#play').textContent='پخش خودکار'}

$('#run').onclick=()=>{const a=A[cur],v={};a.f.forEach(x=>v[x.id]=$('#f_'+x.id).value);$('#err').textContent='';stop();
try{const t0=performance.now();res=a.run(v);const ms=performance.now()-t0;S=res.S;k=S.length-1;
$('#res').textContent=res.res;const sg=$('#stats');sg.textContent='';
[[res.ops,a.opn],[res.n,'اندازه ورودی (n)'],[ms.toFixed(3),'زمان اجرا (ms)'],[S.length,'تعداد مراحل']].forEach(([x,y])=>sg.appendChild(cell(x,y)));
$('#viz').hidden=!res.sorted;$('#out').hidden=false;draw()}
catch(e){$('#err').textContent=e.message||'خطا در اجرا';$('#out').hidden=true}};
$('#next').onclick=()=>{stop();if(k<S.length-1){k++;draw()}};
$('#prev').onclick=()=>{stop();if(k>0){k--;draw()}};
$('#all').onclick=()=>{stop();k=S.length-1;draw()};
$('#play').onclick=()=>{if(timer)return stop();if(k>=S.length-1)k=0;draw();$('#play').textContent='توقف';
timer=setInterval(()=>{if(k>=S.length-1)return stop();k++;draw()},650)};

/* ---------- نمایش زنده در بالای صفحه ---------- */
function hero(){const el=$('#hero-bars');
const gen=()=>{const a=Array.from({length:16},()=>2+Math.floor(Math.random()*40));const r=A[0].run({a:a.join(' ')});return{S:r.S,sorted:r.sorted}};
let g=gen(),i=0;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){bars(el,g.sorted,[],true);return}
(function tick(){if(i<g.S.length){bars(el,g.S[i].a,g.S[i].h,false);i++;setTimeout(tick,520)}
else{bars(el,g.sorted,[],true);setTimeout(()=>{g=gen();i=0;tick()},2200)}})()}

/* ---------- تم ---------- */
const root=document.documentElement;
let th='dark';try{th=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){}
root.dataset.theme=th;
$('#theme').onclick=()=>{th=th==='dark'?'light':'dark';root.dataset.theme=th;try{localStorage.setItem('theme',th)}catch(e){}};

pick(0);hero();

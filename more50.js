(()=>{const R=n=>Math.random()*n|0,pick=a=>a[R(a.length)],mix=a=>a.sort(()=>Math.random()-.5),add=(n,g)=>{GM[n]=g;const d=document.createElement('button');d.innerHTML='<div style="font-size:40px">'+g.i+'</div>'+n;d.onclick=()=>{sfx('tap');mini(n)};$('more').appendChild(d)};
const lives=()=>txt('❤️'.repeat(Math.max(0,S.life)),60,30,20),lose=()=>{sfx('crash');if(--S.life<1)die()};
// quizzes: make() returns [question, answer, wrong answers]
const quiz=(n,i,h,make)=>add(n,{i,h,init(){S.left=2700;this.next()},next(){const [q,a,w]=make(),o=mix([a,...mix([...new Set(w)].filter(x=>x!==a)).slice(0,3)]);S.q=q;S.o=o;S.a=o.indexOf(a)},tap(x,y){if(y<300)return;const k=(y>420)*2+(x>180);if(k>=S.o.length)return;if(k===S.a){point(x,y);this.next()}else{S.left-=300;sfx('crash')}},step(dt){if((S.left-=dt)<0)die()},draw(){txt(Math.ceil(S.left/60)+' s',320,30,22);txt(S.q,180,180,String(S.q).length>12?28:52);S.o.forEach((o,k)=>{box(15+k%2*170,310+(k/2|0)*110,160,90,'#3a2a7a');txt(o,95+k%2*170,355+(k/2|0)*110,String(o).length>9?20:30)})}});
const near=v=>[v+1,v-1,v+2,v-2,v+10],sum=(n,i,f)=>quiz(n,i,'Pick the right answer',()=>{const [q,a]=f();return[q,a,near(a)]});
const match=(n,i,h,pairs)=>quiz(n,i,h,()=>{const [q,a]=pick(pairs);return[q,a,pairs.map(p=>p[1])]});
sum('Take Away','➖',()=>{const a=10+R(40),b=R(10);return[a+' − '+b,a-b]});
sum('Times Table','✖️',()=>{const a=2+R(11),b=2+R(11);return[a+' × '+b,a*b]});
sum('Divide It','➗',()=>{const b=2+R(9),a=2+R(10);return[a*b+' ÷ '+b,a]});
sum('Missing Number','❓',()=>{const a=2+R(20),b=2+R(20);return[a+' + ? = '+(a+b),b]});
sum('Next Number','🔜',()=>{const a=1+R(10),d=2+R(6);return[[0,1,2].map(k=>a+k*d).join(', ')+', ?',a+3*d]});
sum('Square It','🟪',()=>{const a=2+R(14);return[a+'²',a*a]});
sum('Percent','💯',()=>{const p=pick([10,20,25,50]),v=20*(1+R(10));return[p+'% of '+v,v*p/100]});
quiz('Bigger One','⚖️','Tap the biggest',()=>{const a=mix([...Array(90).keys()]).slice(0,4);return['Biggest?',Math.max(...a),a]});
quiz('Even or Odd','🔀','Even or odd?',()=>{const v=R(999);return[v,v%2?'Odd':'Even',['Odd','Even']]});
match('Flag Quiz','🏳️','Which country?',[['🇧🇩','Bangladesh'],['🇮🇳','India'],['🇯🇵','Japan'],['🇧🇷','Brazil'],['🇦🇷','Argentina'],['🇨🇦','Canada'],['🇫🇷','France'],['🇩🇪','Germany'],['🇹🇷','Turkey'],['🇸🇦','Saudi Arabia']]);
match('Capitals','🏛️','What is the capital?',[['Bangladesh','Dhaka'],['Japan','Tokyo'],['France','Paris'],['Nepal','Kathmandu'],['Egypt','Cairo'],['Italy','Rome'],['China','Beijing'],['Qatar','Doha']]);
match('Animal Names','🐘','Name the animal',[['🐘','Elephant'],['🐅','Tiger'],['🦒','Giraffe'],['🐊','Crocodile'],['🦘','Kangaroo'],['🦓','Zebra'],['🐬','Dolphin'],['🦉','Owl']]);
match('Fruit Names','🍍','Name the fruit',[['🍎','Apple'],['🍌','Banana'],['🍇','Grapes'],['🍍','Pineapple'],['🥭','Mango'],['🍓','Strawberry'],['🍉','Watermelon'],['🍒','Cherry']]);
match('Opposites','↔️','Pick the opposite',[['Hot','Cold'],['Big','Small'],['Fast','Slow'],['Day','Night'],['Happy','Sad'],['Open','Closed'],['High','Low'],['Full','Empty']]);
match('Bangla Numbers','🔢','Pick the number',[['১','1'],['২','2'],['৩','3'],['৪','4'],['৫','5'],['৬','6'],['৭','7'],['৮','8'],['৯','9']]);
match('Roman Numbers','🏺','Pick the number',[['IV','4'],['IX','9'],['XII','12'],['XV','15'],['XX','20'],['XL','40'],['L','50'],['XC','90']]);
match('Shape Sides','🔷','How many sides?',[['Triangle','3'],['Square','4'],['Pentagon','5'],['Hexagon','6'],['Heptagon','7'],['Octagon','8']]);
match('Baby Animals','🐣','Name the baby',[['Dog','Puppy'],['Cat','Kitten'],['Cow','Calf'],['Goat','Kid'],['Sheep','Lamb'],['Horse','Foal'],['Frog','Tadpole']]);
const words=['planet','school','rocket','garden','window','monkey','pencil','bridge','castle','flower'];
quiz('Backwards','🔁','Read it backwards',()=>{const w=pick(words);return[[...w].reverse().join(''),w,words]});
quiz('Spell Check','✏️','Pick the correct spelling',()=>{const w=pick(words),swap=k=>w.slice(0,k)+w[k+1]+w[k]+w.slice(k+2);return['Which is right?',w,[swap(1),swap(2),swap(3),w.slice(0,-1)]]});
// catch and dodge
const fall=(st,dt,gap,make)=>{if((S.t+=dt)>gap){S.t=0;S.f.push(make())}for(const f of S.f){f.y+=st*dt;if(!f.d&&Math.abs(f.y-495)<26&&Math.abs(f.x-mx)<34)f.d=1}};
for(const [n,i,good,bad,tool] of [['Coin Grab','🪙','🪙','🧨','👜'],['Star Collector','🌟','⭐','☄️','🛸'],['Pizza Catch','🍕','🍕','🧦','🍽️'],['Gem Miner','💎','💎','🪨','🛒'],['Egg Basket','🥚','🥚','🪨','🧺'],['Candy Rain','🍬','🍭','🌶️','🎒'],['Ice Cream Drop','🍦','🍨','🔥','🥣'],['Book Catch','📚','📘','💧','🎓']])
add(n,{i,h:`Drag to catch ${good}, avoid ${bad}`,init(){S.f=[];S.t=40;S.life=3},step(dt){fall(3+S.score/20,dt,42,()=>({x:25+R(310),y:-20,b:Math.random()<.3}));for(const f of S.f)if(f.d===1){f.d=2;f.b?lose():point(f.x,f.y)}S.f=S.f.filter(f=>f.d!==2&&f.y<580)},draw(){S.f.forEach(f=>txt(f.b?bad:good,f.x,f.y));txt(tool,mx,500,50);lives()}});
for(const [n,me,rock] of [['Car Dodge','🚘','🚧'],['Submarine','🤿','🦈'],['Ski Run','⛷️','🌲'],['Bee Escape','🐝','🕸️'],['Asteroid Field','🚀','🪨'],['Penguin Slide','🐧','🧊'],['Dragon Flight','🐉','⚡'],['Keep Dry','☂️','💧']])
add(n,{i:me,h:`Drag to dodge ${rock}`,init(){S.f=[];S.t=0;S.k=0;S.life=3},step(dt){S.k+=dt;fall(3+S.k/600,dt,Math.max(12,30-S.k/200),()=>({x:20+R(320),y:-20}));for(const f of S.f){if(f.d===1){f.d=2;lose()}if(!f.d&&f.y>540){f.d=2;S.score++}}S.f=S.f.filter(f=>f.d!==2)},draw(){S.f.forEach(f=>txt(rock,f.x,f.y));txt(me,mx,495,42);lives()}});
// tap the targets
for(const [n,good,bad,v] of [['Bubble Pop','🫧','🌵',-2],['Bug Squash','🐞','🦂',2],['Ghost Hunt','👻','🎃',-1.5],['Fish Tap','🐠','🦀',-2.5],['Duck Pop','🦆','🐊',-3],['Firefly Catch','✨','🕷️',-1],['Fruit Slice','🍉','💣',3.5]])
add(n,{i:good,h:`Tap ${good}, not ${bad}`,init(){S.f=[];S.t=40;S.life=3},tap(x,y){const f=S.f.find(f=>Math.hypot(f.x-x,f.y-y)<36);if(!f)return;S.f.splice(S.f.indexOf(f),1);f.b?lose():point(x,y)},step(dt){if((S.t+=dt)>Math.max(22,45-S.score/2)){S.t=0;S.f.push({x:30+R(300),y:v<0?590:-30,b:Math.random()<.25,p:R(9)})}for(const f of S.f){f.y+=v*(1+S.score/60)*dt;f.x+=Math.sin(f.y/40+f.p)*dt;if(v<0?f.y<-30:f.y>590){f.d=1;if(!f.b)lose()}}S.f=S.f.filter(f=>!f.d)},draw(){S.f.forEach(f=>txt(f.b?bad:f.p===99?'':good,f.x,f.y,44));lives()}});
// stop the marker in the zone
for(const [n,i,ball,goal] of [['Penalty Kick','⚽','⚽','🥅'],['Golf Putt','⛳','⚪','⛳'],['Cricket Hit','🏏','🏏','🥎'],['Perfect Cut','✂️','✂️','🧵'],['Rocket Launch','🧨','🚀','🌙'],['Fishing','🎣','🪝','🐟'],['Dart Throw','🎯','📍','🎯']])
add(n,{i,h:'Tap when the marker is in the green zone',init(){S.t=0;S.life=3;S.z=180},x(){return 180+Math.sin(S.t)*150},tap(){if(Math.abs(this.x()-S.z)<Math.max(18,36-S.score)){point(S.z,300);S.z=60+R(240)}else lose()},step(dt){S.t+=dt*(.04+S.score/300)},draw(){const w=Math.max(18,36-S.score);box(30,290,300,22,'#3a2a7a');box(S.z-w,290,w*2,22,'#2ee59d');txt(goal,S.z,200,64);txt(ball,this.x(),360,46);lives()}})})();

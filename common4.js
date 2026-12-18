// Κοινός κώδικας: ερωτήσεις, ήχοι, δόνηση, κομφετί, στατιστικά, ιστορικό
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var Q=[
{c:'Καριέρα',q:['Παίζει ακόμα ενεργά;','Έχει αποσυρθεί;','Έχει γίνει προπονητής;','Έχει κερδίσει Champions League;','Έχει κερδίσει Παγκόσμιο Κύπελλο;','Έχει κερδίσει Euro;','Έχει κερδίσει Χρυσή Μπάλα;','Έχει σκοράρει σε τελικό Champions League;','Είναι ή υπήρξε αρχηγός της ομάδας του;']},
{c:'Πρωταθλήματα',q:['Έχει παίξει σε Premier League;','Έχει παίξει σε La Liga;','Έχει παίξει σε Serie A;','Έχει παίξει σε Bundesliga;','Έχει παίξει σε Ligue 1;','Έχει παίξει σε ελληνική ομάδα;','Έχει παίξει εκτός Ευρώπης;']},
{c:'Ομάδες',q:['Έχει παίξει σε Ρεάλ Μαδρίτης;','Έχει παίξει σε Μπαρτσελόνα;','Έχει παίξει σε Μπάγερν Μονάχου;','Έχει παίξει σε Γιουβέντους;','Έχει παίξει σε Μίλαν ή Ίντερ;','Έχει παίξει σε Λίβερπουλ;','Έχει παίξει σε Μάντσεστερ Γιουνάιτεντ;','Έχει παίξει σε Μάντσεστερ Σίτι;','Έχει παίξει σε Τσέλσι;','Έχει παίξει σε Άρσεναλ;','Έχει παίξει σε Παρί Σεν Ζερμέν;']},
{c:'Θέση & στυλ',q:['Είναι τερματοφύλακας;','Είναι αμυντικός;','Είναι μέσος;','Είναι επιθετικός;','Είναι αριστεροπόδαρος;','Είναι ψηλότερος από 1,85;','Φοράει ή φορούσε το νούμερο 10;','Είναι γνωστός για τα φάουλ ή τα πέναλτι;']},
{c:'Καταγωγή',q:['Είναι Ευρωπαίος;','Είναι Νοτιοαμερικανός;','Είναι Αφρικανός;','Είναι Έλληνας;','Παίζει ή έπαιζε στην εθνική Βραζιλίας;','Παίζει ή έπαιζε στην εθνική Αργεντινής;','Παίζει ή έπαιζε στην εθνική Γαλλίας;','Παίζει ή έπαιζε στην εθνική Γερμανίας;','Παίζει ή έπαιζε στην εθνική Ισπανίας;','Παίζει ή έπαιζε στην εθνική Αγγλίας;','Παίζει ή έπαιζε στην εθνική Ιταλίας;','Παίζει ή έπαιζε στην εθνική Πορτογαλίας;','Γεννήθηκε μετά το 1990;','Γεννήθηκε πριν το 1980;']}
];
function qSheetHTML(used){
  var h='<header><h1>Έτοιμες ερωτήσεις</h1><button class="ib" onclick="S.sheet=false;render()">✕</button></header><main><p class="mute">Πάτα μια ερώτηση για να μπει στο πεδίο. Μπορείς να την αλλάξεις πριν την στείλεις. Οι αχνές τις έχεις ήδη κάνει.</p>';
  Q.forEach(function(g,c){h+='<h3>'+g.c+'</h3><div class="chips">';g.q.forEach(function(q,i){h+='<button class="chip'+(used.indexOf(q)>-1?' used':'')+'" onclick="pickQ('+c+','+i+')">'+esc(q)+'</button>'});h+='</div>'});
  return h+'</main>';
}

// Ήχοι & δόνηση (το iPhone δεν υποστηρίζει δόνηση στο Safari)
var AC=null,SND_ON=true;
try{SND_ON=localStorage.getItem('fg_snd')!=='0'}catch(e){}
function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
document.addEventListener('touchstart',ac,{once:true});document.addEventListener('click',ac,{once:true});
function tone(f,t,d,type,v){if(!SND_ON)return;var a=ac();if(!a)return;try{var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(v||.15,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+d);o.connect(g);g.connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+d+.02)}catch(e){}}
var SND={
 yes:function(){tone(660,0,.12);tone(880,.1,.18)},
 no:function(){tone(220,0,.2,'square',.07);tone(165,.15,.25,'square',.07)},
 ask:function(){tone(520,0,.1)},
 emo:function(){tone(900,0,.06)},
 win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.12,.25)})},
 lose:function(){[392,330,262].forEach(function(f,i){tone(f,i*.18,.3,'triangle')})}
};
function buzz(p){try{if(SND_ON&&navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function toggleSnd(){SND_ON=!SND_ON;try{localStorage.setItem('fg_snd',SND_ON?'1':'0')}catch(e){}if(SND_ON)SND.ask()}
function sndBtn(){return '<button class="btn ghost" onclick="toggleSnd();render()">'+(SND_ON?'🔊 Ήχοι & δόνηση: ΝΑΙ':'🔇 Ήχοι & δόνηση: ΟΧΙ')+'</button>'}

// Κομφετί & emoji
function confetti(){
  var c=document.createElement('canvas');c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50';
  c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
  var x=c.getContext('2d'),cols=['#f5c518','#1f8a4c','#d62828','#2b7de9','#ffffff'],P=[];
  for(var i=0;i<130;i++)P.push({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,vx:Math.random()*4-2,vy:2+Math.random()*4,s:6+Math.random()*7,r:Math.random()*6,vr:Math.random()*.3-.15,c:cols[i%5]});
  var t0=Date.now();
  (function f(){x.clearRect(0,0,c.width,c.height);P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});
    if(Date.now()-t0<3500)requestAnimationFrame(f);else c.remove()})();
}
function floatEmo(e){var d=document.createElement('div');d.className='fe';d.textContent=e;d.style.left=(8+Math.random()*75)+'%';document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}

// Λίστες ΝΑΙ / ΟΧΙ, ιστορικό ερωτήσεων, στατιστικά
function colsHTML(y,n){
  function c(l,cls,t,i){return '<div><h3>'+t+'</h3>'+(l.length?l.map(function(q){return '<div class="yes '+cls+'"><i>'+i+'</i><span>'+esc(q)+'</span></div>'}).join(''):'<p class="mute">Καμία ακόμα.</p>')+'</div>'}
  return '<div class="cols">'+c(y,'','ΝΑΙ','✓')+c(n,'no','ΟΧΙ','✗')+'</div>';
}
function logHTML(log,names){
  if(!log.length)return '<p class="mute">Δεν έγιναν ερωτήσεις.</p>';
  return log.map(function(e){return '<div class="lg"><small>'+esc(names[e.by])+'</small> «'+esc(e.q)+'» <b class="'+(e.a?'ty':'tn')+'">'+(e.a?'ΝΑΙ':'ΟΧΙ')+'</b></div>'}).join('');
}
function recHTML(r){
  return '<details class="rec"><summary>'+esc(r.names[0])+': <b>'+esc(r.secrets[0]||'…')+'</b><br>'+esc(r.names[1])+': <b>'+esc(r.secrets[1]||'…')+'</b><br><small>Νικητής: '+esc(r.names[r.winner])+' · '+new Date(r.date).toLocaleString('el-GR',{dateStyle:'medium',timeStyle:'short'})+(r.log?' · πάτα για τις ερωτήσεις':'')+'</small></summary>'+(r.log?logHTML(r.log,r.names):'')+'</details>';
}
function statsHTML(H){
  if(!H.length)return '';
  var w=[0,0],qs=[0,0],ys=[0,0],wq=[[],[]];
  H.forEach(function(r){w[r.winner]++;qs[0]+=r.qs[0];qs[1]+=r.qs[1];ys[0]+=r.yes[0];ys[1]+=r.yes[1];wq[r.winner].push(r.qs[r.winner])});
  function avg(a){return a.length?(a.reduce(function(x,y){return x+y},0)/a.length).toFixed(1):'–'}
  function mn(a){return a.length?Math.min.apply(null,a):'–'}
  function pc(i){return qs[i]?Math.round(100*ys[i]/qs[i])+'%':'–'}
  function row(t,a,b){return '<tr><td>'+t+'</td><td>'+a+'</td><td>'+b+'</td></tr>'}
  return '<table class="st"><tr><th></th><th>'+esc(H[0].names[0])+'</th><th>'+esc(H[0].names[1])+'</th></tr>'
   +row('Νίκες',w[0],w[1])+row('Ερωτήσεις',qs[0],qs[1])+row('Ποσοστό ΝΑΙ',pc(0),pc(1))
   +row('Μ.Ο. ερωτήσεων ανά νίκη',avg(wq[0]),avg(wq[1]))+row('Ταχύτερη νίκη (ερωτήσεις)',mn(wq[0]),mn(wq[1]))+'</table>';
}

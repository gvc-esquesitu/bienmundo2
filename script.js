const $ = s => document.querySelector(s);
// ===== textos fáceis de editar =====
const nomes = {rosa:"a rosa do jardim",chave:"a chave na árvore",fonte:"o desejo na fonte",cafe:"a cafeteria",flores:"a floricultura",livro:"a livraria",praca:"a praça acesa",c1:"constelação da chave",c2:"constelação da flor",janela:"a luz da janela",quarta:"a mesa de quarta",presente:"o embrulho da praça"};
const bebidas = [["café","#6b3f2a","um café, pra conversa durar mais"],["chocolate","#8a5238","chocolate quente: um abraço em forma de xícara"],["chá","#a8833f","chá, pra quem gosta de ir com calma"]];
const flores = [["rosa","#8f2438","rosa: amor que não precisa se explicar"],["tulipa","#b8935a","tulipa: um cuidado sincero"],["lírio","#f1e5d4","lírio: admiração"]];
const livros = ["era uma vez alguém que deixava qualquer lugar mais bonito","capítulo 7: os dias comuns também viram lembrança","nota na margem: procure a lua quando souber três segredos"];

// ===== progresso =====
let achados = new Set();
try { achados = new Set(JSON.parse(localStorage.mundo2 || "[]")); } catch {}
const total = Object.keys(nomes).length;
const liberado = () => ["chave","c1","c2"].every(k => achados.has(k));
let tempo;
function diz(t){ const a=$("#aviso"); a.textContent=t; a.className="ver"; clearTimeout(tempo); tempo=setTimeout(()=>a.className="",6000); }
function achar(k){
  if(achados.has(k)) return;
  const antes = liberado();
  achados.add(k);
  try { localStorage.mundo2 = JSON.stringify([...achados]); } catch {}
  $("#conta").textContent = achados.size+"/"+total;
  if(!antes && liberado()) setTimeout(()=>diz("a lua do mapa mudou..."),6200);
}

// ===== peças de desenho =====
const R=(x,y,w,h,f,e="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const C=(x,y,r,f,e="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const P=(d,f,e="")=>`<path d="${d}" fill="${f}" ${e}/>`;
const T=(x,y,t)=>`<text x="${x}" y="${y}">${t}</text>`;
const H=(a,rotulo,c)=>`<g class="h" data-a="${a}" tabindex="0" role="button" aria-label="${rotulo}">${c}</g>`;
const varios=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const estrelas=n=>varios(n,i=>C((i*137)%1600-600,(i*89)%420,i%7?1:2,"#f1e5d4",i%3?"":`class="pisca" style="animation-delay:-${i%5}s"`));
const flor=(x,y,c)=>`<g class="vento">${P(`M${x} ${y}v45`,"none",'stroke="#40553b" stroke-width="3"')}<g class="abre">${varios(6,i=>`<ellipse cx="${x}" cy="${y-9}" rx="6" ry="11" fill="${c}" transform="rotate(${i*60} ${x} ${y})"/>`)}${C(x,y,5,"#d9b87c")}</g></g>`;
const arvore=(x,y)=>R(x-8,y,16,200,"#211515")+`<g class="vento">${C(x,y,55,"#1d2a22")}${C(x-35,y+30,40,"#24342a")}${C(x+38,y+28,42,"#1a251f")}</g>`;
const poste=x=>R(x,300,5,180,"#120d10")+C(x+2,295,28,"#d9b87c",'opacity=".18" class="pisca"')+C(x+2,295,9,"#d9b87c");

// ===== ambientes =====
const cenas = {
janela:()=>R(-800,-300,2000,1400,"#1c1216")+R(70,80,260,290,"#141a2e",'stroke="#672b35" stroke-width="12"')
 +`<g transform="translate(90 100) scale(.55)">${estrelas(30)}</g>`+C(270,135,24,"#f1e5d4")+P("M200 80v290M70 225h260","none",'stroke="#672b35" stroke-width="5"')
 +P("M70 80q70 100 0 290zM330 80q-70 100 0 290z","#481522",'class="vento"')+R(20,440,360,16,"#8a5238")
 +H("saudade:0","abajur",P("M60 390h60l-12-45H72z","#d9b87c")+R(87,390,6,50,"#b8935a")+C(90,385,55,"#d9b87c",'opacity=".15" class="pisca"'))
 +H("saudade:1","celular",R(175,412,55,28,"#120d10",'stroke="#b8935a"')+C(218,420,4,"#d9b87c",'class="pisca"'))
 +H("saudade:2","xícara",P("M285 405h35v25a17 10 0 0 1-35 0zM320 410q15 4 0 15","#f1e5d4"))
 +T(200,500,"toque nas coisas do quarto"),

quarta:()=>{const d=Math.round((new Date(2026,11,23)-new Date().setHours(0,0,0,0))/864e5);
 return R(-800,-300,2000,1400,"#4a2620")+P("M-20 60q110 70 220 0t220 0","none",'stroke="#b8935a"')+varios(9,i=>C(20+i*45,82+(i%2)*14,6,"#f6dc8b",'class="pisca"'))
 +T(200,160,d>1?`faltam ${d} dias`:d==1?"é amanhã":d==0?"é hoje":"aquele dia do café")
 +P("M50 300h55v120H50zM50 420v90M105 420v90M295 300h55v120h-55zM295 420v90M350 420v90","#672b35",'stroke="#672b35" stroke-width="8"')
 +`<ellipse cx="200" cy="400" rx="120" ry="28" fill="#b8935a"/>`+R(193,425,14,110,"#211515")
 +[140,230].map((x,i)=>H("mesa:"+i,"xícara",P(`M${x} 365h34v18a17 14 0 0 1-34 0z`,"#f1e5d4")+P(`M${x+17} 355q-10-14 0-28`,"none",'stroke="#f1e5d4" class="pisca"'))).join("")
 +H("mesa:2","gatinho",P("M185 270l5-28 12 14h12l12-14 5 28a23 22 0 0 1-46 0zM190 290q18 40 36 0z","#211515")+C(200,270,3,"#d9b87c")+C(216,270,3,"#d9b87c"))
 +T(200,560,"um lugar guardado pra gente")},
mapa:()=>estrelas(60)
 +H("ir:janela","uma janela acesa",R(265,165,50,60,"#d9b87c",'stroke="#672b35" stroke-width="6"')+P("M290 165v60M265 195h50","none",'stroke="#672b35" stroke-width="3"')+T(290,250,"uma luz acesa"))
 +H("ir:quarta","quarta-feira",P("M270 480h45v18a22 18 0 0 1-45 0zM315 485q16 3 0 14","#f1e5d4")+P("M285 470q-9-12 0-22M302 470q9-12 0-22","none",'stroke="#f1e5d4" class="pisca"')+T(295,540,"quarta-feira"))+P("M200 160C60 250 340 300 200 390S150 490 200 520","none",'stroke="#b8935a" stroke-dasharray="4 8"')
 +T(200,80,liberado()?"a lua guarda uma porta":"para onde vamos?")
 +H(liberado()?"ir:segredo":"lua","lua",C(320,120,26,liberado()?"#d9b87c":"#f1e5d4"))
 +H("ir:jardim","jardim",arvore(110,230).replace('height="200"','height="80"')+T(110,335,"o jardim secreto"))
 +H("ir:cidade","cidade",P("M250 390V320l30-30 30 30v70zM312 390v-95h45v95z","#672b35")+R(270,340,16,20,"#d9b87c")+T(300,415,"a pequena cidade"))
 +H("ir:ceu","céu",P("M70 450l40 30 45-40 30 50","none",'stroke="#d9b87c"')+C(70,450,6,"#f1e5d4")+C(110,480,8,"#f1e5d4")+C(155,440,5,"#f1e5d4")+C(185,490,7,"#f1e5d4")+T(125,525,"o céu")),

jardim:()=>estrelas(35)+`<g class="p">${arvore(-150,260)}${arvore(30,240)}${arvore(550,230)}</g>`+R(-800,430,2000,600,"#172019")
 +P("M170 430h60l90 400H80z","#3b302d")
 +H("chave","árvore da direita",arvore(360,270))
 +H("fonte","fonte",`<ellipse cx="200" cy="420" rx="75" ry="20" fill="#2c3b4a" stroke="#b8935a"/>`+R(193,355,14,65,"#776a62")+P("M200 355q-45-20-50 55M200 355q45-20 50 55","none",'stroke="#a9c4d4" stroke-width="3" class="pisca"'))
 +H("rosa","rosa",flor(70,450,"#8f2438"))+H("abrir","flor creme",flor(320,490,"#f1e5d4"))+H("abrir","flor dourada",flor(130,520,"#b8935a"))
 +varios(9,i=>C(20+i*47%380,230+i*71%250,3,"#f6dc8b",`class="voa pisca" style="animation-delay:-${i}s"`))+poste(-10)+poste(410),

cidade:()=>estrelas(30)+varios(10,i=>{const x=-600+i*165,y=150+i%3*30;return R(x,y,150,480-y,["#2a0a12","#481522","#3a2524"][i%3])+varios(6,j=>R(x+22+j%3*42,y+25+(j/3|0)*55,22,32,(i+j)%3?"#d9b87c":"#211515"))})
 +R(-800,470,2000,500,"#2e2628")+poste(195)
 +[["cafe","café",20,300],["flores","fleurs",225,300],["livraria","librairie",20,470],["praca","la place",225,470]].map(([id,n,x,y])=>H("ir:"+id,n,R(x,y,150,100,"#672b35",'stroke="#b8935a"')+P(`M${x-6} ${y}h162l-14 22H${x+8}z`,"#b8935a")+R(x+18,y+36,70,48,"#d9b87c")+R(x+102,y+36,30,64,"#211515")+T(x+75,y+17,n))).join(""),

cafe:()=>R(-800,-300,2000,1400,"#3b2118")+R(90,90,220,170,"#1b2030",'stroke="#b8935a" stroke-width="8"')+C(260,130,18,"#f1e5d4")
 +P("M90 90q50 80 0 170zM310 90q-50 80 0 170z","#672b35",'class="vento"')+R(20,400,360,20,"#b8935a")+R(190,420,20,200,"#211515")
 +P("M160 340h80v30a40 30 0 0 1-80 0z","#f1e5d4")+P("M180 325q-15-25 0-45M210 325q15-25 0-50","none",'stroke="#f1e5d4" class="pisca"')
 +T(200,470,"o que vai querer?")+bebidas.map(([n,c],i)=>H("beber:"+i,n,C(80+i*120,520,32,c)+T(80+i*120,575,n))).join(""),

flores:()=>R(-800,-300,2000,1400,"#22302a")+P("M60 480V170a140 120 0 0 1 280 0v310z","#f1e5d4",'opacity=".12" stroke="#b8935a" stroke-width="4"')+T(200,120,"escolha uma flor")
 +flores.map(([n,c],i)=>H("flor:"+i,n,flor(90+i*110,350,c)+P(`M${55+i*110} 390h70l-12 75h-46z`,"#8a4b36")+T(90+i*110,495,n))).join(""),

livraria:()=>R(-800,-300,2000,1400,"#211515")+varios(3,f=>R(40,150+f*130,320,10,"#b8935a")+varios(10,i=>R(48+i*31,60+f*130+i*7%25,26,90-i*7%25,["#481522","#672b35","#3d4638","#6b5338"][(i+f)%4])))
 +T(200,50,"alguns livros brilham")+[[79,63],[234,193],[141,323]].map(([x,y],i)=>H("livro:"+i,"livro",R(x,y,26,87,"#b8935a"))).join(""),

praca:()=>estrelas(50)+C(310,110,35,"#f1e5d4")+arvore(50,260)+arvore(350,280)+R(-800,440,2000,500,"#2e2628")+H("acender","poste",poste(198))
 +H("banco","banco",R(100,430,200,14,"#8a5238")+R(100,400,200,12,"#8a5238")+R(115,400,8,80,"#120d10")+R(277,400,8,80,"#120d10"))+T(200,530,"acenda a praça")+H("presente","um embrulho",R(318,450,44,34,"#672b35")+R(336,450,8,34,"#d9b87c")+P("M340 450q-26-24-8 0M340 450q26-24 8 0","none",'stroke="#d9b87c" stroke-width="3"')),

ceu:()=>estrelas(140)+C(330,90,40,"#f1e5d4")+C(315,80,38,"#120d10")+T(200,70,"siga a estrela que pisca")
 +ceus.map((pts,k)=>`<polyline id="l${k}" points="${pts.slice(0,passo[k]).join(" ")}" fill="none" stroke="#d9b87c"/>`+pts.map((p,i)=>H(`estrela:${k}:${i}`,"estrela",C(...p,16,"transparent")+C(...p,i<passo[k]?7:5,"#f1e5d4",i==passo[k]?'class="pisca"':""))).join("")).join(""),

segredo:()=>estrelas(120)+R(-800,480,2000,500,"#1c1216")+P("M70 480V300a130 130 0 0 1 260 0v180z","#481522",'stroke="#b8935a" stroke-width="4"')
 +P("M200 170l12 60h-24z","#120d10")+R(105,340,60,70,"#d9b87c",'class="pisca"')+R(235,340,60,70,"#d9b87c")
 +T(200,130,"o observatório escondido")+H("fim","luneta",P("M165 450l80-55 14 20-80 55z","#b8935a")+P("M205 440l-25 60M205 440l25 60","none",'stroke="#b8935a" stroke-width="5"'))+T(200,540,"olhe pela luneta")
};

const ceus=[[[60,200],[110,170],[150,215],[105,250],[190,290]],[[230,380],[290,330],[350,380],[290,430],[290,520]]];
const passo=[0,0];
ceus.forEach((c,k)=>{ if(achados.has("c"+(k+1))) passo[k]=c.length; });

let atual;
function ir(nome){
  atual=nome;
  $("#cena").innerHTML=`<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid meet">${cenas[nome]()}</svg>`;
}

const saudade=["queria te ver de pertinho, sem tela no meio","fico lembrando das nossas conversas e já quero a próxima","nem precisa de programa. só ficar do seu lado já tava bom"];
const mesa=["uma é sua. a conversa a gente deixa ir longe","to ansioso pra te ver e passar um tempinho juntinhos","o gatinho vai ter q dividir sua atenção comigo"];
const acoes={
  saudade:i=>{achar("janela");diz(saudade[i])},
  mesa:i=>{achar("quarta");diz(mesa[i])},
  presente:()=>{achar("presente");diz("ainda n vou contar. n é nada gigante, mas escolhi de coração, pensando em vc. no natal vc descobre")},
  ir, lua:()=>diz("a lua ainda espera: uma chave no jardim e duas constelações no céu"),
  rosa:(_,el)=>{el.classList.toggle("aberta");achar("rosa");diz("ela se abre só quando alguém repara")},
  abrir:(_,el)=>el.classList.toggle("aberta"),
  chave:()=>{achar("chave");diz("atrás das folhas havia uma pequena chave dourada")},
  fonte:()=>{achar("fonte");diz("um desejo caiu na água. não conte qual")},
  beber:i=>{achar("cafe");diz(bebidas[i][2])},
  flor:(i,el)=>{el.classList.toggle("aberta");achar("flores");diz(flores[i][2])},
  livro:i=>{achar("livro");diz(livros[i])},
  acender:()=>{achar("praca");$("#cena svg").style.background="#481522";diz("a praça inteira se acendeu")},
  banco:()=>diz("tem lugar pra dois aqui"),
  estrela:(v)=>{const [k,i]=v.split(":").map(Number);if(i!==passo[k])return;passo[k]++;
    if(passo[k]===ceus[k].length){achar("c"+(k+1));diz("uma constelação inteira, só sua")}ir("ceu")},
  fim:()=>{$("#cena").innerHTML='<div class="frase">'+"YOU ARE MY DESTINY".split(" ").map((p,i)=>`<span style="animation-delay:${1+i*1.3}s">${p}</span>`).join("")+"</div>"}
};
function clicar(e){
  const el=e.target.closest("[data-a]"); if(!el) return;
  const [a,...v]=el.dataset.a.split(":"); acoes[a](v.join(":"),el);
}
$("#cena").onclick=clicar;
$("#cena").onkeydown=e=>{if(e.key==="Enter")clicar(e)};
$("[data-ir]").onclick=()=>ir("mapa");
$("#diario").onclick=()=>{
  $("#caderno ul").innerHTML=Object.entries(nomes).map(([k,n])=>`<li>${achados.has(k)?"✦ "+n:"✧ ainda por descobrir"}</li>`).join("");
  $("#caderno").showModal();
};
onpointermove=e=>{const g=$(".p");if(g)g.style.translate=(e.clientX/innerWidth-.5)*-20+"px"};

// ===== música =====
const m=$("#musica"), tocar=()=>m.play().catch(()=>{});
m.volume=.7; m.onplay=()=>$("#play").textContent="❚❚"; m.onpause=()=>$("#play").textContent="▶";
$("#play").onclick=()=>m.paused?tocar():m.pause();
$("#vol").oninput=e=>m.volume=e.target.value;
$("#entrar").onclick=()=>{tocar();$("#entrada").classList.add("fora")};
tocar();
$("#conta").textContent=achados.size+"/"+total;
ir("mapa");

#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

(async function main() {
  const createdNodes={};
  class FakeElement {
    constructor(tagName){this.tagName=tagName;this.id="";this.className="";this.hidden=false;this.textContent="";this.innerHTML="";this.attributes={};this.listeners={};this.closeButton=null;}
    setAttribute(name,value){this.attributes[name]=String(value);}
    addEventListener(name,fn){this.listeners[name]=fn;}
    querySelector(selector){
      if(selector===".estrada-upgrade-close"){
        if(!this.closeButton)this.closeButton=new FakeElement("button");
        return this.closeButton;
      }
      return null;
    }
  }
  class FakeApp {
    constructor(){ this._html=""; this.listeners={}; this.lastFocused=null; this.parentNode={insertBefore(node){createdNodes[node.id]=node;}}; }
    set innerHTML(v){
      this._html=String(v);
      if (this._html.includes("id='tempo'")) timerNodes.tempo={textContent:""};
      else delete timerNodes.tempo;
    }
    get innerHTML(){ return this._html; }
    addEventListener(n,fn){ this.listeners[n]=fn; }
    insertAdjacentElement(position,node){ if(position==="afterend")this.parentNode.insertBefore(node,null); return node; }
    querySelector(selector){
      if (selector === "#titulo-pergunta" && this._html.includes("id='titulo-pergunta'")) {
        return {focus:()=>{this.lastFocused="titulo";}};
      }
      const m=selector.match(/data-indice='(\d+)'/);
      if (m && this._html.includes("data-indice='"+m[1]+"'")) {
        return {focus:()=>{this.lastFocused="alternativa:"+m[1];}};
      }
      return null;
    }
    contains(node){
      for(let actual=node;actual;actual=actual.parentElement){
        if(actual===this)return true;
      }
      return false;
    }
    click(action, attrs={}, clickDescendant=false) {
      const values=Object.assign({"data-action":action},attrs);
      const actionNode={
        parentElement:this,
        getAttribute(k){return values[k]===undefined?null:String(values[k]);},
        matches(selector){
          if(selector==="[data-action]")return values["data-action"]!==undefined;
          const prefix='[data-action="';
          return selector.startsWith(prefix) && selector.endsWith('"]') &&
            String(values["data-action"])===selector.slice(prefix.length,-2);
        },
        closest(selector){
          for(let actual=this;actual;actual=actual.parentElement){
            if(typeof actual.matches==="function" && actual.matches(selector))return actual;
          }
          return null;
        }
      };
      // Reproduz tanto o clique no próprio controlo como o clique num SVG/texto
      // interno que deve subir até ao elemento que contém data-action.
      const target=clickDescendant?{
        parentElement:actionNode,
        matches(){return false;},
        closest:actionNode.closest
      }:actionNode;
      this.listeners.click({target});
    }
  }
  const app=new FakeApp(), name={textContent:""}, timerNodes={};
  const document={
    title:"",
    documentElement:{setAttribute(){},style:{}},
    head:{appendChild(node){createdNodes[node.id]=node;}},
    createElement(tagName){return new FakeElement(tagName);},
    getElementById(id){ if(id==="app")return app;if(id==="nome")return name;return timerNodes[id]||createdNodes[id]||null; }
  };
  const listeners={};
  let hash="";
  const location={origin:"https://estrada.example",pathname:"/",
    get hash(){return hash;},
    set hash(v){
      if(hash===v)return;
      hash=v;
      queueMicrotask(()=>{if(typeof listeners.hashchange==="function")listeners.hashchange();});
    }
  };
  const storage={}, session={};
  const localStorage={getItem:k=>storage[k]||null,setItem:(k,v)=>{storage[k]=v;},removeItem:k=>{delete storage[k];}};
  const sessionStorage={getItem:k=>session[k]||null,setItem:(k,v)=>{session[k]=v;},removeItem:k=>{delete session[k];}};
  let intervalCallback=null, agora=1700000000000, confirmar=true;
  let valoresAleatorios=[];
  const MathTeste=Object.create(Math);
  MathTeste.random=()=>valoresAleatorios.length?valoresAleatorios.shift():0.999999;
  const confirmacoes=[];
  class FakeDate extends Date { static now(){ return agora; } }
  const authState={user:null,listener:null,calls:[],lifecycle:[]};
  let emailCheckCalls=0;
  const syncCalls=[], timeoutsSync=[];
  function makeUser(email, verified, providerId) {
    return {uid:email==="segunda@estrada.test"?"uid-segunda":"uid-teste",email,emailVerified:verified,displayName:"Candidato",
      photoURL:null,providerData:[{providerId:providerId||"password"}],
      updateProfile(data){this.displayName=data.displayName;return Promise.resolve();},
      getIdToken(){return Promise.resolve("token-"+this.uid);},
      };
  }
  authState.user=makeUser("candidato@estrada.test",true,"password");
  const fakeAuth={
    setPersistence(){return Promise.resolve();},
    onAuthStateChanged(fn){authState.lifecycle.push("onAuthStateChanged");authState.listener=fn;queueMicrotask(()=>fn(authState.user));return ()=>{};},
    getRedirectResult(){authState.lifecycle.push("getRedirectResult");return Promise.resolve(null);},
    signInWithEmailAndPassword(email,password){
      authState.calls.push({method:"login",email,password});
      authState.user=makeUser(email,true,"password");
      if(authState.listener)queueMicrotask(()=>authState.listener(authState.user));
      return Promise.resolve({user:authState.user});
    },
    createUserWithEmailAndPassword(email,password){
      authState.calls.push({method:"registo",email,password});
      authState.user=makeUser(email,false,"password");
      if(authState.listener)queueMicrotask(()=>authState.listener(authState.user));
      return Promise.resolve({user:authState.user});
    },
    signInWithPopup(provider){
      authState.calls.push({method:"google",provider:provider.providerId});
      authState.user=makeUser("google@estrada.test",true,"google.com");
      if(authState.listener)queueMicrotask(()=>authState.listener(authState.user));
      return Promise.resolve({user:authState.user});
    },
    signInWithRedirect(provider){
      authState.calls.push({method:"google-redirect",provider:provider.providerId});
      return Promise.resolve();
    },
    sendPasswordResetEmail(email){authState.calls.push({method:"reset",email});return Promise.resolve();},
    signOut(){
      authState.user=null;
      if(authState.listener)queueMicrotask(()=>authState.listener(null));
      return Promise.resolve();
    }
  };
  const authFactory=()=>fakeAuth;
  authFactory.Auth={Persistence:{LOCAL:"local"}};
  authFactory.GoogleAuthProvider=class {
    constructor(){this.providerId="google";}
    setCustomParameters(){}
  };
  let subscriptionFixture=null;
  const fakeDb={collection(nome){return {doc(){return {
    get(){
      if(nome==="subscriptions" && subscriptionFixture)
        return Promise.resolve({exists:true,data:()=>subscriptionFixture});
      return Promise.resolve({exists:false});
    },
    set(){return Promise.resolve();}
  };}};}};
  function firestoreFactory(){return fakeDb;}
  firestoreFactory.FieldValue={serverTimestamp(){return {__serverTimestamp:true};}};
  const firebase={apps:[],initializeApp(){const a={};this.apps.push(a);return a;},
    app(){return this.apps[0];},auth:authFactory,firestore:firestoreFactory};
  const window={APP:null,EXAMES:{},firebase,navigator:{userAgent:"Mozilla/5.0 (Linux; Android 8.1.0; Mobile)"},addEventListener:(n,fn)=>{listeners[n]=fn;}};
  const fakeSetInterval=fn=>{intervalCallback=fn;return 1;};
  const fakeClearInterval=()=>{intervalCallback=null;};
  const context={
    window,document,location,localStorage,sessionStorage,Date:FakeDate,Math:MathTeste,JSON,Object,Array,String,Number,
    setInterval:fakeSetInterval,clearInterval:fakeClearInterval,confirm:msg=>{confirmacoes.push(msg);return confirmar;},
    queueMicrotask,console,
    setTimeout(fn){timeoutsSync.push(fn);return timeoutsSync.length;},clearTimeout(){},
    fetch(url, options){
      if(url === "/api/sync/state"){
        syncCalls.push({method:options.method,auth:options.headers.Authorization,body:options.body?JSON.parse(options.body):null});
        return Promise.resolve({status:200,json:()=>Promise.resolve({progress:{},history:[],last:null,finished:{}})});
      }
      if(url === "/api/auth/email-check"){
        emailCheckCalls++;
        const payload=JSON.parse(options.body);
        return Promise.resolve({ok:true,json:()=>Promise.resolve({valid:payload.email==="novo@estrada.test"})});
      }
      return Promise.reject(new Error("Endpoint inesperado no teste: "+url));
    }
  };
  vm.createContext(context);
  const root=path.join(__dirname,"..");
  const appSource=fs.readFileSync(path.join(root,"app.js"),"utf8");
  // Leituras antigas do Firestore não podem alterar o estado da subscrição da conta actual.
  assert.match(appSource, /subscriptionRequestId = 0/, "Deve existir controlo de geração das leituras de subscrição");
  assert.match(appSource, /var pedido = \+\+subscriptionRequestId/, "Cada leitura de subscrição deve ter uma geração própria");
  assert.match(appSource, /pedido !== subscriptionRequestId \|\| !authUser \|\| authUser\.uid !== uidPedido/,
    "Resultados antigos ou de outra conta devem ser ignorados antes de alterar o estado");
  const indexSource=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const bannerStyleSource=fs.readFileSync(path.join(root,"public","upgrade-banner.css"),"utf8");
  assert.ok(indexSource.includes('href="public/upgrade-banner.css"'),"O estilo do banner deve ser carregado pela página");
  assert.ok(bannerStyleSource.includes(".estrada-upgrade-banner .estrada-upgrade-diamond"),"O diamante premium deve ter estilo próprio");
  assert.ok(bannerStyleSource.includes("@media(prefers-reduced-motion:reduce)"),"O brilho do diamante deve respeitar redução de movimento");
  const tagLegado='src="data/exames/perguntas-legado-dados082.js"';
  const tagDistribuicao='src="data/exames/distribuicao-global.js"';
  const tagApp='src="app.js"';
  const tagExame8='src="data/exames/exame8.js"';
  const tagExame9='src="data/exames/exame9.js"';
  const tagExame10='src="data/exames/exame10.js"';
  const tagExame11='src="data/exames/exame11.js"';
  const tagExame16='src="data/exames/exame16.js"';
  assert.ok(indexSource.includes(tagExame16),"O Exame 16 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame16)<indexSource.indexOf(tagApp),"O Exame 16 deve carregar antes de app.js");
  const tagExame17='src="data/exames/exame17.js"';
  assert.ok(indexSource.includes(tagExame17),"O Exame 17 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame17)<indexSource.indexOf(tagApp),"O Exame 17 deve carregar antes de app.js");
  const tagExame18='src="data/exames/exame18.js"';
  const tagExame19='src="data/exames/exame19.js"';
  const tagExame21='src="data/exames/exame21.js"';
  const tagExame22='src="data/exames/exame22.js"';
  const tagExame23='src="data/exames/exame23.js"';
  const tagExame24='src="data/exames/exame24.js"';
  const tagExame25='src="data/exames/exame25.js"';
  assert.ok(indexSource.includes(tagExame25),"O Exame 25 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame25)<indexSource.indexOf(tagApp),"O Exame 25 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame24),"O Exame 24 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame24)<indexSource.indexOf(tagApp),"O Exame 24 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame23),"O Exame 23 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame23)<indexSource.indexOf(tagApp),"O Exame 23 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame22),"O Exame 22 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame22)<indexSource.indexOf(tagApp),"O Exame 22 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame21),"O Exame 21 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame21)<indexSource.indexOf(tagApp),"O Exame 21 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame19),"O Exame 19 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame19)<indexSource.indexOf(tagApp),"O Exame 19 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame18),"O Exame 18 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame18)<indexSource.indexOf(tagApp),"O Exame 18 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame11),"O Exame 11 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame11)<indexSource.indexOf(tagApp),"O Exame 11 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame10),"O Exame 10 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame10)<indexSource.indexOf(tagApp),"O Exame 10 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame9),"O Exame 9 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame9)<indexSource.indexOf(tagApp),"O Exame 9 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagExame8),"O Exame 8 deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagExame8)<indexSource.indexOf(tagApp),"O Exame 8 deve carregar antes de app.js");
  assert.ok(indexSource.includes(tagLegado),"O snapshot das perguntas antigas deve estar registado no index.html");
  assert.ok(indexSource.indexOf(tagLegado)<indexSource.indexOf(tagDistribuicao),"O snapshot legado deve carregar antes da distribuição global");
  assert.ok(indexSource.includes(tagDistribuicao),"A distribuição global deve estar registada no index.html");
  assert.ok(indexSource.indexOf(tagDistribuicao)<indexSource.indexOf(tagApp),
    "A distribuição global deve carregar antes de app.js");
  for(let n=1;n<=30;n++){
    const tag=`src="data/exames/exame${n}.js"`;
    assert.ok(indexSource.includes(tag),"O Exame "+n+" deve estar registado no index.html");
    assert.ok(indexSource.indexOf(tag)<indexSource.indexOf(tagApp),"O Exame "+n+" deve carregar antes de app.js");
  }
  for(const n of [8,9,10,11,16,17,18,19,21,22,23,24,25,26,27,28,29,30]){
    const tag=`src="data/exames/exame${n}.js"`;
    assert.ok(indexSource.includes(tag), "O Exame "+n+" deve estar registado no index.html");
    assert.ok(indexSource.indexOf(tag)<indexSource.indexOf(tagApp), "O Exame "+n+" deve carregar antes de app.js");
  }
  vm.runInContext(fs.readFileSync(path.join(root,"config.js"),"utf8"),context);
  assert.equal(context.window.APP.modoTesteAcessoPago,false,
    "A configuração não pode abrir exames pagos em modo de testes");
  assert.deepEqual(Array.from(context.window.APP.examesAbertosTeste),[],
    "Não deve existir uma lista de exames pagos abertos por excepção");
  for(let n=1;n<=51;n++){
    const file=path.join(root,"data","exames","exame"+n+".js");
    assert.ok(fs.existsSync(file),"O ficheiro-fonte do Exame "+n+" deve existir");
    vm.runInContext(fs.readFileSync(file,"utf8"),context);
  }
  vm.runInContext(fs.readFileSync(path.join(root,"data","exames","perguntas-legado-dados082.js"),"utf8"),context);
  const distribuicaoSource=fs.readFileSync(path.join(root,"data","exames","distribuicao-global.js"),"utf8");
  vm.runInContext(distribuicaoSource,context);
  assert.equal(context.window.EXAMES_DISTRIBUICAO_META.totalPerguntas,1275,
    "A distribuição global deve conter as 1.275 perguntas");
  vm.runInContext(appSource,context);
  await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(authState.lifecycle.slice(0,2),["getRedirectResult","onAuthStateChanged"],
    "O resultado do redireccionamento OAuth deve ser recuperado antes de activar o observador de sessão");
  async function navegar(destino){
    location.hash=destino;
    await new Promise(resolve=>setImmediate(resolve));
  }
  const timestamp=ms=>({toMillis:()=>ms});
  function assinatura(planCode,exams,fim,carencia,uid="uid-teste"){
    return {uid,planCode,exams,status:"active",startsAt:timestamp(agora-60000),
      endsAt:timestamp(fim),graceUntil:timestamp(carencia)};
  }
  async function definirSubscricao(dados){
    subscriptionFixture=dados;
    if(authState.listener)authState.listener(authState.user);
    await new Promise(resolve=>setImmediate(resolve));
    await new Promise(resolve=>setImmediate(resolve));
  }

  assert.equal(name.textContent,"ESTRADA-JB");
  assert.equal(typeof listeners.hashchange,"function");
  await definirSubscricao(null);
  await navegar("#/exames");
  for(let n=1;n<=3;n++)assert.ok(app.innerHTML.includes("<a class='sim livre' href='#/exame/"+n+"'><b>Exame "+n+"</b><small>Grátis</small>"),
    "O Exame "+n+" deve estar sempre gratuito");
  assert.ok(app.innerHTML.includes("<a class='sim bloq' href='#/exame/4'><b>Exame 4</b><small>Bloqueado — requer plano</small>"),
    "Sem assinatura, o Exame 4 deve aparecer bloqueado");
  assert.ok(app.innerHTML.includes("<a class='sim bloq' href='#/exame/51'>"),
    "O Exame 51 deve aparecer bloqueado sem assinatura");
  await navegar("#/exame/4");
  assert.match(app.innerHTML,/bloqueado e requer um plano|exige um plano Básico ou Completo/,
    "A rota directa não deve permitir abrir o Exame 4 sem plano");

  await definirSubscricao(assinatura("monthly_full",51,agora+86400000,agora+86400000));
  await navegar("#/exames");
  assert.ok(app.innerHTML.includes("<a class='sim livre' href='#/exame/50'><b>Exame 50</b><small>Desbloqueado pelo plano</small>"),
    "Um plano Completo deve desbloquear o Exame 50");
  assert.ok(app.innerHTML.includes("<a class='sim livre' href='#/exame/51'><b>Exame 51</b><small>Desbloqueado pelo plano</small>"),
    "Um plano Completo deve desbloquear também o Exame 51");
  await navegar("#/exame/51");
  assert.match(app.innerHTML,/Pergunta 1 de 25/,
    "A rota directa do Exame 51 deve abrir com um plano Completo");

  for(let n=1;n<=30;n++){
    if(n===2||n===5)continue; // Os Exames 2 e 5 têm testes dedicados de cache e submissão abaixo.
    await navegar("#/exame/"+n);
    assert.match(app.innerHTML,/Pergunta 1 de 25/,"Exame "+n+" deve abrir com 25 perguntas");
    const estadoInicial=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso."+n));
    assert.ok(estadoInicial && Array.isArray(estadoInicial.ordem),"A ordem da tentativa deve ser guardada");
    const primeiraPergunta=context.window.EXAMES_DISTRIBUIDOS[n][estadoInicial.ordem[0]];
    const imagemInicial=primeiraPergunta && primeiraPergunta.imagem && primeiraPergunta.imagem.src;
    if(imagemInicial){
      assert.ok(fs.existsSync(path.join(root,imagemInicial)),
        "O ficheiro da imagem inicial do Exame "+n+" deve existir: "+imagemInicial);
      assert.ok(app.innerHTML.includes("src='"+imagemInicial+"'"),
        "A imagem real da pergunta deve ser apresentada: "+imagemInicial);
    }else{
      assert.ok(!app.innerHTML.includes("<img class='img'"),
        "Uma pergunta sem imagem não deve mostrar uma imagem de outra pergunta");
    }
  }
  for(let n=31;n<=51;n++){
    await navegar("#/exame/"+n);
    assert.match(app.innerHTML,/Pergunta 1 de 25/,"Exame "+n+" deve abrir com 25 perguntas num plano Completo");
    assert.match(app.innerHTML,/id='tempo'/,"Exame "+n+" deve mostrar o cronómetro");
    assert.ok(timerNodes.tempo,"O elemento do cronómetro deve existir no DOM simulado");
    assert.equal(typeof intervalCallback,"function","O cronómetro deve estar activo");
  }

  await navegar("#/exame/39");
  assert.match(app.innerHTML,/Pergunta 1 de 25/);
  assert.equal(app.lastFocused,"titulo","Ao abrir/mudar de pergunta, o foco deve ir para o título");
  assert.ok(!app.innerHTML.includes("Certo.") && !app.innerHTML.includes("Errado.") && !app.innerHTML.includes("explicacao"));
  const tempoInicial=timerNodes.tempo.textContent;
  agora+=1000;
  intervalCallback();
  assert.notEqual(timerNodes.tempo.textContent,tempoInicial,"O cronómetro deve actualizar o tempo");
  for(let i=0;i<25;i++){
    app.click("responder",{"data-indice":String(context.window.EXAMES_DISTRIBUIDOS[39][i].correta)});
    assert.ok(!app.innerHTML.includes("Certo.") && !app.innerHTML.includes("Errado.") && !app.innerHTML.includes("<div class='expl'"));
    if(i<24){
      assert.equal(app.lastFocused,"alternativa:"+context.window.EXAMES_DISTRIBUIDOS[39][i].correta,
        "Depois de responder, o foco deve regressar à alternativa escolhida");
      app.click("proxima");
    }
  }
  await new Promise(resolve=>setImmediate(resolve));
  assert.ok(app.innerHTML.includes("20,0 / 20 valores"));
  assert.ok(app.innerHTML.includes("Certas: <b>25</b> · Erradas: <b>0</b> · Em branco: <b>0</b>"),
    "O resultado deve apresentar a contagem exacta de certas, erradas e em branco");
  assert.match(app.innerHTML,/APROVADO/);
  assert.ok(app.innerHTML.includes("class='semaforo aprovado'"));
  assert.ok(app.innerHTML.includes("class='luz verde'"));
  const cssResultados=fs.readFileSync(path.join(root,"styles-resultados.css"),"utf8");
  assert.ok(cssResultados.includes(".semaforo.aprovado .luz.verde"));
  assert.ok(cssResultados.includes(".semaforo.reprovado .luz.vermelha"));
  assert.ok(cssResultados.includes("background:#555"));
  const cssGlobal=fs.readFileSync(path.join(root,"styles.css"),"utf8");
  const inicioAcoes=cssGlobal.indexOf("/* FE-002 — navegação rápida no resultado e na revisão pedagógica */");
  assert.ok(inicioAcoes>=0,"O estilo de navegação do resultado e da revisão deve existir");
  const cssAcoes=cssGlobal.slice(inicioAcoes);
  assert.match(cssAcoes,/@media\(max-width:600px\)[\s\S]*?\.acoes-resultado\s*\{[\s\S]*?display:grid;[\s\S]*?grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/,
    "No telemóvel, resultado e revisão devem organizar três acções por linha");
  assert.match(cssAcoes,/\.acoes-revisao \.btn:last-child\s*\{\s*grid-column:1 \/ -1;/,
    "Na revisão, o quarto botão Menu inicial deve ocupar toda a linha inferior");
  assert.match(app.innerHTML,/Rever exame/);
  assert.equal(intervalCallback,null,"O cronómetro deve parar após a submissão automática");
  assert.equal(JSON.parse(sessionStorage.getItem("estrada.conta.uid-teste.ultima")).res.aprovado,true);

  // Simula recarregar a página já em #/resultado: o estado em memória desaparece.
  vm.runInContext(appSource,context);
  assert.ok(app.innerHTML.includes("20,0 / 20 valores"),"O resultado deve sobreviver ao recarregamento");
  await navegar("#/rever");
  assert.match(app.innerHTML,/resposta correcta/);
  assert.equal((app.innerHTML.match(/revisao-pergunta/g)||[]).length,25,
    "A revisão deve conter exactamente 25 perguntas");
  assert.match(app.innerHTML,/a tua resposta/);
  assert.equal((app.innerHTML.match(/explicacao-revisao/g)||[]).length,25,
    "A revisão deve explicar também as respostas certas");
  assert.equal(app.innerHTML.split("(resposta correcta)").length-1,25,
    "A resposta correcta deve estar identificada em cada pergunta");
  // Recarregar também na rota de revisão.
  vm.runInContext(appSource,context);
  await navegar("#/rever");
  assert.match(app.innerHTML,/Revisão do exame 39/);

  // Confirma que a descrição da imagem é usada tanto no exame como na revisão.
  const perguntas1=context.window.EXAMES_DISTRIBUIDOS[1];
  const indiceImagem1=perguntas1.findIndex(q=>q.imagem && q.imagem.src);
  assert.ok(indiceImagem1>=0,"O Exame 1 redistribuído deve conter perguntas com imagem");
  valoresAleatorios=Array(24).fill(0.999999);
  await navegar("#/exame/1");
  for(let i=0;i<indiceImagem1;i++)app.click("proxima");
  const descricaoImagem=perguntas1[indiceImagem1].imagem.descricao;
  assert.ok(app.innerHTML.includes("alt='"+descricaoImagem+"'"),
    "A imagem da pergunta deve usar imagem.descricao como texto alternativo");
  for(let i=indiceImagem1;i>0;i--)app.click("anterior");
  for(let i=0;i<25;i++){
    app.click("responder",{"data-indice":String(perguntas1[i].correta)});
    if(i<24)app.click("proxima");
  }
  await new Promise(resolve=>setImmediate(resolve));
  await navegar("#/rever");
  assert.ok(app.innerHTML.includes("alt='"+descricaoImagem+"'"),
    "A imagem na revisão deve usar imagem.descricao como texto alternativo");

  async function concluirComAcertos(n, certas){
    await navegar("#/exame/"+n);
    for(let i=0;i<25;i++){
      const correcta=context.window.EXAMES_DISTRIBUIDOS[n][i].correta;
      const resposta=i<certas?correcta:(correcta+1)%4;
      app.click("responder",{"data-indice":String(resposta)});
      if(i<24)app.click("proxima");
    }
    await new Promise(resolve=>setImmediate(resolve));
  }
  await concluirComAcertos(41,23);
  assert.ok(app.innerHTML.includes("18,4 / 20 valores"));
  assert.ok(app.innerHTML.includes("Certas: <b>23</b> · Erradas: <b>2</b> · Em branco: <b>0</b>"),
    "23 respostas certas devem produzir 18,4 valores e duas erradas");
  assert.match(app.innerHTML,/APROVADO/);
  await navegar("#/rever");
  assert.ok(app.innerHTML.includes("resposta-errada") && app.innerHTML.includes("resposta-correcta"),
    "A revisão deve distinguir visualmente a resposta seleccionada errada e a correcta");
  await concluirComAcertos(42,22);
  assert.ok(app.innerHTML.includes("17,6 / 20 valores"));
  assert.ok(app.innerHTML.includes("Certas: <b>22</b> · Erradas: <b>3</b> · Em branco: <b>0</b>"),
    "22 respostas certas devem produzir 17,6 valores e três erradas");
  assert.match(app.innerHTML,/REPROVADO/);
  assert.ok(app.innerHTML.includes("class='semaforo reprovado'"));
  assert.ok(app.innerHTML.includes("class='luz vermelha'"));

  // A submissão manual com perguntas em branco pede confirmação.
  await navegar("#/exame/38");
  confirmar=false;
  app.click("submeter");
  assert.equal(confirmacoes.length,1);
  assert.ok(confirmacoes[0].includes("25 pergunta(s) sem resposta"));
  assert.match(app.innerHTML,/Pergunta 1 de 25/,"Recusar a confirmação deve manter o exame aberto");
  confirmar=true;
  timeoutsSync.splice(0).forEach(fn=>fn());
  await new Promise(resolve=>setImmediate(resolve));
  const progressoEnviado=syncCalls.filter(c=>c.body&&c.body.type==="progress"&&c.body.n===38);
  assert.ok(progressoEnviado.length>0,"GER-037: o exame em curso deve ser enviado ao servidor");
  assert.equal(progressoEnviado[0].auth,"Bearer token-uid-teste","GER-037: o envio usa o token da conta actual");
  app.click("submeter");
  await new Promise(resolve=>setImmediate(resolve));
  const resultadoEnviado=syncCalls.filter(c=>c.body&&c.body.type==="result"&&c.body.n===38);
  assert.equal(resultadoEnviado.length,1,"GER-037: o resultado deve ser enviado ao servidor uma vez");
  assert.match(resultadoEnviado[0].body.id,/^[A-Za-z0-9_-]{8,40}$/,"GER-037: o resultado tem identificador idempotente");
  assert.ok(syncCalls.some(c=>c.method==="GET"),"GER-037: ao iniciar sessão o cliente lê o estado do servidor");
  assert.ok(app.innerHTML.includes("0,0 / 20 valores"));
  assert.match(app.innerHTML,/REPROVADO/);
  await navegar("#/rever");
  assert.match(app.innerHTML,/Não respondida/);

  // O fim do tempo submete automaticamente, sem pedir confirmação.
  await navegar("#/exame/40");
  assert.match(app.innerHTML,/Pergunta 1 de 25/);
  agora+=(context.window.APP.minutos*60000)+1000;
  intervalCallback();
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(app.innerHTML,/exame submetido automaticamente/);
  assert.ok(app.innerHTML.includes("Em branco: <b>25</b>"));

  // FE-013: isola o cenário de persistência de tentativas anteriores criadas nos testes de catálogo.
  localStorage.removeItem("estrada.conta.uid-teste.exame.em-curso.43");
  localStorage.removeItem("estrada.conta.uid-teste.exame.em-curso.46");
  // A tentativa activa deve sobreviver ao reload sem reiniciar o cronómetro.
  await navegar("#/exame/43");
  const respostaGuardada=context.window.EXAMES_DISTRIBUIDOS[43][0].correta;
  app.click("responder",{"data-indice":String(respostaGuardada)});
  app.click("proxima");
  const estadoGuardado=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.43"));
  assert.equal(estadoGuardado.n,43,"O exame activo deve ser guardado");
  assert.equal(estadoGuardado.i,1,"A pergunta actual deve ser guardada");
  assert.equal(estadoGuardado.resp[0],respostaGuardada,"A resposta anterior deve ser guardada");

  // Abrir outro exame não pode invalidar nem apagar a tentativa do Exame 43.
  const prazo43=estadoGuardado.fim;
  await navegar("#/exame/46");
  assert.match(app.innerHTML,/Exame 46 · Pergunta 1 de 25/,"Outro exame deve abrir sem ser bloqueado pela tentativa anterior");
  assert.ok(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.43"),"A tentativa do Exame 43 deve continuar guardada ao abrir o Exame 46");
  const estado46=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.46"));
  assert.equal(estado46.n,46,"O Exame 46 deve ter uma chave de armazenamento independente");
  await navegar("#/exame/43");
  assert.match(app.innerHTML,/Exame 43 · Pergunta 2 de 25/,"Ao regressar ao Exame 43, deve recuperar a pergunta em que ficou");
  assert.equal(JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.43")).fim,prazo43,"Alternar de exame não pode reiniciar o prazo original");

  agora+=30*60*1000+1000;
  vm.runInContext(appSource,context);
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(app.innerHTML,/Pergunta 2 de 25/,"Após reload deve retomar na pergunta actual");
  intervalCallback();
  assert.equal(timerNodes.tempo.textContent,"29:59","Após 30 minutos decorridos, o cronómetro deve mostrar o tempo real restante, não 60:00");
  app.click("anterior");
  assert.ok(app.innerHTML.includes("aria-pressed='true'"),"A resposta já seleccionada deve continuar seleccionada após reload");
  assert.equal(JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.43")).resp[0],respostaGuardada);

  // Se o prazo terminar enquanto a página estiver fechada, o reload submete automaticamente.
  await navegar("#/exame/44");
  app.click("proxima");
  agora+=61*60*1000;
  vm.runInContext(appSource,context);
  await new Promise(resolve=>setImmediate(resolve));
  assert.ok(app.innerHTML.includes("exame submetido automaticamente"),"Uma tentativa expirada durante o reload deve ser submetida automaticamente");
  assert.ok(app.innerHTML.includes("Em branco: <b>25</b>"));
  assert.equal(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.44"),null,"A tentativa do Exame 44 deve ser limpa após a submissão");

  // Um estado corrompido deste exame deve ser tratado sem alerta e sem bloquear a abertura.
  localStorage.setItem("estrada.conta.uid-teste.exame.em-curso.45","{estado-corrompido");
  confirmar=false;
  await navegar("#/exame/45");
  assert.match(app.innerHTML,/Pergunta 1 de 25/,"Estado inválido deve ser limpo automaticamente e o exame deve abrir");
  const estado45=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.45"));
  assert.equal(estado45.n,45,"O novo estado válido do Exame 45 deve substituir o registo corrompido");

  // GER-027/FE-015: os planos Básicos dão acesso até 25; os Completos até 51.
  await definirSubscricao(assinatura("weekly_basic",25,agora+86400000,agora+86400000));
  await navegar("#/exames");
  assert.ok(app.innerHTML.includes("<a class='sim livre' href='#/exame/4'>"),
    "O plano Básico deve desbloquear os Exames 4–25");
  assert.ok(app.innerHTML.includes("<a class='sim bloq' href='#/exame/26'>"),
    "O plano Básico deve bloquear os Exames 26–51");
  await navegar("#/exame/26");
  assert.match(app.innerHTML,/exige um plano Completo/);

  // Remove a tentativa antiga criada antes de avançar o relógio simulado.
  localStorage.removeItem("estrada.conta.uid-teste.exame.em-curso.50");
  await definirSubscricao(assinatura("monthly_full",50,agora-1000,agora+86400000));
  await navegar("#/exame/50");
  assert.match(app.innerHTML,/Pergunta 1 de 25/,
    "O plano Completo deve manter acesso durante a carência válida");

  // DADOS-084: tentativas e revisões anteriores à distribuição continuam ligadas ao banco original.
  const perguntasOriginais48=context.window.EXAMES[48];
  const ordemAntiga48=Array.from({length:25},(_,i)=>24-i);
  const respostaAntiga48=perguntasOriginais48[24].correta;
  localStorage.setItem("estrada.conta.uid-teste.exame.em-curso.48",JSON.stringify({
    versao:2,n:48,ordem:ordemAntiga48,i:2,fim:agora+20*60*1000,resp:{"0":respostaAntiga48}
  }));
  await navegar("#/exame/48");
  assert.match(app.innerHTML,/Exame 48 · Pergunta 3 de 25/,
    "A tentativa antiga deve retomar na posição original guardada");
  assert.ok(app.innerHTML.includes(perguntasOriginais48[22].enunciado),
    "A pergunta antiga deve vir do Exame 48 original, não da nova distribuição");
  const resultadoAntigo48={
    certas:1,erradas:0,branco:24,total:25,nota:0.8,aprovado:false,n:48,motivo:"manual",
    respostas:[respostaAntiga48,...Array(24).fill(null)]
  };
  sessionStorage.setItem("estrada.conta.uid-teste.ultima",JSON.stringify({
    n:48,ordem:ordemAntiga48,respostas:resultadoAntigo48.respostas,res:resultadoAntigo48
  }));
  vm.runInContext(appSource,context);
  await navegar("#/rever");
  assert.ok(app.innerHTML.includes(perguntasOriginais48[24].enunciado),
    "A revisão antiga deve reconstruir as perguntas originais pela ordem guardada");
  assert.ok(!app.innerHTML.includes(context.window.EXAMES_DISTRIBUIDOS[48][24].enunciado) ||
    context.window.EXAMES_DISTRIBUIDOS[48][24].enunciado===perguntasOriginais48[24].enunciado,
    "A revisão antiga não pode trocar o conteúdo pela nova distribuição");
  await navegar("#/exame/48");
  assert.match(app.innerHTML,/Exame 48 · Pergunta 3 de 25/,
    "A tentativa antiga deve continuar recuperável depois de abrir a revisão");

  // DADOS-082: as tentativas anteriores mantêm o enunciado antigo, enquanto as novas usam o sinal oficial corrigido.
  assert.match(context.window.EXAMES_POR_ORIGEM_LEGADO["40:8"].enunciado,/número 60/);
  assert.match(context.window.EXAMES_POR_ORIGEM["40:8"].enunciado,/número 80|80 km\/h|indicação de 80/);
  assert.match(context.window.EXAMES_POR_ORIGEM["40:12"].enunciado,/4,42 m/);
  assert.match(context.window.EXAMES_POR_ORIGEM["41:21"].enunciado,/marca R11/);
  assert.match(context.window.EXAMES_POR_ORIGEM["47:25"].opcoes[3],/atrelado de balizamento/);
  localStorage.setItem("estrada.conta.uid-teste.exame.em-curso.40",JSON.stringify({
    versao:3,n:40,ordem:Array.from({length:25},(_,i)=>i),origens:Array.from({length:25},(_,i)=>"40:"+(i+1)),
    i:7,fim:agora+3600000,resp:{}
  }));
  await definirSubscricao(assinatura("monthly_full",51,agora+86400000,agora+86400000));
  await navegar("#/exame/40");
  assert.ok(app.innerHTML.includes("número 60"),"Uma tentativa antiga v3 deve recuperar a versão anterior do E12");
  localStorage.removeItem("estrada.conta.uid-teste.exame.em-curso.40");

  await definirSubscricao(assinatura("weekly_full",50,agora-86400000,agora-1000));
  await navegar("#/exames");
  await navegar("#/exame/50");
  assert.match(app.innerHTML,/bloqueado/,
    "Uma assinatura expirada também depois da carência não pode abrir o Exame 50");

  await definirSubscricao(assinatura("weekly_basic",25,agora+86400000,agora+86400000,"outro-uid"));
  await navegar("#/exame/4");
  assert.match(app.innerHTML,/bloqueado/,
    "Uma assinatura pertencente a outro UID não pode desbloquear exames");

  await definirSubscricao(assinatura("monthly_full",50,agora+86400000,agora+86400000));
  await navegar("#/exames");
  assert.ok(app.innerHTML.includes("<a class='sim livre' href='#/exame/51'><b>Exame 51</b><small>Desbloqueado pelo plano</small>"),
    "Uma assinatura Completa antiga com exams:50 deve continuar a desbloquear o Exame 51");
  await definirSubscricao(assinatura("weekly_full",51,agora+86400000,agora+86400000));
  localStorage.removeItem("estrada.conta.uid-teste.exame.em-curso.51");
  await navegar("#/exame/51");
  assert.match(app.innerHTML,/Exame 51 · Pergunta 1 de 25/,
    "O plano Semanal Completo também deve abrir o Exame 51");
  // DADOS-006: verificar as 25 perguntas e as 11 imagens do Exame 5, incluindo a revisão.
  await definirSubscricao(assinatura("weekly_basic",25,agora+86400000,agora+86400000));
  await navegar("#/exame/5");
  assert.match(app.innerHTML,/Exame 5 · Pergunta 1 de 25/);
  const perguntas5Originais=context.window.EXAMES[5];
  const perguntas5=context.window.EXAMES_DISTRIBUIDOS[5];
  const imagens5=perguntas5.filter(q=>q.imagem && q.imagem.src);
  assert.equal(perguntas5Originais.length,25);
  assert.equal(perguntas5Originais.filter(q=>q.imagem && q.imagem.src).length,11,
    "O banco original do Exame 5 deve conservar as 11 imagens");
  assert.ok(imagens5.length===15 || imagens5.length===16,
    "O Exame 5 redistribuído deve ter 15 ou 16 perguntas com imagem");
  for(const q of imagens5)assert.ok(fs.existsSync(path.join(root,q.imagem.src)),"Imagem redistribuída em falta: "+q.imagem.src);
  app.click("responder",{"data-indice":String(perguntas5[0].correta)});
  app.click("proxima");
  confirmar=true;
  app.click("submeter");
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(app.innerHTML,/Resultado do exame 5/);
  assert.match(app.innerHTML,/href='#\/rever'>Rever exame/,"O resultado deve permitir rever o exame");
  assert.match(app.innerHTML,/href='#\/exames'>Ver exames/,"O resultado deve permitir abrir o catálogo");
  assert.match(app.innerHTML,/href='#\/exame\/5'>Fazer novamente/,"O resultado deve permitir repetir o mesmo exame");
  await navegar("#/rever");
  for(const q of imagens5)assert.ok(app.innerHTML.includes("src='"+q.imagem.src+"'"),"A revisão deve apresentar a imagem "+q.imagem.src);
  assert.equal((app.innerHTML.match(/class='acoes-resultado acoes-revisao'/g)||[]).length,2,
    "A revisão deve apresentar os mesmos comandos no topo e no final");
  assert.equal((app.innerHTML.match(/href='#\/resultado'>Voltar ao resultado/g)||[]).length,2,
    "O retorno ao resultado deve estar disponível no topo e no final");
  assert.equal((app.innerHTML.match(/href='#\/exames'>Ver exames/g)||[]).length,2,
    "O catálogo deve estar disponível no topo e no final da revisão");
  assert.equal((app.innerHTML.match(/href='#\/exame\/5'>Fazer novamente/g)||[]).length,2,
    "A repetição do mesmo exame deve estar disponível no topo e no final");
  assert.equal((app.innerHTML.match(/href='#\/'>Menu inicial/g)||[]).length,2,
    "O menu inicial deve estar disponível no topo e no final");
  await navegar("#/exame/5");
  assert.match(app.innerHTML,/Exame 5 · Pergunta 1 de 25/,
    "Fazer novamente deve iniciar o mesmo exame desde a pergunta 1");
  const novaTentativa5=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.5"));
  assert.equal(novaTentativa5.i,0,"A nova tentativa deve começar na primeira pergunta");
  assert.deepEqual(novaTentativa5.resp,{},"A nova tentativa não pode reutilizar respostas anteriores");

  // FE-015: ordem aleatória persistente e nova ordem numa nova tentativa.
  await definirSubscricao(assinatura("monthly_full",51,agora+86400000,agora+86400000));
  localStorage.removeItem("estrada.conta.uid-teste.exame.em-curso.51");
  valoresAleatorios=Array(24).fill(0);
  await navegar("#/exame/51");
  const tentativa51a=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.51"));
  assert.equal(tentativa51a.versao,4,"A tentativa nova deve guardar a versão com origem, ordem e versão da distribuição");
  assert.equal(tentativa51a.versaoDistribuicao,2,"A tentativa nova deve identificar a distribuição com imagens oficiais");
  assert.equal(tentativa51a.origens.length,25,"A tentativa deve preservar os 25 identificadores de origem");
  assert.equal(tentativa51a.ordem[0],1,"O embaralhamento deve alterar a primeira pergunta neste cenário determinístico");
  assert.ok(app.innerHTML.includes(context.window.EXAMES_DISTRIBUIDOS[51][1].enunciado),
    "O enunciado apresentado deve corresponder ao índice guardado na ordem aleatória");
  const ordem51a=tentativa51a.ordem.slice();
  const correcta51=context.window.EXAMES_DISTRIBUIDOS[51][ordem51a[0]].correta;
  app.click("responder",{"data-indice":String(correcta51)});
  app.click("proxima");
  const estado51guardado=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.51"));
  assert.equal(estado51guardado.i,1);
  assert.equal(estado51guardado.resp[0],correcta51);
  vm.runInContext(appSource,context);
  await new Promise(resolve=>setImmediate(resolve));
  const estado51recarregado=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.51"));
  assert.deepEqual(estado51recarregado.ordem,ordem51a,"O reload deve preservar exactamente a mesma ordem");
  assert.equal(estado51recarregado.resp[0],correcta51,"O reload deve preservar a resposta associada à pergunta");
  assert.ok(app.innerHTML.includes(context.window.EXAMES_DISTRIBUIDOS[51][ordem51a[1]].enunciado),
    "Após reload deve aparecer a pergunta seguinte da mesma ordem");
  confirmar=true;
  app.click("submeter");
  await new Promise(resolve=>setImmediate(resolve));
  vm.runInContext(appSource,context);
  await new Promise(resolve=>setImmediate(resolve));
  await navegar("#/rever");
  const posicaoPrimeira=app.innerHTML.indexOf(context.window.EXAMES_DISTRIBUIDOS[51][ordem51a[0]].enunciado);
  const posicaoSegunda=app.innerHTML.indexOf(context.window.EXAMES_DISTRIBUIDOS[51][ordem51a[1]].enunciado);
  assert.ok(posicaoPrimeira>=0 && posicaoSegunda>posicaoPrimeira,
    "A revisão após reload do resultado deve manter a ordem apresentada");
  valoresAleatorios=Array(24).fill(0.999999);
  await navegar("#/exame/51");
  const tentativa51b=JSON.parse(localStorage.getItem("estrada.conta.uid-teste.exame.em-curso.51"));
  assert.equal(tentativa51b.ordem[0],0,"Uma nova tentativa deve gerar uma nova ordem");
  assert.notDeepEqual(tentativa51b.ordem,ordem51a,"A nova tentativa não deve reutilizar a ordem anterior");
  console.log("GER-027/FE-002/FE-013/FE-015/DADOS-006 PASSOU: acesso completo 1–51, compatibilidade legacy, ordem aleatória, retoma, revisão e Exame 5.");

  // BE-002: visitante pode navegar, mas precisa de autenticação Firebase antes de iniciar um exame.
  // Mantém uma subscrição Completa válida para testar a retoma do exame seleccionado após login.
  authState.user=null;
  if(authState.listener)authState.listener(null);
  await navegar("#/exames");
  assert.match(app.innerHTML,/<h1>Exames<\/h1>/,"O catálogo deve continuar público");
  await navegar("#/exame/42");
  assert.equal(location.hash,"#/entrar","Visitante deve ser encaminhado para autenticação");
  assert.equal(localStorage.getItem("estrada.exame.pendente"),"42","O exame seleccionado deve ficar preservado");
  assert.match(app.innerHTML,/id='auth-form'/,"O ecrã de autenticação deve apresentar formulário real");
  app.click("auth-cancel",{},true); // clique num descendente: closest() deve encontrar o botão
  assert.equal(localStorage.getItem("estrada.exame.pendente"),null,"Cancelar deve limpar o exame pendente");
  await navegar("#/exames");
  await navegar("#/exame/42");
  assert.equal(localStorage.getItem("estrada.exame.pendente"),"42","Uma nova selecção deve ser guardada");
  assert.ok(app.innerHTML.includes("Continuar com Google"),"O botão Google deve estar disponível quando OAuth está activado");
  app.click("auth-google");
  await new Promise(resolve=>setImmediate(resolve));
  assert.ok(authState.calls.some(c=>c.method==="google" && c.provider==="google"),
    "Em Android, o botão Google deve usar o popup, como nos Preview que o dono validou");
  assert.ok(!authState.calls.some(c=>c.method==="google-redirect"),
    "Em Android, o redireccionamento só é usado se o popup for bloqueado");
  window.navigator.userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
  app.click("auth-google");
  await new Promise(resolve=>setImmediate(resolve));
  assert.ok(authState.calls.some(c=>c.method==="google" && c.provider==="google"),
    "Em computadores, o botão deve manter Firebase Google Auth por popup");
  // Termina a sessão Google e selecciona novamente o exame para testar o fluxo email isoladamente.
  app.click("auth-logout");
  await new Promise(resolve=>setImmediate(resolve));
  await navegar("#/exames");
  await navegar("#/exame/42");
  app.click("auth-mode");
  assert.ok(app.innerHTML.includes("Criar conta"),"Deve existir modo de registo");
  assert.ok(app.innerHTML.includes("Email ou número de telefone"),"O formulário deve ter um único campo para email ou telefone");
  assert.ok(!app.innerHTML.includes("Entrar ou criar conta com telefone"),"Não deve existir uma opção separada para mudar para telefone");
  const senhaCurta={"#auth-first-name":{value:"Candidato"},"#auth-last-name":{value:"Teste"},"#auth-identifier":{value:"candidato@estrada.test"},"#auth-password":{value:"1234567"},"#auth-confirm-password":{value:"1234567"}};
  app.listeners.submit({target:{id:"auth-form",querySelector:s=>senhaCurta[s]},preventDefault(){}});
  assert.ok(app.innerHTML.includes("entre 8 e 128 caracteres"),"O registo deve exigir palavra-passe com pelo menos 8 caracteres");
  const registoValido={"#auth-first-name":{value:"Novo"},"#auth-last-name":{value:"Utilizador"},"#auth-identifier":{value:"novo@estrada.test"},"#auth-password":{value:"senha-segura-123"},"#auth-confirm-password":{value:"senha-segura-123"}};
  app.listeners.submit({target:{id:"auth-form",querySelector:s=>registoValido[s]},preventDefault(){}});
  await new Promise(resolve=>setImmediate(resolve));
  await new Promise(resolve=>setImmediate(resolve));
  assert.ok(!app.innerHTML.includes("confirmares o teu email"),"O registo não deve exigir confirmação por email");
  assert.ok(emailCheckCalls>0,"O registo deve validar o domínio do email antes de criar a conta");
  assert.ok(authState.calls.some(c=>c.method==="registo"),"O Firebase deve criar a conta por email");
  assert.ok(authState.user && authState.user.emailVerified===false,"A conta não verificada deve continuar autenticada");
  assert.equal(authState.user.email,"novo@estrada.test","A sessão deve pertencer à conta criada sem confirmação");
  app.click("auth-mode");
  const authInputs={"#auth-identifier":{value:"candidato@estrada.test"},"#auth-password":{value:"senha-segura-123"}};
  app.listeners.submit({target:{id:"auth-form",querySelector:s=>authInputs[s]},preventDefault(){}});
  await new Promise(resolve=>setImmediate(resolve));
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(location.hash,"#/exame/42","Após login deve retomar o exame seleccionado");
  assert.match(app.innerHTML,/Pergunta 1 de 25/,"O exame só deve começar depois do login");
  assert.equal(localStorage.getItem("estrada.exame.pendente"),null,"O destino pendente deve ser limpo após retomar");
  assert.ok(authState.calls.some(c=>c.method==="login"),"O login deve usar Firebase Authentication");

  // CACHE-001: duas contas no mesmo navegador não podem partilhar tentativas em curso.
  await navegar("#/exame/2");
  assert.match(app.innerHTML,/Exame 2 · Pergunta 1 de 25/);
  const respostaConta1=context.window.EXAMES_DISTRIBUIDOS[2][0].correta;
  app.click("responder",{"data-indice":String(respostaConta1)});
  app.click("proxima");
  const chaveConta1="estrada.conta.uid-teste.exame.em-curso.2";
  const estadoConta1=JSON.parse(localStorage.getItem(chaveConta1));
  assert.equal(estadoConta1.i,1,"A primeira conta deve guardar a pergunta actual");
  app.click("auth-logout");
  await new Promise(resolve=>setImmediate(resolve));
  await fakeAuth.signInWithEmailAndPassword("segunda@estrada.test","senha-segura-123");
  await new Promise(resolve=>setImmediate(resolve));
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(authState.user.uid,"uid-segunda","A segunda sessão deve ter UID diferente");
  await navegar("#/exame/2");
  assert.match(app.innerHTML,/Exame 2 · Pergunta 1 de 25/,
    "A segunda conta deve iniciar uma tentativa própria, sem retomar a primeira");
  const chaveConta2="estrada.conta.uid-segunda.exame.em-curso.2";
  const estadoConta2=JSON.parse(localStorage.getItem(chaveConta2));
  assert.equal(estadoConta2.i,0,"A segunda conta deve ter o seu próprio estado inicial");
  assert.equal(JSON.parse(localStorage.getItem(chaveConta1)).i,1,
    "A tentativa da primeira conta deve permanecer intacta e isolada");

  app.click("auth-logout");
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(authState.user,null,"O logout deve terminar a sessão Firebase");
  console.log("BE-002/CACHE-001 PASSOU: fluxo de autenticação e isolamento real de tentativas entre dois UID Firebase simulados.");
})().catch(error=>{console.error(error);process.exitCode=1;});

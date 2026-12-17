#!/usr/bin/env node
"use strict";
const fs=require("fs"),path=require("path");
const root=path.resolve(process.argv[2]||path.join(__dirname,".."));
const required=["docs/ACOMPANHAMENTO/PLANO-MESTRE.md","PENDENTE.md","data/exames/PENDENTE.md","HISTORICO.md","docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md"];
const errors=[],docs={};
for(const rel of required){const f=path.join(root,rel);if(!fs.existsSync(f))errors.push("Ficheiro obrigatório em falta: "+rel);else docs[rel]=fs.readFileSync(f,"utf8");}
function fail(){for(const e of errors)console.error("ERRO: "+e);console.error("Falhas encontradas: "+errors.length+". Nenhum ficheiro foi alterado.");process.exit(1);}
if(errors.length)fail();
const idPattern=/\b(?:GER|FE|DADOS)-\d{3}\b/g,heading=/^##\s+((?:GER|FE|DADOS)-\d{3})\s+—/gm;
function sections(s){const ms=[...s.matchAll(heading)];return ms.map((m,i)=>({id:m[1],body:s.slice(m.index,i+1<ms.length?ms[i+1].index:s.length)}));}
const active=new Map();
for(const rel of ["PENDENTE.md","data/exames/PENDENTE.md"])for(const t of sections(docs[rel])){
 if(active.has(t.id))errors.push("ID duplicado nas pendências: "+t.id+" ("+active.get(t.id)+" e "+rel+")");else active.set(t.id,rel);
 if(!/^- Estado:\s*.+/m.test(t.body))errors.push(t.id+": estado não declarado em "+rel);
 if(/^- Estado:\s*CONCLU[IÍ]DA\b/im.test(t.body))errors.push(t.id+" continua em PENDENTE mas está marcada CONCLUÍDA");
 if(/^- Estado:\s*SUPERADA\b/im.test(t.body))errors.push(t.id+" continua em PENDENTE mas está marcada SUPERADA");
}
function historyPhaseNumbers(s){return [...s.matchAll(/^## .*?Fase (\d+) — .*?CONCLU[IÍ]D[AO]/gmi)].map(m=>+m[1]);}
const plan=docs["docs/ACOMPANHAMENTO/PLANO-MESTRE.md"],phases=[...plan.matchAll(/^# Fase (\d+) —/gm)].map(m=>+m[1]);
if(phases.length===0)errors.push("Plano mestre sem fases activas.");
for(let i=0;i<phases.length;i++){
 if(phases[i]<1||phases[i]>8)errors.push("Plano mestre: fase fora do intervalo 1–8: "+phases[i]);
 if(i>0&&phases[i]<=phases[i-1])errors.push("Plano mestre: fases repetidas ou fora de ordem ("+phases[i-1]+" seguida de "+phases[i]+")");
}
const completedPhaseHeadings=historyPhaseNumbers(docs["docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md"]);
for(const n of completedPhaseHeadings)if(phases.includes(n))errors.push("Fase "+n+" consta simultaneamente no plano activo e no histórico de conclusão");
const phaseCoverage=new Set([...phases,...completedPhaseHeadings]);
for(let n=1;n<=8;n++)if(!phaseCoverage.has(n))errors.push("Fase "+n+" não consta nem no plano activo nem no histórico");
for(const n of phaseCoverage)if(n<1||n>8)errors.push("Histórico contém fase fora do intervalo 1–8: "+n);
const planSections=[...plan.matchAll(/^#{1,3}\s+([^\n]+)\n([\s\S]*?)(?=^#{1,3}\s+|$)/gm)];
for(const section of planSections){
 const heading=section[1],body=section[2];
 const etapa=/^(?:Tarefa\s+\d+\.\d+|Etapa\s+\d+\.\d+)/i.test(heading);
 const declaradaConcluida=/\*\*Estado:\s*CONCLU[IÍ]D[AO]/i.test(body);
 const aceiteComValidacaoAdiada=/\*\*Estado:\s*CONCLU[IÍ]DA POR ACEITAÇÃO\b/i.test(body)&&/\b(?:adiad[ao]|pendente)\b/i.test(body);
 if(etapa&&declaradaConcluida&&!aceiteComValidacaoAdiada)
  errors.push("Etapa concluída continua no plano activo: "+heading);
}
const history=docs["HISTORICO.md"]+"\n"+docs["docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md"];
const known=new Set([...active.keys(),...(history.match(idPattern)||[])]),refs=new Set(plan.match(idPattern)||[]);
for(const id of refs)if(!known.has(id))errors.push("Plano mestre referencia "+id+", mas o ID não aparece nas pendências nem nos históricos");
console.log("Acompanhamento: "+phases.length+" cabeçalhos de fase; "+active.size+" IDs activos únicos; "+refs.size+" IDs referenciados no plano.");
if(errors.length)fail();
console.log("OK: estrutura e referências do acompanhamento coerentes.");

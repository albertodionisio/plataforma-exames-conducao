#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path");
function gerar(root) {
  const files={
    plan:"docs/ACOMPANHAMENTO/PLANO-MESTRE.md",
    pending:"PENDENTE.md",
    dataPending:"data/exames/PENDENTE.md",
    history:"HISTORICO.md",
    completion:"docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md"
  };
  const data={};
  for(const [key,rel] of Object.entries(files)){
    const full=path.join(root,rel);
    if(!fs.existsSync(full))throw new Error("Ficheiro obrigatório em falta: "+rel);
    data[key]=fs.readFileSync(full,"utf8");
  }
  const phaseMatches=[...data.plan.matchAll(/^# Fase (\d+) — ([^\n]+)$/gm)];
  const activePhases=phaseMatches.map((m,i)=>({
    n:Number(m[1]),title:m[2],
    body:data.plan.slice(m.index,i+1<phaseMatches.length?phaseMatches[i+1].index:data.plan.length)
  }));
  const completedPhases=new Set([...data.completion.matchAll(/^## .*?Fase (\d+) — .*?CONCLU[IÍ]D[AO]/gmi)].map(m=>Number(m[1])));
  const phaseByTask=new Map();
  for(const phase of activePhases){
    for(const id of new Set(phase.body.match(/\b(?:GER|FE|DADOS)-\d{3}\b/g)||[])){
      const arr=phaseByTask.get(id)||[];arr.push("Fase "+phase.n);phaseByTask.set(id,arr);
    }
  }
  function parseTasks(text,source){
    const re=/^##\s+((?:GER|FE|DADOS)-\d{3})\s+—\s+([^\n]+)$/gm,ms=[...text.matchAll(re)];
    return ms.map((m,i)=>{
      const end=i+1<ms.length?ms[i+1].index:text.length;
      const body=text.slice(m.index,end);
      const stateMatch=body.match(/^- Estado:\s*([^\n]+)/m);
      const state=stateMatch?stateMatch[1].split(/\s+—\s+/)[0].trim():"SEM ESTADO";
      const signal=(body.match(/último sinal:\s*([^\n]+)/i)||[])[1]||"—";
      return {id:m[1],title:m[2].trim(),state,signal:signal.trim(),source,phase:(/^(?:DADOS)-/.test(m[1])?"Fase 2":((m[2].match(/Fase\s+(\d+)/i)||[])[1]?"Fase "+m[2].match(/Fase\s+(\d+)/i)[1]:"Transversal / fase por mapear"))};
    });
  }
  const tasks=[...parseTasks(data.pending,"PENDENTE.md"),...parseTasks(data.dataPending,"data/exames/PENDENTE.md")];
  const seen=new Set(),unique=[];
  for(const task of tasks){if(seen.has(task.id))continue;seen.add(task.id);unique.push(task);}
  unique.sort((a,b)=>a.id.localeCompare(b.id,"en"));
  const lines=[
    "# Índice automático de tarefas — ESTRADA-JB",
    "",
    "> Ficheiro gerado automaticamente em cada actualização da main. Não editar manualmente. As fontes oficiais continuam a ser PENDENTE.md, data/exames/PENDENTE.md, HISTORICO.md e docs/ACOMPANHAMENTO/PLANO-MESTRE.md.",
    "",
    "**Gerado em:** "+new Date().toISOString(),
    "**Tarefas activas:** "+unique.length,
    "",
    "## Estado das oito fases",
    "",
    "| Fase | Estado | Designação |",
    "|---:|---|---|"
  ];
  for(let n=1;n<=8;n++){
    const active=activePhases.find(x=>x.n===n);
    const done=completedPhases.has(n);
    const status=done?"CONCLUÍDA":active?"ACTIVA":"SEM REGISTO";
    const title=active?active.title:(done?"Registada no histórico":"—");
    lines.push("| "+n+" | "+status+" | "+title.replace(/\|/g,"\\|")+" |");
  }
  lines.push("","## Tarefas em aberto","","| ID | Fase | Tarefa | Estado | Fonte | Último sinal |","|---|---|---|---|---|---|");
  for(const t of unique){
    const clean=s=>String(s||"—").replace(/\|/g,"\\|").replace(/\s+/g," ").slice(0,150);
    lines.push("| "+t.id+" | "+clean(t.phase)+" | "+clean(t.title)+" | "+clean(t.state)+" | "+t.source+" | "+clean(t.signal)+" |");
  }
  lines.push("","## Próxima acção indicada no plano","");
  const next=data.plan.match(/^## Próxima acção recomendada\s*\n([\s\S]*?)(?=^## |\s*$)/m);
  lines.push(next?next[1].trim():"Consultar docs/ACOMPANHAMENTO/PLANO-MESTRE.md.");
  lines.push("");
  return lines.join("\n");
}
if(require.main===module){
  const root=path.resolve(process.argv[2]||path.join(__dirname,".."));
  const output=path.join(root,"docs/ACOMPANHAMENTO/INDICE-TAREFAS.md");
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,gerar(root)+"\n","utf8");
  process.stdout.write("Índice de acompanhamento actualizado: "+path.relative(root,output)+"\n");
}
module.exports=gerar;

#!/usr/bin/env node
"use strict";
const fs=require("fs"),os=require("os"),path=require("path"),{spawnSync}=require("child_process");
const validator=path.join(__dirname,"validar-acompanhamento.js"),temp=fs.mkdtempSync(path.join(os.tmpdir(),"estrada-acompanhamento-"));
function put(rel,s){const f=path.join(temp,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s);}
function run(){return spawnSync(process.execPath,[validator,temp],{encoding:"utf8"});}
const phases=[2,3,4,5,6,8].map(n=>"# Fase "+n+" — Fase "+n).join("\n");
const completed="# Histórico de conclusão\n## 2026-12-11 — Fase 1 — Responsividade — CONCLUÍDA\n## 2026-12-11 — Fase 7 — Preparação — CONCLUÍDA\n## 2026-12-11 — Fase 5.1 — Estratégia Android — CONCLUÍDA\n";
const task="## GER-041 — Teste\n- Estado: EM CURSO — Teste — 2026-12-11 — ficheiros: docs/ — último sinal: 2026-12-11\n- Pedido: testar validador\n- Onde mexer: scripts/\n- Pronto quando: testes passam\n- Cuidados: não alterar reservas\n";
const dataTask="## DADOS-001 — Exame 2\n- Estado: EM CURSO — Teste — último sinal: 2026-12-11\n";
const transversalTask="## GER-023 — Cache individual por UID\n- Estado: EM VALIDAÇÃO\n";
put("docs/ACOMPANHAMENTO/PLANO-MESTRE.md",phases+"\nGER-041\n");put("PENDENTE.md",task+transversalTask);put("data/exames/PENDENTE.md","# Pendências de dados\n"+dataTask);put("HISTORICO.md","# Histórico\n");put("docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md",completed);
let r=run();if(r.status!==0)throw Error("Caso válido falhou:\n"+r.stdout+r.stderr);
put("data/exames/PENDENTE.md",task);r=run();if(r.status===0||!r.stderr.includes("ID duplicado"))throw Error("Não detectou ID duplicado.");
put("data/exames/PENDENTE.md","# Pendências\n## GER-042 — Teste superado\n- Estado: SUPERADA\n");r=run();if(r.status===0||!r.stderr.includes("marcada SUPERADA"))throw Error("Não detectou tarefa superada ainda nas pendências.");
put("data/exames/PENDENTE.md","# Pendências de dados\n");put("docs/ACOMPANHAMENTO/PLANO-MESTRE.md",phases.replace("# Fase 8 — Fase 8","")+"\nGER-041\n");r=run();if(r.status===0||!r.stderr.includes("Fase 8"))throw Error("Não detectou fase em falta.");
put("docs/ACOMPANHAMENTO/PLANO-MESTRE.md",phases+"\n## Tarefa 2.3 — Teste\n**Estado: CONCLUÍDA E VALIDADA.**\n");
r=run();if(r.status===0||!r.stderr.includes("Etapa concluída continua no plano activo"))throw Error("Não detectou tarefa concluída ainda no plano activo.");
put("data/exames/PENDENTE.md","# Pendências de dados\n"+dataTask);
put("docs/ACOMPANHAMENTO/PLANO-MESTRE.md",phases+"\nGER-041\n");
put("docs/ACOMPANHAMENTO/PLANO-MESTRE.md",phases+"\n## Etapa 3.2 — Sincronização multi-dispositivo\n**Estado: CONCLUÍDA POR ACEITAÇÃO DO PROPRIETÁRIO; confirmação prática adiada para depois do APK.**\n");
r=run();if(r.status!==0)throw Error("Aceitação com validação prática adiada deve passar:\n"+r.stdout+r.stderr);
put("docs/ACOMPANHAMENTO/PLANO-MESTRE.md",phases+"\nGER-041\n");
const gerarIndice=require("./gerar-indice-acompanhamento.js");
const index=gerarIndice(temp);
if(!index.includes("| 1 | CONCLUÍDA | Registada no histórico |")||!index.includes("| 7 | CONCLUÍDA | Registada no histórico |"))throw Error("Não reflectiu fases concluídas.");
if(!index.includes("GER-041")||!index.includes("EM CURSO")||!index.includes("DADOS-001"))throw Error("Não reflectiu tarefas e estados activos.");
if(!index.includes("| GER-023 | Transversal / fase por mapear |"))throw Error("Não deve atribuir uma fase errada a tarefas transversais.");
fs.rmSync(temp,{recursive:true,force:true});console.log("OK: testes positivos e negativos do validador de acompanhamento passaram.");

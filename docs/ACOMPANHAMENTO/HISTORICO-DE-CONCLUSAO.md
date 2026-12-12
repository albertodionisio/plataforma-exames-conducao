## 2026-12-12 — Fase 2 / Tarefa 2.2 — GER-042 — Reconciliação documental das tarefas antigas — CONCLUÍDA

- Reconciliados os estados e instruções das tarefas antigas com a `main`, os mapas, scripts, evidências de CI e histórico. As tarefas incompletas permanecem EM VALIDAÇÃO com bloqueios concretos; nenhuma tarefa de conteúdo foi encerrada por inferência.
- As notas iniciais sobre imagens não copiadas/não integradas e o bloqueio antigo do Exame 16 foram marcadas como históricas/superadas nos itens reconciliados. DADOS-079/080/082 mantêm-se adiadas; DADOS-034/039 continuam em validação.
- CI: `Validar acompanhamento` run [48950261592](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48950261592) SUCCESS; `Validar exames` run [48950126845](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48950126845) SUCCESS; `Validar integração Firebase` run [48950127308](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48950127308) SUCCESS.
- O índice automático foi actualizado no commit `10eee7e1`. GER-042 retirada das pendências e do Plano Mestre; as tarefas DADOS que aguardam confirmação visual/profissional permanecem abertas.

## 2026-12-11 — Fase 3 / Etapa 3.1 — Base Firebase, autenticação e regras Firestore — CONCLUÍDA

- Firebase Authentication e perfil mínimo Firestore implementados na `main`; autenticação Google, email/palavra-passe e telefone/palavra-passe sem SMS testados conforme a configuração/documentação do projecto.
- Confirmação do proprietário em 06/12/2026: login Google funcional no Chrome Android e regras Firestore reais publicadas, com conteúdo idêntico ao ficheiro `firestore.rules` (86 linhas) na consola Firebase.
- GitHub Actions `Validar integração Firebase` run [48742349904](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48742349904) SUCCESS no commit `98cee7d4da863158219c26ca9ec7928f11c60c49`. Todos os passos passaram: sintaxe das APIs, testes ePay, sincronização, validação de emails, configuração Firebase, autenticação por telefone e testes Authentication/Firestore nos emuladores isolados.
- **Limites:** esta conclusão cobre a base Firebase, autenticação e regras. Não encerra GER-023 (teste prático da cache entre duas contas), GER-037 (teste real em dois dispositivos), GER-035 (validação final de desempenho/subscrição) nem as tarefas ePay de retry/produção.
- Etapa retirada do Plano Mestre; as validações operacionais contínuas e os módulos separados permanecem nas respectivas tarefas activas.

## 2026-12-10 — Fase 7 — Preparação comercial e operacional — CONCLUÍDA NO ÂMBITO DEFINIDO PELO PROPRIETÁRIO

- O proprietário confirmou que não são necessárias tarefas adicionais de formalidades legais/operacionais (registo comercial, facturação, termos de utilização, política de privacidade ou procedimentos formais de suporte) no âmbito deste projecto.
- Preparação comercial realizada: teste real ePay Live de 1 MT via M-Pesa em 09/12; painel ePay confirmou a venda e receita líquida de 0,92 MZN; Semanal Básico activado com acesso aos Exames 1–25; preço normal de 50 MT reposto e confirmado visualmente na plataforma.
- A cobrança real de 50 MT não foi testada. O teste de 1 MT está concluído e não deve ser repetido.
- Âmbito e encerramento confirmados pelo proprietário em 10/12/2026. Não equivale a uma declaração geral sobre obrigações legais externas.

## 2026-12-09 — GER-036 — Teste ePay Live e reposição do preço

- Compra real de 1 MT confirmada pelo proprietário; ePay registou estado Pago e receita líquida de 0,92 MZN; Semanal Básico activado com acesso aos Exames 1–25.
- Preço normal de 50 MT reposto na interface e backend; deployment Production `dpl_HiU92hUZ7JNC5yGHhZ76kgakH3yM` (commit `99718bdb6053ecd308cde46aa74b21558ff81735`) READY.
- CI: o commit intermédio `fab9cb1` falhou porque o teste ainda esperava 1 MT; o teste foi alinhado para 50 MT em `ebe755a`. A validação ePay no commit `99718bdb` terminou com SUCCESS (run `48254566881`). O proprietário confirmou visualmente em 09/12/2026 que o site oficial apresenta 50 MT. Não foi cobrado 50 MT.

## FE-015 / GER-034 — Validação dos planos, tentativas e fluxo completo — CONCLUÍDA (2026-12-05)

- Validação automatizada dos planos e do fluxo: Free (Exames 1–3), Básicos (1–25) e Completos (1–51), incluindo compatibilidade com subscrições legadas de 50 exames, limites, estado da subscrição e isolamento por UID.
- O proprietário confirmou visualmente o Mensal Completo activo com acesso aos 51 exames, catálogo desbloqueado, realização e revisão do exame, semáforo vermelho na reprovação e apresentação do resultado.
- Corrigida a recuperação após actualizar a página: durante a consulta da subscrição é apresentado o estado «A verificar o plano e a recuperar o exame...», sem mostrar transitoriamente a página de bloqueio; o proprietário confirmou que o exame regressa correctamente.
- CI: Validar exames run [47487828487](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47487828487) SUCCESS; Validar integração Firebase run [47487828490](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47487828490) SUCCESS.
- Código: alinhamento dos planos completos a 51 exames no commit  f28a506e572d8362ca4b4207144ee354ecda349f; correcção do estado de carregamento/recuperação no commit 963e1ddd67aa70f25f2850e3176e2f651e585ab9.
- Limite registado: o semáforo vermelho foi confirmado visualmente; não foi exigido novo exame apenas para observar o verde. A lógica de aprovação e reprovação está coberta pelos testes automatizados.
- Documentos actualizados: PENDENTE.md, docs/ACOMPANHAMENTO/PLANO-MESTRE.md, docs/ESTADO-ATUAL.md, HISTORICO.md e docs/ACOMPANHAMENTO/HISTORICO-DE-CONCLUSAO.md.

## DADOS-073 — Exame 46 — CONCLUÍDA (2026-12-03)

- 25 perguntas contextualizadas; artigos mantidos no mapa. Corrigida a classificação do veículo de 3 700 kg para automóvel pesado.
- Respostas A=6/B=6/C=6/D=7; auditor de estilo sem alertas. CI `Validar exames` run `47097536373` SUCCESS.

## DADOS-077 — Exame 50 — CONCLUÍDA (2026-12-03)

- 25 perguntas e explicações reformuladas como situações de contravenções e procedimentos; artigos mantidos no mapa.
- Respostas A=7/B=6/C=6/D=6; auditor de estilo sem alertas. CI `Validar exames` run `47097536373` SUCCESS.

## DADOS-078 — Exame 51 — CONCLUÍDA (2026-12-03)

- 25 perguntas e explicações reformuladas como situações de condução; artigos mantidos no mapa. Temas desalinhados e rastreabilidade das Q8, Q9, Q13 e Q15 corrigidos.
- Respostas A=7/B=6/C=6/D=6; auditor de estilo sem alertas; falso positivo de «artigos» corrigido no auditor. CI `Validar exames` run `47097536373` SUCCESS.

## DADOS-071 — Exame 44 — CONCLUÍDA (2026-12-03)

- 25 perguntas e explicações reformuladas como situações de condução; artigos mantidos no mapa, não no texto do candidato.
- Corrigida a chave da Q15, que anteriormente apontava para uma alternativa incorrecta; a resposta agora exige assinalar a entrada de gado e utilizar os caminhos destinados.
- Respostas A=6/B=7/C=6/D=6; auditor de estilo sem alertas; imagens preservadas. CI `Validar exames` run `47096194546` SUCCESS.

## DADOS-075 — Exame 48 — CONCLUÍDA (2026-12-03)

- 25 perguntas e explicações convertidas em situações de condução; artigos mantidos no mapa, não no texto do candidato.
- Duplicações E48Q2/E10Q3 e E48Q9/E16Q1 resolvidas; Q2/Q3 fundamentadas nos arts. 90.º, n.ºs 3 e 4; Q8/Q9 distinguem distância e orientação do triângulo.
- Respostas A=7/B=6/C=6/D=6; auditor de estilo sem alertas; imagens preservadas. CI `Validar exames` run `47096002648` SUCCESS.

## DADOS-076 — Exame 49 — CONCLUÍDA (2026-12-03)

- 25 perguntas e explicações reformuladas como situações de condução; artigos mantidos no mapa, não no texto do candidato.
- Q2 substituída por decisão preventiva após consumo de álcool; Q14 substituída por proibição de marcha-atrás/inversão em auto-estrada para eliminar duplicações.
- Respostas A=7/B=6/C=6/D=6; auditor de estilo sem alertas; imagens preservadas. CI `Validar exames` run `47096002648` SUCCESS.

## DADOS-062 — Exame 1: equilíbrio das alternativas — CONCLUÍDA (2026-12-03)

- 17 alternativas reformuladas apenas na linguagem; enunciados, chaves, índices correctos, explicações, imagens e ordem preservados.
- Auditor de estilo no CI `Validar exames` run `47093649822` SUCCESS: nenhuma resposta correcta é a única alternativa mais longa.
- O mapa de rastreabilidade do Exame 1 e a auditoria das imagens permanecem assuntos separados da DADOS-062.

## DADOS-067 — Exame 40 reformulado — CONCLUÍDA (2026-12-03)

- As 25 perguntas e explicações foram convertidas em situações de condução, sem artigos no texto apresentado ao candidato; o mapa mantém a rastreabilidade normativa.
- Respostas correctas: A=7/B=6/C=6/D=6; auditor de estilo reportou zero artigos, zero «Segundo o Código», zero respostas correctas como única alternativa mais longa e zero enunciados curtos.
- As imagens permaneceram inalteradas; a integração de sinais continua adiada para o final da Fase 2.
- CI `Validar exames` run `47093649822` SUCCESS; a conclusão de DADOS-067 não encerra a revisão de duplicações de todos os 51 exames.

# Histórico de conclusão — ESTRADA-JB

## 2026-12-11 — Fase 5.1 — Estratégia de empacotamento Android — CONCLUÍDA

- GER-038 foi concluída em 09/12/2026, com a estratégia TWA aprovada e documentada em `docs/android/ESTRATEGIA-EMPACOTAMENTO.md`.
- Decisões registadas: pacote `mz.estradajb.app`, APK directo/TWA e orientação dependente do ecrã. A implementação Android continua na Etapa 5.2 (GER-039); não confundir decisão estratégica com APK concluído.


## 2026-12-11 — Fase 1 — Responsividade e experiência Web — CONCLUÍDA

- Retirada do plano activo após reconciliação das evidências existentes. FE-001 já estava concluída e registada em `HISTORICO.md`; a auditoria `docs/auditorias/interface-movel.md` documenta a confirmação final do proprietário de 03/12/2026 e os limites/âmbito da validação.
- Evidência: confirmação do proprietário; verificação estática de `styles.css`; Preview Vercel READY no deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH`, commit `a018a65bfe2e2f441bd18268250e9cc3b4701b8f`.
- O teste de acesso ao Exame 42 foi excluído do âmbito responsivo e tratado separadamente em FE-015/GER-034.


Este ficheiro preserva as etapas retiradas do plano vivo depois de concluídas e validadas. Não é uma lista de tarefas abertas. Uma etapa só entra aqui quando existe evidência verificável e, quando exigido, confirmação do proprietário.

## Fotografia histórica importada para continuidade — 03/12/2026

> Esta secção preserva o retrato documental consultado em 03/12/2026; **não representa o estado actual das tarefas**. Registos de conclusão posteriores, incluindo os que aparecem acima ou abaixo desta fotografia, prevalecem. O estado actual das tarefas abertas deve ser consultado em `PENDENTE.md` e `data/exames/PENDENTE.md`.

### Base funcional e de infraestrutura

- **BE-002 — Migração Firebase e backend ePay — CONCLUÍDA NA BRANCH (não é lançamento em produção).** Firebase Authentication, perfil mínimo Firestore, backend Vercel Functions, ePay Sandbox, callback assinado, associação da subscrição ao UID e testes de Emulator/Sandbox foram implementados. Regras Firebase reais ainda não publicadas; pagamentos Live não activados. Referência operacional: `docs/ESTADO-ATUAL.md` (deve ser actualizado para o HEAD actual).
- **FE-014 — Coerência dos cartões e acções de subscrição — CONCLUÍDA (2026-11-27).** Registo já existente em `HISTORICO.md`.
- **DADOS-058 — Auditoria de duplicações nos Exames 40–51 — CONCLUÍDA (2026-11-29) no âmbito definido.** O histórico de origem indica Exame 51 revisto e 11 perguntas substituídas; duplicações 31–39 ficaram fora desse âmbito.
- **DADOS-065 — Reformulação do Exame 38 — CONCLUÍDA (2026-11-29).** Registo existente em `HISTORICO.md`.

### Experiência Web e documentos — estado de validação

- **Fase 1 / FE-001 — Responsividade Web — CONCLUÍDA (03/12/2026).** O proprietário confirmou a validação visual e funcional das restantes dimensões e componentes, sem necessidade de repetir testes. A auditoria registou os critérios de ecrãs estreitos, menu/cabeçalho, catálogo, planos, imagens, tabelas, alvos de toque, foco, PDFs e disposição horizontal do exame. Verificação estática de `styles.css` aprovada; Preview Vercel READY no deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH`, commit `a018a65bfe2e2f441bd18268250e9cc3b4701b8f`. O teste do Exame 42 foi separado e tratado no FE-015/GER-034. FE-001 já consta como concluída em `HISTORICO.md` e `docs/ESTADO-ATUAL.md`; esta actualização elimina a contradição documental.
- **GER-031 — Leitores internos dos Sinais e do Código da Estrada — CONCLUÍDA (2026-12-03).** O proprietário confirmou que ambos os leitores já tinham sido validados anteriormente. A pendência foi retirada de `PENDENTE.md`. Esta conclusão não inclui a integração/redistribuição de sinais nas perguntas dos exames, que permanece adiada para o final da Fase 2.

### Exames, sinais e distribuição — entregas técnicas em validação

- **DADOS-080 — Integração de imagens dos Exames 36, 37 e 39 — implementação portada para a branch.** Commit de integração anteriormente registado: `fe1161ff961fcf45a15f813fcbac01ea9c4eeb21`; CI histórico aprovado. Permanecem confirmação visual e confirmação das correspondências J109/G66, bem como auditoria oficial do Exame 39. Não concluída.
- **DADOS-082 — Auditoria transversal e integração de sinais oficiais — implementação e CI registados como concluídos; validação visual/funcional do proprietário pendente.** Exames 39, 40, 41, 42 e 47; correcções confrontadas com PDF oficial; compatibilidade com tentativas antigas. Runs registados: 46702621588 e 46702621658. Não concluída até validação do proprietário.
- **DADOS-084 — fotografia de 03/12:** a validação do proprietário ainda estava pendente nessa data. O registo de 11/12 mais abaixo confirma a conclusão e substitui expressamente este estado antigo.
- **FE-015 / GER-034 — fotografia de 03/12:** a validação visual/funcional ainda estava pendente nessa data. O registo de conclusão de 05/12 no início deste ficheiro substitui este estado antigo; a tarefa não é trabalho activo.
- **DADOS-066 — fotografia de 03/12:** o estado parcial aqui registado foi superado pelo registo de conclusão de 03/12 mais abaixo. Não é trabalho activo.
- **DADOS-079 — Auditoria de sinais dos Exames 1–30 — trabalho parcial histórico; reserva pertence a outra sessão.** Não concluída; requer autorização do proprietário para eventual transferência.
- **DADOS-034 — fotografia de 03/12:** a tarefa estava reservada a outra sessão. Em 11/12, o proprietário autorizou a assunção de reservas antigas; contudo, a actualização do estado na lista de dados continua bloqueada pela reserva activa DADOS-086 sobre o ficheiro inteiro `data/exames/PENDENTE.md` e `HISTORICO.md`. Não tratar como concluída nem editar esses ficheiros enquanto a reserva se mantiver.

### GitHub, CI e Preview — fotografia da consulta de 2026-12-03

- Branch de trabalho: `feat/firebase-full-migration`.
- Commit consultado antes da criação deste acompanhamento: `e6469b15b6baeff3de1dda4392ca2ac17f42a456`.
- Preview Vercel para esse commit: **READY**, deployment `dpl_HT3KAEDrzwzNBCFuFxh3n7Xm36Lh`; alias estável da branch: `https://plataforma-exames-conducao-git-feat-firebase-full-3be547-jjb18.vercel.app`.
- GitHub Actions: `Validar integração Firebase` SUCCESS no commit `e6469b15`; `Validar exames` SUCCESS no commit anterior `95e10375`. Confirmar sempre os runs do HEAD antes de declarar o estado actual.
- PR #3: aberta, draft, não merged; a consulta indicou `mergeable_state: dirty`, 939 commits e 361 ficheiros alterados. Exige reconciliação e revisão; não fazer merge sem autorização.
- `main` não foi alterada por este acompanhamento; nenhuma publicação de produção foi efectuada.

## Registos adicionados em 2026-12-03

### 2026-12-03 — Fase 1 / Etapa 1.1 — FE-001 — CONCLUÍDA

- **O que foi concluído:** responsividade da versão Web, incluindo adaptação a ecrãs estreitos e orientação vertical/horizontal, layout de exame com imagem, imagens flexíveis, tabelas, cartões, controlos de toque e foco.
- **Evidência:** confirmação final do proprietário em 03/12/2026 de que as restantes verificações visuais/funcionais já estão comprovadas; verificação estática CSS aprovada; Preview Vercel READY no deployment `dpl_D6Vp1tRQyuWcW4xT6aQwvexLYkWH` (commit `a018a65b`). A falha do Exame 42 foi separada da responsividade e será testada pelo proprietário no fluxo de acesso/planos.
- **Documentos/IDs actualizados:** FE-001 removida de `PENDENTE.md`; auditoria `docs/auditorias/interface-movel.md` actualizada; conclusão registada em `HISTORICO.md`; etapa 1.1 retirada do plano activo. Sem alterações a `main`, merge ou produção.


### 2026-12-03 — Fase 2 / Etapa 2.5 — DADOS-068 — Exame 41 — CONCLUÍDA

- Reformuladas as 25 perguntas e explicações em situações práticas, sem referências a artigos ou fórmulas como «Segundo o Código».
- Preservadas as 23 imagens existentes; as perguntas 1 e 2 continuam sem imagem. Nenhuma integração ou redistribuição de sinais foi feita.
- Distribuição das respostas correctas: A=6, B=6, C=7, D=6. Auditor de estilo: 0 referências a artigos, 0 enunciados curtos, 4 respostas correctas com maior comprimento único (limite 6).
- Mapa de rastreabilidade actualizado: distribuição, imagens, comparação entre exames e correcção da marca R11 na pergunta 21.
- Evidência: commit `421e7a88fdc4`; GitHub Actions [Validar exames run 47094300241](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47094300241) SUCCESS.


### 2026-12-03 — Fase 2 / Etapa 2.5 — DADOS-076 — Exame 49 — CONCLUÍDA

- Reformuladas as 25 perguntas e explicações em situações práticas, sem referências a artigos nem fórmulas como «Segundo o Código».
- Distribuição das respostas correctas A=7/B=6/C=6/D=6; auditor de estilo: 0 referências a artigos, 0 enunciados «Segundo o Código», 0 respostas correctas como única alternativa mais longa e 0 enunciados curtos.
- Q2 mantém-se distinta de E8Q6: avalia a decisão segura de não conduzir após consumir álcool, enquanto E8Q6 avalia o limite legal. Q14 passou a testar a proibição de marcha atrás/inversão na auto-estrada, sem repetir a saída pela via de desaceleração do Exame 32.
- Campos de imagem preservados; mapa de rastreabilidade actualizado.
- Evidência: commit `7f854fba9281`; GitHub Actions [Validar exames run 47095737179](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47095737179) SUCCESS.


### 2026-12-03 — Fase 2 / Etapa 2.5 — DADOS-075 — Exame 48 — CONCLUÍDA

- Reformuladas as 25 perguntas e explicações em situações práticas, sem referências a artigos nem fórmulas como «Segundo o Código».
- Distribuição das respostas correctas A=7/B=6/C=6/D=6; auditor de estilo: 0 referências a artigos, 0 enunciados «Segundo o Código», 0 respostas correctas como única alternativa mais longa e 0 enunciados curtos.
- Q2 passou a testar a imobilização segura do veículo quando as luzes avariam numa auto-estrada; Q9 passou a testar a posição vertical do triângulo, distinta da distância de colocação e da visibilidade; Q25 foi reformulada sem referência ao Código no enunciado.
- Campos de imagem preservados; mapa de rastreabilidade actualizado.
- Evidência: commit `be730f0650a6`; GitHub Actions [Validar exames run 47096002648](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096002648) SUCCESS.


### 2026-12-03 — Fase 2 / Etapa 2.5 — DADOS-072 — Exame 45 — CONCLUÍDA

- Reformuladas as 25 perguntas e explicações como situações do dia-a-dia, sem referências a artigos nem fórmulas como «Segundo o Código».
- Distribuição das respostas correctas A=6/B=6/C=7/D=6; auditor de estilo: 0 referências a artigos, 0 enunciados «Segundo o Código», 2 respostas correctas como única alternativa mais longa (limite 6) e 0 enunciados curtos.
- Preservados os temas e a ordem das 25 perguntas; nenhuma imagem foi alterada. O mapa de rastreabilidade foi actualizado com a competência e a base legal de cada pergunta.
- Evidência: commit `74cc123918d1`; GitHub Actions [Validar exames run 47096661380](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096661380) SUCCESS.


### 2026-12-03 — Fase 2 / Etapa 2.5 — DADOS-066 — Exame 39 — CONCLUÍDA

- As 25 perguntas e explicações mantêm formato de situações práticas, sem artigos no texto apresentado ao candidato; fundamentação jurídica fica no mapa.
- Corrigidas as sobreposições e repetições: Q18 avalia a cedência de passagem dos velocípedes aos veículos a motor, com a excepção legal de saída de propriedade particular (art. 40.º, n.º 2); Q20 avalia a prioridade aos veículos sobre carris (art. 40.º, n.º 3); Q14 mantém a entrada na rotunda.
- Mapa de rastreabilidade actualizado para Q18 e Q20; preservadas as 12 associações de imagem e não alterados campos imagem. A integração de sinais continua adiada para o final da Fase 2.
- Auditor de estilo: 0 artigos, 0 «Segundo o Código», 6 respostas correctas como única alternativa mais longa (limite 6), 0 enunciados curtos; distribuição A=5/B=7/C=7/D=6.
- Evidência: GitHub Actions [Validar exames run 47096661380](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096661380) SUCCESS; auditoria transversal sem candidatos restantes entre os Exames 31–51.


### 2026-12-03 — Fase 2 / Etapa 2.5 — DADOS-085 — Auditoria transversal 31–51 — CONCLUÍDA

- A comparação semântica manual e as correcções eliminaram as sobreposições confirmadas nos exames novos; o Exame 33 reservado e os Exames 1–30 do APK não foram alterados.
- Foram revistas as questões E31Q16; E32Q5/Q7/Q15/Q17/Q22; E35Q5; E38Q16; E39Q18/Q20; E48Q2/Q9; E49Q14. E49Q2 foi mantida por avaliar uma competência diferente do limite legal de álcool.
- Mapas E31, E32, E35, E38, E39, E48 e E49 actualizados; imagens e sinais não foram integrados nem redistribuídos.
- CI [Validar exames run 47096661380](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47096661380) SUCCESS: zero candidatos lexicais restantes entre os Exames 31–51. Os 182 candidatos concentrados nos Exames 1–30 não são duplicações confirmadas e foram separados para classificação manual em DADOS-086.

## Registos adicionados após 2026-12-03

### 2026-12-03 — Fase 2 / Tarefa 2.1 — DADOS-069 — Exame 42 — CONCLUÍDA

- Reformuladas as 25 perguntas em situações práticas e reescritas as explicações sem artigos no texto apresentado ao candidato; fundamentação jurídica mantida no mapa.
- Corrigidos os enunciados e o mapa das Q1, Q12 e Q24; alternativas equilibradas, sem resposta correcta como única mais longa. Distribuição A=7/B=7/C=6/D=5.
- Commits de código/documentação: 90b89fe, 3b6f6f2, 9f2700e. Evidência: [CI Validar exames run 47098712926](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47098712926) SUCCESS.
- DADOS-069 removida de data/exames/PENDENTE.md e registada em HISTORICO.md.

### 2026-12-03 — Fase 2 / Tarefa 2.1 — DADOS-070 — Exame 43 — CONCLUÍDA

- Estado reconciliado com o código e o mapa existentes; as 25 perguntas/explicações já estavam reformuladas como situações práticas e sem referências a artigos no enunciado.
- Auditor de estilo no CI: 0 artigos, 0 enunciados «Segundo o Código», 0 respostas correctas como única mais longa e 0 enunciados curtos. Distribuição A=7/B=6/C=6/D=6.
- Evidência: [CI Validar exames run 47098853660](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47098853660) SUCCESS. DADOS-070 removida de data/exames/PENDENTE.md e registada em HISTORICO.md.

### 2026-12-03 — Fase 2 / Tarefa 2.1 — DADOS-074 — Exame 47 — CONCLUÍDA

- Reescritas as 25 explicações e contextualizados os enunciados; removidas referências automáticas a artigos e «Segundo o Código».
- Q25 clarificada para identificar A75 e A76; a explicação mantém a função do A75 como atrelado de balizamento para sinalização de posição, indicando mudança brusca de direcção, e do A76 como seta luminosa. Q14 contextualizada.
- Mapa actualizado quanto às imagens A64–A76 e às bases legais. Distribuição A=7/B=6/C=6/D=6; auditor de estilo sem artigos, sem «Segundo o Código» e sem respostas correctas como única mais longa.
- Commits principais: bf2f341, 38367df, 8551ea9, b3d9cf2, 71079b4, 081bb62, 31105a3. Evidência: [CI Validar exames run 47098853660](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47098853660) SUCCESS.
- DADOS-074 removida de data/exames/PENDENTE.md e registada em HISTORICO.md.

### 2026-12-03 — Reconciliação documental — Mapa de rastreabilidade do Exame 1 criado

- Criado docs/referencias-exames/exame1-mapeamento.md com as 25 perguntas, origem APK, chaves e imagens actuais; bases legais preenchidas para as questões verificadas.
- Q7 mantém correspondência exacta da marca de lomba por confirmar; 13 perguntas continuam sem imagem associada no código. Nenhuma imagem ou sinal foi alterado.
- Inventário actualizado para 51/51 mapas. Commits: 2e271d3, 2694749, 9d8c535. Evidência: [CI Validar exames run 47099273424](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47099273424) SUCCESS.


As próximas entradas devem ser acrescentadas no topo desta secção, com data, fase/etapa, ID da tarefa, sessão, commit e evidência de validação. Exemplo:

`### 2026-12-04 — Fase 1 / Etapa 1.1 — FE-001 — CONCLUÍDA`

- O que foi concluído:
- Evidência: commit, CI, Preview, teste ou confirmação do proprietário.
- Documentos/IDs actualizados:


## 2026-12-11 — DADOS-084 — Redistribuição global das 1.275 perguntas — CONCLUÍDA

- Implementação presente na `main`: `data/exames/distribuicao-global.js` é carregado por `index.html`; os 51 ficheiros originais mantêm-se como fontes canónicas.
- Testes automatizados `scripts/testar-distribuicao-global.js` ligados ao workflow `Validar exames`: 51 exames × 25 perguntas, 1.275 origens únicas, 25 perguntas por exame, quotas de imagens equilibradas, determinismo, objectos originais intactos e compatibilidade com tentativas antigas.
- CI de referência: run [47092488058](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/47092488058) SUCCESS.
- Confirmação do proprietário: a versão apresentada na plataforma mostra a ordem global embaralhada, como pretendido; a ordem das perguntas dentro dos exames também está embaralhada. A confirmação visual complementa os testes de integridade e origem única.
- O antigo apontamento de Preview/sem merge estava desactualizado: o script está efectivamente integrado e carregado na `main`. DADOS-084 retirada das pendências.


## Itens superados retirados das pendências — 2026-12-11

- **GER-025 — Login em Preview:** superada pela decisão de trabalhar exclusivamente na `main` e validar Google Login apenas no domínio de produção autorizado. Registo anterior preservado em `HISTORICO.md`; não reactivar Preview nem autorizar `vercel.app` amplo.
- **FE-005 — Publicação Netlify:** superada pela decisão de abandonar Netlify e usar Vercel. Registo anterior preservado em `HISTORICO.md`; não reactivar `netlify.toml` nem builds Netlify.


## 2026-12-11 — GER-041 — Validação e índice automático do acompanhamento — CONCLUÍDA

- Criado `scripts/validar-acompanhamento.js` com testes positivos/negativos: verifica os documentos centrais, IDs duplicados nas pendências, estados ausentes, tarefas CONCLUÍDAS/SUPERADAS ainda pendentes, referências do plano sem registo e cobertura das oito fases entre plano activo e histórico. Detecta também subtarefas concluídas deixadas no plano activo.
- Criado `scripts/gerar-indice-acompanhamento.js`; o workflow `.github/workflows/validar-acompanhamento.yml` executa em cada push à `main`, valida os documentos e gera/publica automaticamente `docs/ACOMPANHAMENTO/INDICE-TAREFAS.md` quando o índice muda.
- O índice foi efectivamente gerado e confirmado no commit automático `168b39c0d02b7db8c495f2339e8f6933727fdf20`; apresenta as oito fases, tarefas abertas, estado e origem. A atribuição de fase é conservadora para não inventar relações.
- Testes positivos/negativos e validação documental: GitHub Actions run [48729416388](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48729416388) SUCCESS.
- Salvaguarda: o sistema não fecha tarefas nem transfere reservas automaticamente; o índice reflecte as fontes oficiais e a validação bloqueia incoerências. A conclusão de uma tarefa continua a exigir evidência e actualização explícita dos documentos de origem.



## 2026-12-11 — Fase 2 / Tarefa 2.1 — DADOS-086 — Classificação manual de duplicações nos Exames 1–30 — CONCLUÍDA

- Reconciliação manual dos candidatos semânticos dos Exames 1–30: 28 grupos de duplicação confirmada e 34 distinções/falsos positivos classificados; decisões e evidências preservadas em `docs/referencias-exames/RELATORIO-DUPLICACOES.md`.
- Diferenciações dos seis grupos finais com enunciado, quatro alternativas, chave correcta e explicação pedagógica; mapas de rastreabilidade actualizados.
- Imagens originais dos seis itens finais restauradas: seis removidas temporariamente, seis repostas, zero remoções mantidas. Reutilização permitida entre exames diferentes, nunca repetida dentro do mesmo exame.
- CI: `Validar exames` run [48779967374](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779967374) SUCCESS; `Validar integração Firebase` run [48779967369](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779967369) SUCCESS; `Validar acompanhamento` run [48779976044](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779976044) SUCCESS; Pages build/deployment run [48779973486](https://github.com/albertodionisio/plataforma-exames-conducao/actions/runs/48779973486) SUCCESS.
- O par E17Q16/E25Q19 continua reservado à etapa final DADOS-079 de sinais/imagens, adiada por decisão do proprietário.
- DADOS-086 retirada de `data/exames/PENDENTE.md`; GER-042 (Tarefa 2.2) foi concluída em 12/12/2026 e está registada na entrada própria deste histórico.

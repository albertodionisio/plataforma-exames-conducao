# ESTRADA-JB — Inspeção visual individual das imagens do Quiz

Data da revisão: 2026-12-15  
Fonte: `original/extraido/quizz/imagens/` na branch `main`, associada aos registos de `original/extraido/quizz/quizz.json`.

## Âmbito

- Foram carregados e inspecionados individualmente os **416 ficheiros de imagem** presentes no diretório.
- O diretório contém 416 imagens; a pergunta 223 não tem ficheiro de imagem associado no JSON. Portanto, a inspeção cobre todas as imagens disponíveis, não uma imagem inexistente.
- A inspeção visual confirma o conteúdo gráfico aparente e a orientação dos símbolos. Não constitui, por si só, certificação legal ou aprovação oficial do INATRO.
- Os ficheiros originais e as respostas originais foram preservados. Nenhuma imagem ou pergunta foi substituída.

## Resultados visuais com divergência clara entre imagem e resposta marcada

| Pergunta | Ficheiro | O que a imagem mostra | Resposta atualmente marcada | Resultado visual |
|---|---|---|---|---|
| 52 | `curvaadireita.jpg` | Curva para a direita | Curva à esquerda | **Divergência clara**; alternativa visualmente correspondente é «Curva à direita» (opção 2). |
| 53 | `curvaaesquerda.jpg` | Curva para a esquerda | Curva à direita | **Divergência clara**; alternativa visualmente correspondente é «Curva à esquerda» (opção 2). |
| 86 | `baiadireccionalparaadireita.jpg` | Sequência de chevrons apontados para a direita | Baia direccional para a esquerda | **Divergência clara**; alternativa visualmente correspondente é «Baia direccional para a direita» (opção 4). |
| 87 | `baiadireccionalparaesquerda.jpg` | Sequência de chevrons apontados para a esquerda | Baia direccional para a direita | **Divergência clara**; alternativa visualmente correspondente é «Baia direccional para a esquerda» (opção 4). |

Estas quatro ocorrências são suficientemente claras para propor a correção da chave de resposta na cópia auditada. Não foram alteradas no JSON original.

## Outros pontos observados visualmente

| Pergunta | Ficheiro | Observação |
|---|---|---|
| 223 | Sem ficheiro | A imagem não existe no conjunto extraído; a pergunta não pode ser validada visualmente até recuperar a imagem original ou uma fonte equivalente. |
| 311 | `g39.jpg` | O sinal contém a palavra «LOGO» e um algarismo «8» na parte inferior; confirmar se são elementos da sinalização original ou marca/artefacto da imagem. |
| 342 | `g70.jpg` | O painel contém «LOGO» e números «1 2»; confirmar se são elementos deliberados do sinal ou artefactos/placeholder. |
| 343 | `g71.jpg` | O painel contém «LOGO» e números «1 2»; confirmar se são elementos deliberados do sinal ou artefactos/placeholder. |
| 367 | `h7.jpg` | A imagem é uma placa direcional com «LICHINGA / Metofo» e seta diagonal para a esquerda; a pergunta tem cinco alternativas e requer revisão da terminologia exata. |
| 417 | `h60.jpg` | A imagem mostra uma placa de orientação com múltiplas direções; a categoria está ausente no JSON. |

## Cruzamento de consistência dos casos estruturais

- Pergunta 57: três alternativas; duas alternativas repetem «Inversão de sentido de marcha à direita». A imagem mostra uma curva fechada para a direita. Falta uma alternativa distinta e plausível; não inventar sem a fonte integral.
- Perguntas 44 e 45: cada uma contém alternativa correta repetida. As imagens mostram entroncamentos agudos em orientações diferentes.
- Pergunta 314: o texto da resposta marcada («Área reservada para autocarros, para trens e mini-autocarros») não é literalmente igual a nenhuma alternativa, mas é semanticamente equivalente à opção 1 («Área reservada para autocarros, trens e mini-autocarros»). Classificar como inconsistência de redação/normalização, não como erro confirmado da chave.
- Pergunta 367: cinco alternativas; não há fundamento para remover uma sem identificar a origem original das opções.
- Pergunta 417: a imagem é visível e compatível com uma placa de indicação de várias direções; falta apenas a categoria no registo.

## Recomendação para a cópia auditada

1. Corrigir a chave proposta das perguntas 52, 53, 86 e 87, mantendo o JSON original intacto.
2. Recuperar a imagem da pergunta 223 antes de publicar a pergunta.
3. Corrigir duplicações e completar alternativas das perguntas 44, 45 e 57 com base na fonte original.
4. Rever os elementos «LOGO»/«8» e «LOGO»/«1 2» nas imagens das perguntas 311, 342 e 343.
5. Definir a categoria da pergunta 417 após confirmar a taxonomia do APK.
6. Rever editorialmente a pergunta 367 e as opções.
7. Submeter as interpretações legais duvidosas a instrutor/especialista em sinalização rodoviária.

## Inventário das 416 imagens inspecionadas

1. `animais.jpg`
2. `animaisselvagens.jpg`
3. `aproximacaodepassagemdenivel.jpg`
4. `avancardadireita.jpg`
5. `avancardaesquerda.jpg`
6. `avancardefrente.jpg`
7. `baiadireccionalparaadireita.jpg`
8. `baiadireccionalparabalizamentodepontodeconvergencia.jpg`
9. `baiadireccionalparabalizamentodepontodedivergencia.jpg`
10. `baiadireccionalparaesquerda.jpg`
11. `baiaindicadoradedireccaoadireita.jpg`
12. `baiaindicadoradedireccaoaesquerda.jpg`
13. `cancela.jpg`
14. `cancelamotorizadaadireita.jpg`
15. `cancelamotorizadaaesquerda.jpg`
16. `cancelamotorizadaaocentro.jpg`
17. `ciclistas.jpg`
18. `congestionamentodetrafego.jpg`
19. `criancas.jpg`
20. `cruzamento.jpg`
21. `cruzamentocomestradacomprioridade.jpg`
22. `cruzamentocomestradasemprioridade.jpg`
23. `cruzamentocomtransitonosdoissentidos.jpg`
24. `curvaacentuadaadireita.jpg`
25. `curvaacentuadaaesquerda.jpg`
26. `curvaadireita.jpg`
27. `curvaadireitaecontracurva.jpg`
28. `curvaaesquerda.jpg`
29. `curvaaesquerdaecontracurva.jpg`
30. `curvafechadaadireita.jpg`
31. `curvafechadaaesquerda.jpg`
32. `curvassucessivasprimeiraadireita.jpg`
33. `curvassucessivasprimeiroaesquerda.jpg`
34. `depressao.jpg`
35. `descidadeinclinacaoacentuada.jpg`
36. `entrocamentoagudodadireita.jpg`
37. `entrocamentoagudodaesquerda.jpg`
38. `entrocamentoagudoparaadireita.jpg`
39. `entrocamentoagudoparaaesquerda.jpg`
40. `entrocamentocomestradacomprioridadeemt.jpg`
41. `entrocamentoemformadeyoubifurcacao.jpg`
42. `entrocamentolateraladireita.jpg`
43. `entrocamentolateralaesquerda.jpg`
44. `entrocamentoobliquoadireita.jpg`
45. `entrocamentoobliquoaesquerda.jpg`
46. `entrocamentossucessivoscontrariosadireitaeaesquerda.jpg`
47. `entrocamentossucessivoscontrariosaesquerdaedireita.jpg`
48. `estacionamentocindicionado1.jpg`
49. `estacionamentocondicionado.jpg`
50. `estacionamentolimitado.jpg`
51. `estacionamentolimitadoo2.jpg`
52. `estacionamentoproibido.jpg`
53. `estacionamentoproibidoo.jpg`
54. `estradacomprioridade.jpg`
55. `f1.jpg`
56. `f10.jpg`
57. `f11.jpg`
58. `f12.jpg`
59. `f13.jpg`
60. `f14.jpg`
61. `f15.jpg`
62. `f16.jpg`
63. `f17.jpg`
64. `f18.jpg`
65. `f19.jpg`
66. `f2.jpg`
67. `f20.jpg`
68. `f21.jpg`
69. `f22.jpg`
70. `f23.jpg`
71. `f24.jpg`
72. `f25.jpg`
73. `f26.jpg`
74. `f27.jpg`
75. `f28.jpg`
76. `f29.jpg`
77. `f3.jpg`
78. `f30.jpg`
79. `f31.jpg`
80. `f32.jpg`
81. `f33.jpg`
82. `f34.jpg`
83. `f35.jpg`
84. `f36.jpg`
85. `f37.jpg`
86. `f38.jpg`
87. `f39.jpg`
88. `f4.jpg`
89. `f40.jpg`
90. `f41.jpg`
91. `f42.jpg`
92. `f43.jpg`
93. `f44.jpg`
94. `f45.jpg`
95. `f46.jpg`
96. `f47.jpg`
97. `f48.jpg`
98. `f49.jpg`
99. `f5.jpg`
100. `f50.jpg`
101. `f51.jpg`
102. `f52.jpg`
103. `f53.jpg`
104. `f54.jpg`
105. `f55.jpg`
106. `f6.jpg`
107. `f7.jpg`
108. `f8.jpg`
109. `f9.jpg`
110. `fimdaestradaalcatroada.jpg`
111. `fimdafilaadireita.jpg`
112. `fimdafilaaesquerda.jpg`
113. `fimdaproibicaodeexcederavelocidadede.jpg`
114. `fimdaproibicaodesinaissonoros.jpg`
115. `fimdaproibicaodeultrapassaraautomoveipessados.jpg`
116. `fimdaproibicaodeultrapassarparamotociclossimples.jpg`
117. `fimdeparagemeestacionamentoproibido.jpg`
118. `fimdeproibicaodeultrapassar.jpg`
119. `fimdeviaduplaadireita.jpg`
120. `fimdeviaduplaaesquerda.jpg`
121. `g1.jpg`
122. `g10.jpg`
123. `g11.jpg`
124. `g12.jpg`
125. `g13.jpg`
126. `g14.jpg`
127. `g15.jpg`
128. `g16.jpg`
129. `g17.jpg`
130. `g18.jpg`
131. `g19.jpg`
132. `g2.jpg`
133. `g20.jpg`
134. `g21.jpg`
135. `g22.jpg`
136. `g23.jpg`
137. `g24.jpg`
138. `g25.jpg`
139. `g26.jpg`
140. `g27.jpg`
141. `g28.jpg`
142. `g29.jpg`
143. `g3.jpg`
144. `g30.jpg`
145. `g31.jpg`
146. `g32.jpg`
147. `g33.jpg`
148. `g34.jpg`
149. `g35.jpg`
150. `g36.jpg`
151. `g37.jpg`
152. `g38.jpg`
153. `g39.jpg`
154. `g4.jpg`
155. `g40.jpg`
156. `g41.jpg`
157. `g42.jpg`
158. `g43.jpg`
159. `g44.jpg`
160. `g45.jpg`
161. `g46.jpg`
162. `g47.jpg`
163. `g48.jpg`
164. `g49.jpg`
165. `g5.jpg`
166. `g50.jpg`
167. `g51.jpg`
168. `g52.jpg`
169. `g53.jpg`
170. `g54.jpg`
171. `g55.jpg`
172. `g56.jpg`
173. `g57.jpg`
174. `g58.jpg`
175. `g59.jpg`
176. `g6.jpg`
177. `g60.jpg`
178. `g61.jpg`
179. `g62.jpg`
180. `g63.jpg`
181. `g64.jpg`
182. `g65.jpg`
183. `g66.jpg`
184. `g67.jpg`
185. `g68.jpg`
186. `g69.jpg`
187. `g7.jpg`
188. `g70.jpg`
189. `g71.jpg`
190. `g72.jpg`
191. `g73.jpg`
192. `g74.jpg`
193. `g75.jpg`
194. `g76.jpg`
195. `g77.jpg`
196. `g78.jpg`
197. `g79.jpg`
198. `g8.jpg`
199. `g80.jpg`
200. `g81.jpg`
201. `g82.jpg`
202. `g83.jpg`
203. `g84.jpg`
204. `g85.jpg`
205. `g86.jpg`
206. `g87.jpg`
207. `g88.jpg`
208. `g9.jpg`
209. `h1.jpg`
210. `h10.jpg`
211. `h11.jpg`
212. `h12.jpg`
213. `h13.jpg`
214. `h14.jpg`
215. `h15.jpg`
216. `h16.jpg`
217. `h17.jpg`
218. `h18.jpg`
219. `h19.jpg`
220. `h2.jpg`
221. `h20.jpg`
222. `h21.jpg`
223. `h22.jpg`
224. `h23.jpg`
225. `h24.jpg`
226. `h25.jpg`
227. `h26.jpg`
228. `h27.jpg`
229. `h28.jpg`
230. `h29.jpg`
231. `h3.jpg`
232. `h30.jpg`
233. `h31.jpg`
234. `h32.jpg`
235. `h33.jpg`
236. `h34.jpg`
237. `h35.jpg`
238. `h36.jpg`
239. `h37.jpg`
240. `h4.jpg`
241. `h41.jpg`
242. `h42.jpg`
243. `h43.jpg`
244. `h44.jpg`
245. `h45.jpg`
246. `h46.jpg`
247. `h47.jpg`
248. `h48.jpg`
249. `h49.jpg`
250. `h5.jpg`
251. `h50.jpg`
252. `h51.jpg`
253. `h52.jpg`
254. `h53.jpg`
255. `h54.jpg`
256. `h55.jpg`
257. `h56.jpg`
258. `h57.jpg`
259. `h58.jpg`
260. `h59.jpg`
261. `h6.jpg`
262. `h60.jpg`
263. `h7.jpg`
264. `h8.jpg`
265. `h9.jpg`
266. `iniciodaestradaalcatroada.jpg`
267. `iniciodeviaduplaadireita.jpg`
268. `iniciodeviaduplaaesquerda.jpg`
269. `interseccaocomsentidogiratorio.jpg`
270. `l1.jpg`
271. `l10.jpg`
272. `l11.jpg`
273. `l12.jpg`
274. `l13.jpg`
275. `l15.jpg`
276. `l16.jpg`
277. `l2.jpg`
278. `l3.jpg`
279. `l4.jpg`
280. `l5.jpg`
281. `l6.jpg`
282. `l7.jpg`
283. `l8.jpg`
284. `l9.jpg`
285. `localdepassagemdenivelsemguarda.jpg`
286. `localdepassagemdenivelsemguardacomduasoumaisvias.jpg`
287. `lomba.jpg`
288. `lombaoudepressao.jpg`
289. `m1.jpg`
290. `m10.jpg`
291. `m11.jpg`
292. `m12.jpg`
293. `m13.jpg`
294. `m2.jpg`
295. `m3.jpg`
296. `m4.jpg`
297. `m5.jpg`
298. `m6.jpg`
299. `m7.jpg`
300. `m8.jpg`
301. `m9.jpg`
302. `n1.jpg`
303. `n10.jpg`
304. `n11.jpg`
305. `n12.jpg`
306. `n13.jpg`
307. `n14.jpg`
308. `n15.jpg`
309. `n16.jpg`
310. `n17.jpg`
311. `n18.jpg`
312. `n19.jpg`
313. `n2.jpg`
314. `n20.jpg`
315. `n21.jpg`
316. `n22.jpg`
317. `n23.jpg`
318. `n24.jpg`
319. `n25.jpg`
320. `n26.jpg`
321. `n27.jpg`
322. `n28.jpg`
323. `n29.jpg`
324. `n3.jpg`
325. `n30.jpg`
326. `n31.jpg`
327. `n32.jpg`
328. `n33.jpg`
329. `n34.jpg`
330. `n4.jpg`
331. `n5.jpg`
332. `n6.jpg`
333. `n7.jpg`
334. `n8.jpg`
335. `n9.jpg`
336. `outrosperigos.jpg`
337. `paragemobrigatorianaalfandega.jpg`
338. `paragemobrigatorianocruzamentoouentrocamento.jpg`
339. `paragemproibida.jpg`
340. `paragenseestacionamentosproibidos.jpg`
341. `parartrafegoretaguarda.jpg`
342. `parartransitofrente.jpg`
343. `parartransitofrenteretaguarda.jpg`
344. `passagemdenivel.jpg`
345. `passagemdepeoes.jpg`
346. `passagemestreita.jpg`
347. `passagemestreitaadireita.jpg`
348. `passagemestreitaaesquerda.jpg`
349. `pavimentoescorregadio.jpg`
350. `pistadeaviacao.jpg`
351. `ponteestreita.jpg`
352. `pontemovel.jpg`
353. `portagem.jpg`
354. `postodecontrole.jpg`
355. `proibicaoavendedores.jpg`
356. `proibicaodeexcederavelocidadede.jpg`
357. `proibicaodeinversaodesentidodemarcha.jpg`
358. `proibicaodemudardedireccaoparaadireita.jpg`
359. `proibicaodemudardedireccaoparaaesquerda.jpg`
360. `proibicaodepedirboleia.jpg`
361. `proibicaodesinaissonoros.jpg`
362. `proibicaodeultrapassar.jpg`
363. `proibicaodeultrapassarautomoveispesados.jpg`
364. `proibicaodeultrapassarparamotociclossimples.jpg`
365. `proibicaodevoltaradireita.jpg`
366. `proibicaodevoltaraesquerda.jpg`
367. `projeccaodegravilha.jpg`
368. `quedadepedraaesquerda.jpg`
369. `quedadepedrasadireita.jpg`
370. `restricaodealtura.jpg`
371. `sentidoproibido.jpg`
372. `sinalizacaoluminosa.jpg`
373. `subidadeinclinacaoacentuada.jpg`
374. `transitonosdoissentidos.jpg`
375. `transitoproibido.jpg`
376. `transitoproibidoaautocarros.jpg`
377. `transitoproibidoaautocarrosdeexcursao.jpg`
378. `transitoproibidoaautocarrosmedios.jpg`
379. `transitoproibidoaautomoveisdemercadorias.jpg`
380. `transitoproibidoaautomoveisligeiros.jpg`
381. `transitoproibidoacarrodemao.jpg`
382. `transitoproibidoacavalosecavaleiros.jpg`
383. `transitoproibidoaminiautocarros.jpg`
384. `transitoproibidoamotociclossimples.jpg`
385. `transitoproibidoaoconjuntodeveiculosdemercadoriadepesosuperiora.jpg`
386. `transitoproibidoapeoes.jpg`
387. `transitoproibidoapeoesanimaiseveiculosnaoautomoveis.jpg`
388. `transitoproibidoataxis.jpg`
389. `transitoproibidoatodososveiculosautomoveis.jpg`
390. `transitoproibidoatractoresagricolas.jpg`
391. `transitoproibidoaveiculoscomreboque.jpg`
392. `transitoproibidoaveiculosdealturasuperiora.jpg`
393. `transitoproibidoaveiculosdecomprimentosuperiora.jpg`
394. `transitoproibidoaveiculosdeconstrucao.jpg`
395. `transitoproibidoaveiculosdedimensoesanormais.jpg`
396. `transitoproibidoaveiculosdedistribuicao.jpg`
397. `transitoproibidoaveiculosdelargurasuperiora.jpg`
398. `transitoproibidoaveiculosdemercadoriadepesosuperiora.jpg`
399. `transitoproibidoaveiculosdemercadoriaereboque.jpg`
400. `transitoproibidoaveiculosdepesoporeixomultiploa.jpg`
401. `transitoproibidoaveiculosdepesoporeixosuperira.jpg`
402. `transitoproibidoaveiculosdepesosuperiora.jpg`
403. `transitoproibidoaveiculosdetraccaoanimal.jpg`
404. `transitoproibidoaveiculosdetraccaomanual.jpg`
405. `transitoproibidoaveiculosnaoautorizados.jpg`
406. `transitoproibidoaveiculosquetransportamsubstanciasperigosas.jpg`
407. `transitoproibidoavelocipedes.jpg`
408. `transitoproibidoavelocipedesepeoes.jpg`
409. `transitoproibidosaveiculosautomoveisemotocicloscomcarro.jpg`
410. `tratoragricola.jpg`
411. `travessiadepeoes.jpg`
412. `tunel.jpg`
413. `umveiculodecadavez.jpg`
414. `veiculosdetraccaomanual.jpg`
415. `ventolateral.jpg`
416. `visibilidadereduzida.jpg`

## Estado

**Inspeção visual individual das 416 imagens disponíveis: concluída.**  
**Validação jurídica/pedagógica integral das 417 perguntas: ainda não concluída.**  
**Integridade:** nenhum ficheiro original foi modificado nesta inspeção.

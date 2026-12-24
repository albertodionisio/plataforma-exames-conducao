#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const api=require("../lib/adcash-reporting");
const now=Date.UTC(2026,11,24,12,0,0);
assert.deepEqual(api.validateReportParams({startDate:"2026-12-18",endDate:"2026-12-24",groupBy:"date,zone"},now).groupBy,["date","zone"]);
assert.throws(()=>api.validateReportParams({startDate:"2026-08-25",endDate:"2026-12-24"},now),/120 dias/);
assert.throws(()=>api.validateReportParams({startDate:"2026-12-25",endDate:"2026-12-24"},now),/posterior/);
assert.throws(()=>api.validateReportParams({startDate:"2026-12-18",endDate:"2026-12-24",groupBy:"date,zone,country"},now),/uma ou duas/);
const normalized=api.normalizeReport({
  data:{rows:[
    {date:"2026-12-23",zone:"12583186",earnings:"1.25",clicks:3,impressions:100},
    {date:"2026-12-24",zone:"12583230",earnings:"2.50",clicks:1}
  ]},
  meta:{currency:"EUR",timezone:"Europe/Paris",pagination:{limit:100,offset:0,total:2}}
});
assert.equal(normalized.totals.earnings,"3.75");
assert.equal(normalized.totals.clicks,4);
assert.equal(normalized.totals.impressions,100);
assert.equal(normalized.totals.unique_users,null);
assert.equal(normalized.coverage.impressions,1);
assert.equal(normalized.coverage.unique_users,0);
assert.equal(normalized.currency,"EUR");
assert.deepEqual(api.normalizeBalance({data:{balance:12.34,currency:"EUR"}}),{amount:"12.34",currency:"EUR"});
assert.equal(api.getSharedClient("shared-token"),api.getSharedClient("shared-token"),"cliente quente reutilizado");
assert.notEqual(api.getSharedClient("shared-token"),api.getSharedClient("rotated-token"),"rotação do segredo recria cliente");

function response(status,payload){return {ok:status>=200&&status<300,status,json:async()=>payload};}
(async function(){
  const calls=[];
  const client=api.createClient({apiToken:"private-test-token",now:()=>now,fetchImpl:async(url,options)=>{
    calls.push({url,options});
    if(url.endsWith("/auth/token"))return response(200,{data:{access_token:"short-lived-access",expires_in:900}});
    if(url.includes("/publishers/reports?"))return response(200,{
      data:{rows:[{date:"2026-12-24",zone:"12583186",earnings:"5.50",clicks:2}]},
      meta:{currency:"EUR",timezone:"Europe/Paris",pagination:{limit:100,offset:0,total:1}}
    });
    if(url.endsWith("/publishers/balance"))return response(200,{data:{balance:20.5,currency:"EUR"}});
    return response(404,{});
  }});
  const report=await client.getReport({startDate:"2026-12-18",endDate:"2026-12-24",groupBy:"date,zone",limit:100,offset:0});
  const balance=await client.getBalance();
  assert.equal(report.totals.earnings,"5.50");
  assert.equal(report.currency,"EUR");
  assert.deepEqual(balance,{amount:"20.5",currency:"EUR"});
  assert.equal(calls.filter(x=>x.url.endsWith("/auth/token")).length,1,"token reutilizado");
  const reportCall=calls.find(x=>x.url.includes("/publishers/reports?"));
  assert.equal(new URL(reportCall.url).searchParams.get("group_by"),"date,zone");
  assert.equal(new URL(reportCall.url).searchParams.get("limit"),"100");
  assert.equal(reportCall.options.headers.Authorization,"Bearer short-lived-access");

  const noToken=api.createClient({apiToken:"",now:()=>now,fetchImpl:async()=>response(500,{})});
  await assert.rejects(noToken.getBalance(),error=>error.status===503&&/ADCASH_REPORTING_API_TOKEN/.test(error.message));

  let reportAttempts=0;
  const retryClient=api.createClient({apiToken:"retry-token",now:()=>now,fetchImpl:async(url)=>{
    if(url.endsWith("/auth/token"))return response(200,{data:{access_token:"retry-access",expires_in:900}});
    reportAttempts+=1;
    if(reportAttempts===1)return response(429,{});
    return response(200,{data:{rows:[{earnings:"1.00"}]},meta:{currency:"EUR",pagination:{limit:100,offset:0,total:1}}});
  }});
  const retried=await retryClient.getReport({startDate:"2026-12-18",endDate:"2026-12-24"});
  assert.equal(reportAttempts,2,"HTTP 429 repete uma vez com backoff");
  assert.equal(retried.totals.earnings,"1.00");

  const limited=api.createClient({apiToken:"token",now:()=>now,fetchImpl:async(url)=>{
    if(url.endsWith("/auth/token"))return response(200,{data:{access_token:"access",expires_in:900}});
    return response(429,{});
  }});
  await assert.rejects(limited.getReport({startDate:"2026-12-18",endDate:"2026-12-24"}),error=>error.status===429&&/Limite/.test(error.message));
  console.log("testar-adcash-reporting: OK");
})().catch(error=>{console.error(error);process.exitCode=1;});

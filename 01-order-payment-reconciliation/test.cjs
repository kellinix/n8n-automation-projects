const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.join(__dirname,'codes',name),'utf8');
const run = (name, items) => new Function('$input',read(name))({all:()=>items});
const generate = () => run('01-generate-test-data.js', []);
function pipeline(raw) {
  const clean = run('02-validate-and-normalise.js',raw);
  const records = run('03-reconcile-orders-and-payments.js',clean);
  const summary = run('06-generate-reconciliation-summary.js',records)[0].json;
  const fulfilled = run('04-simulate-order-fulfilment.js',records.filter(r=>r.json.status==='READY'));
  const skipped = run('05-skip-previously-fulfilled-orders.js',records.filter(r=>r.json.status==='ALREADY_FULFILLED'));
  return {clean,records,summary,fulfilled,skipped};
}
function check(raw,counts, orderId, status) {
  const p = pipeline(raw);
  const {summary:s} = p;
  assert.deepEqual([raw.length,p.clean.length,p.records.length,s.readyForFulfilment,s.exceptions,s.alreadyFulfilled,s.reconciliationRate,s.readyOrderValueGBP],counts);
  assert.equal(p.fulfilled.length,s.readyForFulfilment);
  assert.equal(p.skipped.length,s.alreadyFulfilled);
  assert.equal(s.allRecordsAccountedFor,true);
  if(orderId) assert.equal(p.records.find(x=>x.json.orderId===orderId).json.status,status);
  return p;
}
const baseline = [21,19,9,2,6,1,'37.50%','37.00'];
const base = check(generate(),baseline);
assert.deepEqual(base.records.map(r=>[r.json.orderId,r.json.status]),[['ORD101','READY'],['ORD102','READY'],['ORD103','REVIEW'],['ORD104','REVIEW'],['ORD105','REVIEW'],['ORD106','REVIEW'],['ORD107','ALREADY_FULFILLED'],['ORD108','REVIEW'],['ORD109','REVIEW']]);
console.log('PASS: baseline');
let raw=generate(); raw.find(x=>x.json.eventId==='P004').json.amount=3000;
check(raw,[21,19,9,3,5,1,'50.00%','67.00'],'ORD104','READY'); console.log('PASS: underpayment corrected');
raw=generate(); raw.push(structuredClone(raw[0])); check(raw,[22,19,9,2,6,1,'37.50%','37.00']); console.log('PASS: duplicate event');
raw=generate().filter(x=>x.json.eventId!=='P003'); check(raw,[20,18,9,1,7,1,'25.00%','12.00'],'ORD102','REVIEW'); console.log('PASS: payment failure');
raw=generate(); raw.filter(x=>x.json.eventId==='E001').forEach(x=>x.json.fulfilled=true); check(raw,[21,19,9,1,6,2,'37.50%','25.00'],'ORD101','ALREADY_FULFILLED'); console.log('PASS: already fulfilled');
raw=generate(); raw.filter(x=>x.json.eventId==='P001').forEach(x=>x.json.currency='USD'); check(raw,[21,19,9,1,7,1,'25.00%','25.00'],'ORD101','REVIEW'); console.log('PASS: currency mismatch');
raw=generate(); raw.push(...raw.splice(raw.findIndex(x=>x.json.eventId==='P002'),1)); check(raw,baseline,'ORD102','READY'); console.log('PASS: out-of-order events');
raw=generate(); raw[0].json.amount=-100; assert.throws(()=>pipeline(raw),/Invalid event/); console.log('PASS: invalid amount rejected');
// Test the Code-node logic only; n8n routing and binary file creation require n8n.

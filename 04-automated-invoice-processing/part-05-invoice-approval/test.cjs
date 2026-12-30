const fs = require('fs'), assert = require('assert'), path = require('path');
const w = JSON.parse(fs.readFileSync(path.join(__dirname,'04-Completed-Reference.json')));
const node = name => w.nodes.find(x=>x.name===name);
function run(name,items,lookup){
 return new Function('$input','$',node(name).parameters.jsCode)({all:()=>items,first:()=>items[0]},lookup);
}
const validate=total=>run('Check invoices',run('Four practice invoices',[{json:{'Second invoice total':total}}]));
const makeRows=total=>run('Prepare spreadsheet row',validate(total).filter(x=>x.json.decision==='READY TO RECORD'));
const approvedInput=run('One invoice for approval',makeRows(280));
assert.equal(approvedInput.length,1);
assert.equal(approvedInput[0].json.invoice_number,'INV-1001');
assert.equal(approvedInput[0].json.total,264);
assert.equal(validate(280).filter(r=>r.json.decision!=='READY TO RECORD').length,3);
assert.throws(()=>run('One invoice for approval',makeRows(264)));
const rule=node('Approved?').parameters.conditions.conditions[0].leftValue;
const expr=rule.slice(3,-2).trim();
const filter=new Function('$json','return ('+expr+')');
const register=new Map();
for(const state of [{data:{approved:false}},{},{data:{approved:'true'}},{data:{approved:true}},{data:{approved:true}}]){
 const approved=filter(state);
 if(approved){
  let result=run('Prepare approved row',[{json:state}],name=>{assert.equal(name,'One invoice for approval');return {first:()=>approvedInput[0]}});
  assert.deepEqual(Object.keys(result[0].json),fs.readFileSync(path.join(__dirname,'02-Approved-Sheet-Headers.txt'),'utf8').trim().split('\t'));
  assert.equal(result[0].json.approval_status,'APPROVED');
  assert.equal(result[0].json.invoice_number,'INV-1001');
  register.set(result[0].json.invoice_key,result[0].json);
 }else{
  assert.throws(()=>run('Prepare approved row',[{json:state}]));
 }
 console.log({state,approved,simulatedRows:register.size});
}
assert.equal(register.size,1);

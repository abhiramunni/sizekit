const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/sizekit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent.trim();
function setVal(el,v){el.value=v;el.dispatchEvent(new w.Event('input',{bubbles:true}))}
setTimeout(()=>{click($('#intro'));},80);
setTimeout(()=>{
 try{
  const SK=w.SizeKit;
  ok(!!SK,'API exposed');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip hides');
  ok(txt('#introTitle')==='SizeKit','intro title');
  ok($('.heroImg').getAttribute('src')==='sizekit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='sizekit-flatlay.webp','flatlay image');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(d.body.textContent),'no emoji/dingbats');
  ok(SK.SHOES.men.length===8&&SK.SHOES.women.length===7&&SK.SHOES.kids.length===8,'shoe tables sizes');
  ok(SK.GUIDES.length===6&&$$('#guideGrid .guide').length===6,'6 guides rendered');
  ok(SK.CHECKS.length===5&&$$('#checkList .check').length===5,'5 checks rendered');
  // hand-checked conversions
  ok(JSON.stringify(SK.shoeRow('men',3))===JSON.stringify([8,9,42,26.2]),'men UK8 = US9 EU42 26.2');
  ok(SK.shoeRow('women',3)[0]===6&&SK.shoeRow('women',3)[1]===8,'women UK6 = US8');
  ok(SK.shoeRow('kids',0)[2]===26,'kids UK8 = EU26');
  ok(SK.nearestRow('men',2,43)===4,'EU43 nearest men row 4 (UK9)');
  ok(SK.shirtFor(36)==='XS'&&SK.shirtFor(38)==='S'&&SK.shirtFor(40)==='M'&&SK.shirtFor(42)==='L'&&SK.shirtFor(44)==='XL'&&SK.shirtFor(46)==='XXL'&&SK.shirtFor(50)==='3XL','shirt bands');
  ok(SK.topFor(32)==='XS'&&SK.topFor(36)==='M'&&SK.topFor(40)==='XL','top bands');
  ok(SK.kidFor(116)[0]==='6Y'&&SK.kidFor(116)[1]==='7Y','116cm = 6Y');
  ok(SK.kidFor(86)[0]==='1-2Y'&&SK.kidFor(152)[0]==='12Y'&&SK.kidFor(160)[0]==='13Y+','kid edges');
  ok(SK.ringIN(16.5)===12,'16.5mm = IN12');
  ok(SK.ringUS(16.5)===6,'16.5mm = US6');
  ok(SK.ringIN(14.8)===8,'14.8mm = IN8');
  // default render
  ok(txt('#statShoe')==='UK 8','stat shoe UK8');
  ok(txt('#statShirt')==='M','stat shirt M');
  ok(txt('#statPeople')==='3','stat people 3');
  ok($$('#shoeTable tr').length===8,'men table 8 rows');
  ok($('#shoeTable tr.hl td').textContent==='8','highlight UK8 row');
  ok(txt('#shirtSize')==='M'&&txt('#topSize')==='M','default M/M');
  ok(txt('#jeansSize')==='32'&&txt('#beltSize')==='34','jeans 32 belt 34');
  ok(txt('#kidSize')==='6Y','default kid 6Y');
  ok(txt('#ringIN')==='12'&&txt('#ringUS')==='6','default ring 12/6');
  ok(Math.abs(parseFloat(txt('#ringCirc'))-51.8)<0.15,'circumference ~51.8');
  // interactions
  click($$('#shoeWho .chip')[1]);
  ok($$('#shoeTable tr').length===7,'women table 7 rows');
  click($$('#shoeWho .chip')[2]);
  ok($$('#shoeTable tr').length===8,'kids table 8 rows');
  click($$('#shoeWho .chip')[0]);
  setVal($('#shoeRange'),'4');
  ok(txt('#statShoe')==='UK 9','slider to UK9');
  click($$('#shoeTable tr')[0]);
  ok(txt('#statShoe')==='UK 5','row tap UK5');
  setVal($('#chestRange'),'44');ok(txt('#shirtSize')==='XL','chest44 XL');
  setVal($('#bustRange'),'34');ok(txt('#topSize')==='S'&&txt('#topNum')==='34','bust34 S/34');
  setVal($('#waistRange'),'36');ok(txt('#jeansSize')==='36'&&txt('#beltSize')==='38','waist36 jeans36 belt38');
  setVal($('#kidRange'),'104');ok(txt('#kidSize')==='4Y','104cm 4Y');
  setVal($('#ringRange'),'18.1');ok(txt('#ringIN')==='16','18.1mm IN16');
  setVal($('#circInput'),'51.8');ok(txt('#ringIN')==='12','circ 51.8 back to IN12');
  // people
  ok($$('#peopleGrid .person').length===3,'3 sample people');
  $('#pName').value='Test Person';$('#pShoe').value='7';$('#pShirt').value='L';$('#pWaist').value='34';$('#pNote').value='wide feet';
  click($('#addPerson'));
  ok($$('#peopleGrid .person').length===4,'add person -> 4');
  ok(txt('#statPeople')==='4','stat people 4');
  ok(d.body.textContent.includes('Test Person'),'new person visible');
  click($('#removeSamples'));
  ok($$('#peopleGrid .person').length===1,'remove samples keeps user person');
  ok(d.body.textContent.includes('Test Person'),'user person survived');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('sizekit_v1'));
  ok(saved.people.length===1&&saved.people[0].name==='Test Person','persisted to localStorage');
  // checklist
  const cb=$$('[data-check]')[0];cb.checked=true;cb.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(txt('#checkPlain').includes('1 of 5'),'checklist counts 1 of 5');
  // XSS guard
  $('#pName').value='<script>alert(1)</'+'script>';click($('#addPerson'));
  ok(!d.body.innerHTML.includes('<script>alert'),'name escaped');
  // erase two-tap
  click($('#eraseAll'));ok($$('#peopleGrid .person').length===2,'first erase tap only arms');
  click($('#eraseAll'));ok($$('#peopleGrid .person').length===0,'second erase tap clears');
  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.stack)}
 console.log('PASS '+pass+' FAIL '+fail);
 if(fails.length)console.log(fails.map(f=>' - '+f).join('\n'));
 process.exit(fail?1:0);
},400);

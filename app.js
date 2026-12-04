const $=id=>document.getElementById(id);let lastQuote=null;
function showError(el,msg){$(el).textContent=msg;}
async function loadQuote(){
 $('livePrice').textContent='កំពុងទាញតម្លៃ...';
 try{const r=await fetch('/api/market');const d=await r.json();if(!r.ok)throw new Error(d.error||'មិនអាចទាញតម្លៃបាន');lastQuote=d;
 $('livePrice').textContent='$'+Number(d.price).toFixed(2);$('liveMeta').textContent=`${d.symbol||'XAU/USD'} · ${d.timestamp||'Live quote'} · ${d.source||'Twelve Data'}`;
 $('price').value=Number(d.price).toFixed(2);if(d.previous_close)$('previous').value=Number(d.previous_close).toFixed(2);
 }catch(e){$('livePrice').textContent='មិនទាន់មាន Live Price';$('liveMeta').textContent=e.message+' · ពិនិត្យ TWELVE_DATA_API_KEY ក្នុង Vercel';}
}
$('refresh').addEventListener('click',loadQuote);
$('analyze').addEventListener('click',async()=>{
 const price=Number($('price').value),previous=Number($('previous').value),tf=$('tf').value;
 if(!(price>0)){alert('សូមទាញ Live Price ឬបញ្ចូលតម្លៃ XAUUSD។');return;}
 $('analyze').disabled=true;$('analyze').textContent='AI កំពុងវិភាគ...';$('analysis').textContent='កំពុងផ្ញើទិន្នន័យទៅ AI...';
 try{const r=await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({price,previous_close:previous||null,timeframe:tf,support:Number($('support').value)||null,resistance:Number($('resistance').value)||null,source:lastQuote?'Twelve Data live quote':'manual input'})});const d=await r.json();if(!r.ok)throw new Error(d.error||'AI request failed');$('signal').textContent=d.bias||'មិនកំណត់';$('signal').className='signal '+(d.bias==='Bullish'?'positive':d.bias==='Bearish'?'negative':'neutral');$('analysis').textContent=d.analysis||'គ្មានលទ្ធផល';$('outPrice').textContent='$'+price.toFixed(2);$('outTf').textContent=tf;$('updated').textContent='វិភាគនៅ៖ '+new Date().toLocaleString();}
 catch(e){$('analysis').textContent=e.message+' · ពិនិត្យ OPENAI_API_KEY និង Vercel Function Logs។';}
 finally{$('analyze').disabled=false;$('analyze').textContent='វិភាគដោយ AI';}
});
$('paper').addEventListener('click',()=>{const c=Number($('capital').value),risk=Number($('risk').value);if(c<=0||risk<.1||risk>2){alert('សូមបញ្ចូលទុនវិជ្ជមាន និងហានិភ័យ 0.1%–2%。');return;}const max=c*risk/100;$('paperout').innerHTML=`ទុនសាកល្បង: <b>$${c.toFixed(2)}</b><br>ហានិភ័យសាកល្បង: <b>${risk}%</b><br>ចំនួនខាតដែលបានកំណត់ក្នុងគំរូ: <b>$${max.toFixed(2)}</b>`;});
loadQuote();

// Manual Exness MT5 read-only snapshot; no broker connection or credentials.
$('saveExness').addEventListener('click',()=>{
 const b=Number($('exBalance').value),e=Number($('exEquity').value),m=Number($('exMargin').value),n=Number($('exPositions').value);
 if($('exBalance').value===''||$('exEquity').value===''||$('exMargin').value===''||$('exPositions').value===''||![b,e,m,n].every(Number.isFinite)||b<0||e<0||m<0||n<0||!Number.isInteger(n)){alert('សូមបញ្ចូល Balance, Equity, Free Margin និងចំនួន Positions ឱ្យបានត្រឹមត្រូវ។');return;}
 const pl=e-b; $('showBalance').textContent='$'+b.toFixed(2);$('showEquity').textContent='$'+e.toFixed(2);$('showMargin').textContent='$'+m.toFixed(2);$('showPL').textContent=(pl>=0?'+':'−')+'$'+Math.abs(pl).toFixed(2);$('showPL').style.color=pl>=0?'#39c98a':'#ff7272';$('exStatus').textContent='បានបង្ហាញទិន្នន័យដែលអ្នកបញ្ចូលដោយដៃ · Positions: '+n+($('exNotes').value?' · '+$('exNotes').value:'')+' · មិនមែន Live Sync។';
});

export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const key=process.env.OPENAI_API_KEY;if(!key)return res.status(503).json({error:'មិនទាន់ដាក់ OPENAI_API_KEY ក្នុង Vercel Environment Variables'});
 try{const {price,previous_close,timeframe,support,resistance,source}=req.body||{};
 if(!(Number(price)>0))return res.status(400).json({error:'តម្លៃ XAUUSD មិនត្រឹមត្រូវ'});
 const input={price:Number(price),previous_close:previous_close?Number(previous_close):null,timeframe:String(timeframe||'unknown'),support:support?Number(support):null,resistance:resistance?Number(resistance):null,source:String(source||'unknown')};
 const prompt=`អ្នកជាជំនួយការអប់រំវិភាគ XAUUSD។ វិភាគតែទិន្នន័យដែលបានផ្ដល់ កុំបង្កើត RSI/MACD/EMA ឬ candle data ដែលមិនមាន។ ឆ្លើយជាភាសាខ្មែរ ខ្លី ច្បាស់ និងប្រុងប្រយ័ត្ន។ បញ្ជាក់ថាទិន្នន័យមិនគ្រប់គ្រាន់ ប្រសិនបើមានតែ quote មួយ។ មិនផ្ដល់ការបញ្ជាទិញ ឬការធានាចំណេញ។ ត្រឡប់ JSON ត្រឹមត្រូវតាម schema: {"bias":"Bullish|Bearish|Neutral","analysis":"..."}. ទិន្នន័យ៖ ${JSON.stringify(input)}`;
 const upstream=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Authorization':`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-4.1-mini',temperature:0.2,response_format:{type:'json_object'},messages:[{role:'system',content:'You are a careful educational market-analysis assistant. Never fabricate market indicators.'},{role:'user',content:prompt}]})});
 const data=await upstream.json();if(!upstream.ok)throw new Error(data.error?.message||'OpenAI API request failed');
 const content=data.choices?.[0]?.message?.content;if(!content)throw new Error('AI មិនបានត្រឡប់លទ្ធផល');const parsed=JSON.parse(content);
 return res.status(200).json({bias:['Bullish','Bearish','Neutral'].includes(parsed.bias)?parsed.bias:'Neutral',analysis:String(parsed.analysis||'មិនមានការពន្យល់')});
 }catch(e){return res.status(502).json({error:e.message||'AI analysis error'});}
}

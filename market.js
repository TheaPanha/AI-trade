export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 const key=process.env.TWELVE_DATA_API_KEY;if(!key)return res.status(503).json({error:'មិនទាន់ដាក់ TWELVE_DATA_API_KEY ក្នុង Vercel Environment Variables'});
 try{const url=new URL('https://api.twelvedata.com/quote');url.searchParams.set('symbol','XAU/USD');url.searchParams.set('apikey',key);
 const upstream=await fetch(url);const data=await upstream.json();if(!upstream.ok||data.status==='error'||!data.close)throw new Error(data.message||'Twelve Data មិនបានផ្ដល់ quote');
 return res.status(200).json({symbol:data.symbol||'XAU/USD',price:Number(data.close),previous_close:data.previous_close?Number(data.previous_close):null,timestamp:data.datetime||data.timestamp||new Date().toISOString(),source:'Twelve Data'});
 }catch(e){return res.status(502).json({error:e.message||'Live price provider error'});}
}

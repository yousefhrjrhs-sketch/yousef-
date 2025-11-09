import {useState} from 'react'
export default function Home({ initial }) {
  const [lang, setLang] = useState('ar')
  const labels = {
    ar: { title: 'GOOO — موقع الفانتازي', weekPlan: 'أفضل خطة للأسبوع', injuries: 'أخبار الإصابات', tips: 'نصائح اللاعبين المتوقع تألقهم', refresh: 'تحديث البيانات', switch: 'English' },
    en: { title: 'GOOO — Fantasy Site', weekPlan: 'Best lineup this week', injuries: 'Injury news', tips: 'Players to watch', refresh: 'Refresh data', switch: 'العربية' }
  }
  const t = labels[lang]
  const [data, setData] = useState(initial || {plan:'Sample plan: Captain A',injuries:['No news'],tips:['Pick player X']})
  async function refresh(){ const res = await fetch('/api/recommend'); const j = await res.json(); setData(j) }
  return (
    <div style={{padding:20,direction: lang==='ar' ? 'rtl' : 'ltr', background:'#0f1115', color:'#e6eef8', minHeight:'100vh', fontFamily:'Arial, sans-serif'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1 style={{margin:0}}>{t.title}</h1>
        <button onClick={()=>setLang(lang==='ar'?'en':'ar')} style={{background:'#222',color:'#e6eef8',padding:8,borderRadius:6}}>{t.switch}</button>
      </header>

      <main style={{marginTop:16}}>
        <section style={{marginBottom:14}}>
          <h2>{t.weekPlan}</h2>
          <pre style={{background:'#0b0c0f',padding:12,borderRadius:6,border:'1px solid #222',color:'#cfe7ff'}}>{data.plan}</pre>
        </section>

        <section style={{marginBottom:14}}>
          <h2>{t.injuries}</h2>
          <ul>{data.injuries.map((x,i)=>(<li key={i}>{x}</li>))}</ul>
        </section>

        <section style={{marginBottom:14}}>
          <h2>{t.tips}</h2>
          <ol>{data.tips.map((x,i)=>(<li key={i}>{x}</li>))}</ol>
        </section>

        <button onClick={refresh} style={{background:'#222',color:'#e6eef8',padding:8,borderRadius:6}}>{t.refresh}</button>
      </main>
    </div>
  )
}

import {ArrowUpRight,CalendarDays,Download,FileText,Globe,GraduationCap,Info} from "lucide-react";

const astu="https://astu.ac.in/";
const noticePage="https://astu.ac.in/?page_id=41890";
const noticePdf="https://astu.ac.in/wp-content/uploads/CEE-2027-PUBLIC-NOTICE.pdf";
const dte="https://dte.assam.gov.in/";
const asseb="https://asseb.in/";

const links=[
 {title:"ASTU official website",detail:"University homepage and the official route to the CEE application portal.",href:astu},
 {title:"ASTU CEE-2027 notifications",detail:"Official CEE-2027 notices and updates published by ASTU.",href:noticePage},
 {title:"Download official public notice (PDF)",detail:"Two-page notification issued on 14 December 2026.",href:noticePdf},
 {title:"Directorate of Technical Education, Assam",detail:"Official state authority for B.Tech admission and counselling updates.",href:dte},
 {title:"Assam State School Education Board",detail:"Official board website; the notice says CEE-2027 follows the ASSEB Division-II (Higher Secondary) syllabus.",href:asseb}
];

function ExternalLink({href,children}:{href:string;children:React.ReactNode}) {
 return <a href={href} target="_blank" rel="noopener noreferrer" style={{color:"#155eef",fontWeight:700,textDecoration:"none",display:"inline-flex",alignItems:"center",gap:6}}>{children}<ArrowUpRight size={15}/></a>;
}

export default function CEE2027Notice(){
 return <main className="container page" style={{maxWidth:1000,paddingTop:36,paddingBottom:64}}>
  <div style={{display:"flex",gap:10,alignItems:"center",color:"#155eef",fontWeight:800,fontSize:13,letterSpacing:".06em",textTransform:"uppercase"}}><GraduationCap size={18}/> Official examination update</div>
  <h1 style={{fontSize:"clamp(2rem,5vw,3.25rem)",lineHeight:1.08,margin:"14px 0 12px"}}>Assam CEE 2027: Official ASTU Notification</h1>
  <p style={{fontSize:17,lineHeight:1.7,maxWidth:760,color:"var(--muted,#64748b)"}}>Important dates, examination pattern, application fee and official links for admission to the first semester of B.Tech programmes in Assam for the 2027–28 academic session.</p>
  <div style={{display:"flex",flexWrap:"wrap",gap:10,margin:"22px 0 30px"}}>
   <a href={noticePdf} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:9,padding:"12px 17px",borderRadius:10,background:"#155eef",color:"#fff",fontWeight:800,textDecoration:"none"}}><Download size={18}/> Download ASTU notice PDF</a>
   <a href={noticePage} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:9,padding:"12px 17px",borderRadius:10,border:"1px solid var(--border,#cbd5e1)",color:"inherit",fontWeight:700,textDecoration:"none"}}><Globe size={18}/> View on ASTU website</a>
  </div>
  <section style={{border:"1px solid var(--border,#dbe2ea)",borderRadius:16,padding:20,marginBottom:22}}>
   <div style={{display:"flex",gap:9,alignItems:"center",fontWeight:800,fontSize:18,marginBottom:14}}><CalendarDays size={20}/> Important dates</div>
   <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:520}}>
    <thead><tr style={{textAlign:"left",background:"var(--surface,#f8fafc)"}}><th style={{padding:12}}>Schedule</th><th style={{padding:12}}>Date / time</th></tr></thead>
    <tbody>
     {[
      ["Online application opens","22 January 2027"],
      ["Last date to submit application","12 February 2027"],
      ["Admit card availability","9–21 April 2027"],
      ["CEE-2027 examination","25 April 2027 (Sunday)"],
      ["Examination timing","11:00 a.m. – 2:00 p.m."]
     ].map(([a,b])=><tr key={a} style={{borderTop:"1px solid var(--border,#e2e8f0)"}}><td style={{padding:12,fontWeight:650}}>{a}</td><td style={{padding:12}}>{b}</td></tr>)}
    </tbody>
   </table></div>
   <p style={{fontSize:13,lineHeight:1.6,color:"var(--muted,#64748b)",margin:"12px 0 0"}}>The ASTU notification states that the schedule is subject to change in accordance with Government of Assam and AICTE directives.</p>
  </section>
  <section style={{border:"1px solid var(--border,#dbe2ea)",borderRadius:16,padding:20,marginBottom:22}}>
   <h2 style={{fontSize:21,margin:"0 0 14px"}}>Examination pattern</h2>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:12}}>
    {[["Total questions","120 MCQs"],["Duration","3 hours"],["Maximum marks","480"],["Correct answer","+4 marks"],["Wrong answer","−1 mark"]].map(([a,b])=><div key={a} style={{background:"var(--surface,#f8fafc)",borderRadius:12,padding:14}}><div style={{fontSize:12,color:"var(--muted,#64748b)",fontWeight:700}}>{a}</div><div style={{fontSize:20,fontWeight:850,marginTop:5}}>{b}</div></div>)}
   </div>
   <ul style={{lineHeight:1.8,paddingLeft:22,marginBottom:0}}>
    <li>Mathematics: 40 questions.</li><li>Physics: 40 questions.</li><li>Chemistry: 40 questions.</li>
    <li>Selecting more than one answer is treated as a wrong answer.</li>
    <li>The examination is based on the ASSEB, Division-II (Higher Secondary) syllabus.</li>
   </ul>
  </section>
  <section style={{border:"1px solid var(--border,#dbe2ea)",borderRadius:16,padding:20,marginBottom:22}}>
   <h2 style={{fontSize:21,margin:"0 0 10px"}}>Application fee and form-filling steps</h2>
   <p style={{fontSize:17,margin:"0 0 14px"}}><strong>Application fee: ₹1,500</strong> (as stated in the ASTU public notice).</p>
   <ol style={{lineHeight:1.85,paddingLeft:22}}>
    <li>Visit the ASTU website and open the CEE-2027 online form-fill-up link.</li>
    <li>Open the Application Form tab and read the instructions carefully.</li>
    <li>Complete and submit the online application form.</li>
    <li>Pay the ₹1,500 fee through the payment facility inside the official CEE-2027 login portal.</li>
    <li>Print and keep the submitted application form for counselling.</li>
   </ol>
   <div style={{display:"flex",gap:10,alignItems:"flex-start",padding:13,borderRadius:10,background:"var(--surface,#f8fafc)",lineHeight:1.65}}><Info size={19} style={{flexShrink:0,marginTop:2}}/><span>As checked on 15 December 2026, ASTU's CEE-2027 notices page lists the public notice; a separate CEE-2027 application portal link is not yet displayed there. Open ASTU's official website for the live link when it is published. Do not use an old CEE-2026 portal or pay through third-party links.</span></div>
  </section>
  <section style={{border:"1px solid var(--border,#dbe2ea)",borderRadius:16,padding:20,marginBottom:22}}>
   <h2 style={{fontSize:21,margin:"0 0 14px"}}>Important instructions</h2>
   <ul style={{lineHeight:1.85,paddingLeft:22,margin:0}}>
    <li>Payment status may take up to 48 hours to update. If it remains pending after 48 hours, contact the helpline or email published on the ASTU website.</li>
    <li>Applications will not be accepted after 12 February 2027.</li>
    <li>Download the admit card from the CEE-2027 portal using the application number and password.</li>
    <li>Keep a printed copy of the application form for counselling.</li>
    <li>ASTU says it is not responsible for information about CEE-2027 shared on other websites or social-media platforms.</li>
   </ul>
  </section>
  <section style={{border:"1px solid var(--border,#dbe2ea)",borderRadius:16,padding:20}}>
   <h2 style={{fontSize:21,margin:"0 0 14px"}}>Official CEE and admission links</h2>
   <div style={{display:"grid",gap:15}}>
    {links.map(link=><div key={link.href} style={{display:"grid",gap:4,paddingBottom:13,borderBottom:"1px solid var(--border,#e2e8f0)"}}><ExternalLink href={link.href}>{link.title}</ExternalLink><span style={{fontSize:14,lineHeight:1.6,color:"var(--muted,#64748b)"}}>{link.detail}</span></div>)}
   </div>
   <p style={{fontSize:12,lineHeight:1.6,color:"var(--muted,#64748b)",margin:"14px 0 0"}}>Notice issued by Assam Science and Technology University, dated 14 December 2026. SmartPrep Axom is an independent preparation platform and is not affiliated with ASTU or the Government of Assam. Always follow the latest official ASTU notification if any correction or revised schedule is published.</p>
  </section>
 </main>;
}

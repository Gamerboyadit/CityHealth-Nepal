(() => {
 const cfg=window.CITYHEALTH_CONFIG||{};
 const configured=cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_URL.includes("YOUR_") && !cfg.SUPABASE_ANON_KEY.includes("YOUR_");
 const client=(configured&&window.supabase)?window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null;
 const $=s=>document.querySelector(s);
 const setStatus=(el,msg,bad=false)=>{if(el){el.textContent=msg;el.className="form-status "+(bad?"error":"success");}};
 const configMessage="Backend setup required: add your Supabase project URL and anon key in config.js. Authentication and data submission are disabled until configured.";
 async function requireUser(){
   if(!client){location.replace("index.html?setup=required");return null;}
   const {data:{session}}=await client.auth.getSession();
   if(!session){location.replace("index.html");return null;}
   const {data:user}=await client.auth.getUser();
   const name=user?.user_metadata?.full_name||user?.email||"Patient";
   if($("#userName"))$("#userName").textContent=name.split(" ")[0];
   if($("#userInitials"))$("#userInitials").textContent=name.trim().split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase();
   if($("#welcomeTitle"))$("#welcomeTitle").textContent=`Welcome, ${name.split(" ")[0]}`;
   return user;
 }
 async function login(){
  const f=$("#loginForm");if(!f)return;
  f.addEventListener("submit",async e=>{e.preventDefault();if(!client){setStatus($("#loginStatus"),configMessage,true);return;}
   const d=Object.fromEntries(new FormData(f));const {error}=await client.auth.signInWithPassword({email:d.email,password:d.password});
   if(error)setStatus($("#loginStatus"),error.message,true);else location.href="dashboard.html";
  });
 }
 async function register(){
  const f=$("#registerForm");if(!f)return;
  f.addEventListener("submit",async e=>{e.preventDefault();if(!client){setStatus($("#registerStatus"),configMessage,true);return;}
   const d=Object.fromEntries(new FormData(f));const {data,error}=await client.auth.signUp({email:d.email,password:d.password,options:{data:{full_name:d.full_name,phone:d.phone||""},emailRedirectTo:location.origin+location.pathname.replace("register.html","index.html")}});
   if(error)setStatus($("#registerStatus"),error.message,true);else setStatus($("#registerStatus"),"Account created. Check your email for a verification link before signing in.");
  });
 }
 async function bindLogout(){const b=$("#logoutBtn");if(b)b.addEventListener("click",async()=>{if(client)await client.auth.signOut();location.href="index.html";});}
 async function submitTable(formId,statusId,table,mapper){
  const f=$(formId);if(!f)return;
  f.addEventListener("submit",async e=>{e.preventDefault();if(!client){setStatus($(statusId),configMessage,true);return;}
   const user=await requireUser();if(!user)return;
   const row=mapper(Object.fromEntries(new FormData(f)),user);
   const {data,error}=await client.from(table).insert(row).select("id").single();
   if(error)setStatus($(statusId),error.message,true);else{setStatus($(statusId),`Submitted successfully. Reference: ${data.id}. Keep this reference for follow-up.`);f.reset();}
  });
 }
 async function profile(){
  const f=$("#profileForm");if(!f)return;const user=await requireUser();if(!user)return;
  const {data}=await client.from("profiles").select("full_name,phone").eq("id",user.id).maybeSingle();
  f.elements.full_name.value=data?.full_name||user.user_metadata?.full_name||"";
  f.elements.email.value=user.email||"";f.elements.phone.value=data?.phone||user.user_metadata?.phone||"";
  f.addEventListener("submit",async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const {error}=await client.from("profiles").upsert({id:user.id,full_name:d.full_name,phone:d.phone},{onConflict:"id"});setStatus($("#profileStatus"),error?error.message:"Profile updated.",!!error);});
 }
 async function loadComplaints(){
  const el=$("#complaintsList");if(!el)return;if(!client){el.textContent=configMessage;return;}
  const user=await requireUser();if(!user)return;
  const {data,error}=await client.from("complaints").select("id,category,description,status,created_at").order("created_at",{ascending:false});
  if(error){el.textContent=error.message;return;}if(!data?.length){el.textContent="You have not submitted any reports yet.";return;}
  el.innerHTML=data.map(x=>`<article class="request-row"><div><b>${escapeHtml(x.category)}</b><small>${new Date(x.created_at).toLocaleString()}</small><p>${escapeHtml(x.description)}</p></div><span class="status-chip">${escapeHtml(x.status||"submitted")}</span></article>`).join("");
 }
 function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 async function loadRecent(){
  const el=$("#recentRequests");if(!el||!client)return;const user=await requireUser();if(!user)return;
  const {data}=await client.from("complaints").select("category,status,created_at").order("created_at",{ascending:false}).limit(3);
  if(data?.length)el.innerHTML=data.map(x=>`<div class="recent-line"><b>${escapeHtml(x.category)}</b><span>${escapeHtml(x.status)}</span></div>`).join("");
 }
 function dateLimits(){const d=$('input[name="preferred_date"]');if(d)d.min=new Date().toISOString().slice(0,10);}
 function initMenu(){const b=$("#menuBtn"),s=$("#sidebar");if(b&&s)b.addEventListener("click",()=>s.classList.toggle("open"));}
 async function loadFacilities(){
  if(!client)return;
  const selects=[...document.querySelectorAll("#facilitySelect, select[name='facility_id']")];
  if(!selects.length)return;
  const {data,error}=await client.from("facilities").select("id,name,address,participation_status").order("name");
  if(error)return;
  selects.forEach(sel=>{
   const current=sel.value||"lph";
   sel.innerHTML="";
   (data||[]).forEach(f=>{
    const opt=document.createElement("option");opt.value=f.id;
    opt.textContent=f.name+(f.participation_status==="active"?"":" — information only");
    sel.appendChild(opt);
   });
   if([...sel.options].some(o=>o.value===current))sel.value=current;
  });
 }
 function init(){
  login();register();initMenu();
  if($("#logoutBtn")){requireUser();bindLogout();loadFacilities();}
  submitTable("#problemForm","#problemStatus","complaints",(d,u)=>({patient_id:u.id,facility_id:d.facility_id||"lph",category:d.category,location:d.location||null,description:d.description,contact_preference:d.contact_preference||"Email"}));
  submitTable("#appointmentForm","#appointmentStatus","appointments",(d,u)=>({patient_id:u.id,facility_id:d.facility_id||"lph",department:d.department,preferred_date:d.preferred_date,preferred_time:d.preferred_time||null,reason:d.reason||null,status:"requested"}));
  if($("#profileForm"))profile();if($("#complaintsList"))loadComplaints();if($("#recentRequests"))loadRecent();dateLimits();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

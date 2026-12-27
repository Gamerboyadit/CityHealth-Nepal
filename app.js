const doctors = [
 {name:"Dr. Aarav Sharma",dept:"General Medicine",initials:"AS",hours:"Sun–Fri · 10:00 AM–2:00 PM"},
 {name:"Dr. Sita Karki",dept:"Paediatrics",initials:"SK",hours:"Sun–Thu · 9:00 AM–1:00 PM"},
 {name:"Dr. Nisha Adhikari",dept:"Gynaecology",initials:"NA",hours:"Mon–Fri · 11:00 AM–3:00 PM"},
 {name:"Dr. Bikash Thapa",dept:"Orthopaedics",initials:"BT",hours:"Sun–Wed · 10:00 AM–1:00 PM"},
 {name:"Dr. Riya Gurung",dept:"Dermatology",initials:"RG",hours:"Tue–Fri · 12:00 PM–3:00 PM"},
 {name:"Dr. Prakash Shah",dept:"ENT",initials:"PS",hours:"Sun–Thu · 10:00 AM–1:00 PM"},
 {name:"Dr. Anu Joshi",dept:"Dental",initials:"AJ",hours:"Sun–Fri · 9:00 AM–12:00 PM"},
 {name:"Dr. Milan Rai",dept:"Cardiology",initials:"MR",hours:"Mon–Thu · 11:00 AM–2:00 PM"}
];
const doctorGrid=document.getElementById("doctorGrid");
function renderDoctors(){
 const q=document.getElementById("doctorSearch").value.toLowerCase();
 const dept=document.getElementById("departmentFilter").value;
 const filtered=doctors.filter(d=>(d.name.toLowerCase().includes(q)||d.dept.toLowerCase().includes(q))&&(!dept||d.dept===dept));
 doctorGrid.innerHTML=filtered.length?filtered.map(d=>`<article class="doctor-card"><div class="doctor-avatar">${d.initials}</div><b>${d.name}</b><small>${d.hours}</small><div class="specialty">${d.dept}</div></article>`).join(""):'<p class="muted">No matching sample doctors. Try another search.</p>';
}
document.getElementById("doctorSearch").addEventListener("input",renderDoctors);
document.getElementById("departmentFilter").addEventListener("change",renderDoctors);
renderDoctors();

const dateInput=document.querySelector('input[name="date"]');
const today=new Date(); dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
document.getElementById("appointmentForm").addEventListener("submit",e=>{
 e.preventDefault(); const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 const ref="CC-"+Math.floor(10000+Math.random()*90000);
 document.getElementById("appointmentMessage").textContent=`Demo request ${ref} saved in this browser. This is not a confirmed hospital appointment.`;
 e.currentTarget.reset(); dateInput.min=new Date().toISOString().slice(0,10);
});
document.getElementById("feedbackForm").addEventListener("submit",e=>{
 e.preventDefault(); document.getElementById("feedbackMessage").textContent="Thank you. Your demo feedback was recorded in this page session only; it has not been sent to a hospital.";
 e.currentTarget.reset();
});
document.getElementById("reportInfoBtn").addEventListener("click",()=>{
 document.getElementById("reportInfo").textContent="This is a fictional report placeholder. Secure patient verification and hospital authorization are required for real reports.";
});
const dialog=document.getElementById("loginDialog");
document.getElementById("loginBtn").addEventListener("click",()=>dialog.showModal());
document.querySelectorAll(".role-option").forEach(btn=>btn.addEventListener("click",()=>{
 document.getElementById("roleMessage").textContent=`${btn.dataset.role} demo selected. Real role-based login is not enabled in this prototype.`;
}));
document.getElementById("year").textContent=new Date().getFullYear();

let nepali=false;
document.getElementById("languageBtn").addEventListener("click",()=>{
 nepali=!nepali;
 document.getElementById("languageBtn").textContent=nepali?"English":"नेपाली";
 document.querySelectorAll("[data-en][data-ne]").forEach(el=>el.textContent=nepali?el.dataset.ne:el.dataset.en);
 document.documentElement.lang=nepali?"ne":"en";
});

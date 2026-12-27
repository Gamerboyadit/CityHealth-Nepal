// Hospitals near Butwal. Listed for information only; none has confirmed joining CityHealth.
// Details were taken from the linked source on 27 December 2026. Re-check before relying on them.
window.CITYHEALTH_HOSPITALS=[
{id:"lph",name:"Lumbini Provincial Hospital",address:"Butwal, Rupandehi",phones:["071-532248","071-535201","071-534010"]},
{id:"butwal-hospital",name:"Butwal Hospital Pvt. Ltd.",address:"Jyoti Path, Butwal-6",phones:["071-536432","071-536984","071-535884","9802688873"],source:"https://butwalhospital.com/Contact?slug=butwal-hospital-contact"},
{id:"siddhartha-children-women",name:"Siddhartha Children and Women Hospital",address:"Butwal, Rupandehi",phones:["071-502101","071-502097"],source:"https://www.amda.org.np/department/siddhartha-children-and-women-hospital/contact-us"},
{id:"zenus",name:"Zenus Hospital & Research Center",address:"Prem Path, Sukkhanagar, Butwal-8",phones:["071-531106","071-531107","9857078906"],note:"The hospital's pages show different numbers, so confirm before relying on these.",source:"https://www.zenushospital.com/"},
{id:"butwal-lions-eye",name:"Butwal Lions Eye Hospital",address:"Lions Chowk, Butwal-2",phones:["071-535845","071-532135"],source:"https://lei.org.np/secondary-hospital/butwal-lions-eye-hospital/"},
{id:"lumbini-eye",name:"Lumbini Eye Institute & Research Center",address:"Siddharthanagar-3, Rupandehi",phones:["071-570265","071-573827"],source:"https://lei.org.np/secondary-hospital/butwal-lions-eye-hospital/"},
{id:"ucms",name:"Universal College of Medical Sciences Teaching Hospital",address:"Ranigaon, Bhairahawa",phones:["071-506138","071-506030"],source:"https://www.ucms.edu.np/about/introduction/"},
{id:"devdaha",name:"Devdaha Medical College Teaching Hospital",address:"Bhaluhi, Devdaha, Rupandehi",phones:[],source:"https://edusanjal.com/college/devdaha-medical-college/"}
];
(()=>{const $=s=>document.querySelector(s),all=window.CITYHEALTH_HOSPITALS;
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;};
const phones=h=>{const box=el("div",null,"contact-list");if(!h.phones.length)box.append(el("span","Phone not confirmed. Check the national facility registry."));h.phones.forEach(p=>{const row=el("span"),a=el("a",p);a.href="tel:"+p.replace(/-/g,"");row.append(el("span","Phone:")," ",a);box.append(row);});if(h.note)box.append(el("span",h.note));return box;};
const list=$("#moreHospitals");
if(list)all.filter(h=>h.id!=="lph").forEach(h=>{const card=el("section",null,"content-card");card.append(el("h3",h.name),el("p",h.address,"muted"),phones(h));const a=el("a","Source","text-action");a.href=h.source;a.target="_blank";a.rel="noopener";card.append(a);list.append(card);});
// Keep the hospital dropdowns and the contact panel on the same choice.
document.addEventListener("change",e=>{if(!e.target.matches("#facilitySelect,select[name='facility_id']"))return;const id=e.target.value;document.querySelectorAll("#facilitySelect,select[name='facility_id']").forEach(s=>{if([...s.options].some(o=>o.value===id))s.value=id;});const panel=$("[data-hospital-panel]"),h=all.find(x=>x.id===id);if(!panel||!h)return;const title=el(panel.dataset.hospitalPanel||"h3",h.name);panel.replaceChildren(title,el("p",h.address,"muted"),phones(h),el("p","Requests are saved in CityHealth only. They are not sent to the hospital, so call the hospital directly.","muted"));});
})();

// Minimal reconstituted app.js (shortened). For full release use the zip bundle in next cell.
const $=s=>document.querySelector(s);const state={records:JSON.parse(localStorage.getItem('fn_v21_records')||'[]'),current:null,modal:{rec:-1,img:-1}};
function save(){localStorage.setItem('fn_v21_records',JSON.stringify(state.records));}
function todayStr(d=new Date()){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),dd=String(d.getDate()).padStart(2,'0');return `${y}${m}${dd}`;}
async function openCamera(){if($('#cbxUseFile').checked){$('#fileInput').click();return;}try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});$('#video').srcObject=s;await $('#video').play();$('#btnSnap').disabled=false;if(document.fullscreenEnabled){document.documentElement.requestFullscreen().catch(()=>{});}}catch(e){alert('Camera not available');}}
$('#btnCamera').addEventListener('click',openCamera);
function render(){const g=$('#gallery');g.innerHTML='';}
render();

/* 12/21 개인경비 통일 (박한울)
 * crew의 「개인경비 청구」(#/exp/new)와 홈 개인경비 타일은 모두 재무팀 개인경비 원장 앱으로 보낸다.
 * crew 로그인을 2분짜리 1회용 티켓(exp.ticket)으로 넘겨서, 회사 구글 계정 없이도 열린다.
 * 원장 앱에서 로그인이 끝나면 「crew 앱으로 열기」 → #/exp-go/<view=..&id=..> 로 돌아와 다시 넘긴다.
 * 예전 crew 경비 상세(#/exp/<신청번호>)와 목록(#/exp)은 그대로 둔다.
 */
const EXP_APP='https://script.google.com/macros/s/AKfycbwxfxCgJu7EyfX-9eO4AT2IJQtuavQFa5iyYJwiB4G1YOCbDFNKw6aWBZq1AxTdZwmO/exec';
async function goExp(q){
  const v=document.querySelector('#view');
  if(v)v.innerHTML='<div class="title" style="padding-top:90px"><h1>개인경비<br>여는 중이에요</h1><p>재무팀 개인경비 신청 화면으로 넘어가요.</p></div>';
  try{
    const j=await apiRaw('exp.ticket',{});
    if(!j||!j.ok||!j.ticket)throw new Error((j&&j.message)||'잠시 후 다시 해 주세요');
    let extra='';
    try{const p=new URLSearchParams(q||'');const vw=p.get('view'),id=p.get('id');
      if(vw&&/^[a-z]{2,12}$/.test(vw))extra+='&view='+vw;
      if(id&&/^[A-Za-z0-9-]{3,40}$/.test(id))extra+='&id='+encodeURIComponent(id);}catch(e){}
    location.replace(EXP_APP+'?tk='+j.ticket+extra);
  }catch(e){toast(e.message||'잠시 후 다시 해 주세요');setTimeout(()=>{location.hash='#/'},600)}
}
(function(){
  const orig=ROUTES.exp;
  ROUTES.exp=function(v,id){if(id==='new')return goExp('');return orig(v,id)};
  ROUTES['exp-go']=function(v,a){return goExp(a||'')};
  document.addEventListener('click',e=>{
    const a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
    const h=a.getAttribute('href')||'';
    if(h.indexOf('AKfycbwxfxCgJu7EyfX')>=0){e.preventDefault();e.stopPropagation();location.hash='#/exp/new'}
  },true);
})();

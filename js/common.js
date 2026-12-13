(function(){
  var S=window.SITE;
  var ic=document.createElement('link');ic.rel='icon';ic.href='assets/cyl-emblem.png';document.head.appendChild(ic);
  var NAV=[['index.html','首页'],['guide.html','办事流程'],['templates.html','模板下载'],['video.html','视频教程'],['notice.html','通知公告'],['contact.html','联系我们']];
  var cur=location.pathname.split('/').pop()||'index.html';
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  var h=document.getElementById('site-header');
  if(h){
    h.className='site-header';
    h.innerHTML=`<div class='wrap'><a class='brand' href='index.html' aria-label='返回首页'><img src='assets/school-emblem.png' alt='广东工业大学校徽'><img src='assets/cyl-emblem.png' alt='共青团团徽'><span class='sep'></span><span class='brand-name'>${esc(S.name)}<span class='brand-sub'>${esc(S.school)}${esc(S.college)} ${esc(S.dept)}</span></span></a><button class='menu-btn' type='button' aria-expanded='false' aria-controls='nav'>菜单</button><nav class='nav' id='nav' aria-label='主导航'>${NAV.map(function(n){return `<a href='${n[0]}'${n[0]===cur?` aria-current='page'`:''}>${n[1]}</a>`}).join('')}</nav></div>`;
    var mb=h.querySelector('.menu-btn');
    mb.addEventListener('click',function(){var o=h.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'收起':'菜单';});
  }
  var f=document.getElementById('site-footer');
  if(f){
    f.className='site-footer';
    f.innerHTML=`<div class='wrap foot'><div><strong>${esc(S.college)} ${esc(S.dept)}</strong><br>办公邮箱：<a href='mailto:${esc(S.email)}'>${esc(S.email)}</a></div><div>办事指引仅供参考，具体要求以学院最新通知为准。</div></div>`;
  }
  var toast=document.createElement('div');
  toast.className='toast';toast.setAttribute('role','status');
  document.body.appendChild(toast);
  var tt;
  function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show');},2200);}
  function copy(text,label){
    function ok(){showToast((label||'内容')+'已复制');}
    function fallback(){var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var good=false;try{good=document.execCommand('copy');}catch(e){}ta.remove();if(good){ok();}else{showToast('复制失败，请手动选中复制');}}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(ok,fallback);}else{fallback();}
  }
  var modal,lastFocus;
  function getModal(){
    if(modal)return modal;
    modal=document.createElement('div');
    modal.className='modal';
    modal.innerHTML=`<div class='modal-box' role='dialog' aria-modal='true' aria-labelledby='wb-mt'><div class='modal-bar'><strong id='wb-mt'></strong><span class='modal-actions'></span><button type='button' class='btn btn-line btn-sm' data-close>关闭</button></div><div class='modal-body'></div></div>`;
    document.body.appendChild(modal);
    modal.addEventListener('click',function(e){if(e.target===modal||e.target.hasAttribute('data-close'))closeModal();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('open'))closeModal();});
    return modal;
  }
  function openModal(o){
    var m=getModal();lastFocus=document.activeElement;
    m.querySelector('#wb-mt').textContent=o.title;
    m.querySelector('.modal-actions').innerHTML=(o.actions||[]).map(function(a){return `<a class='btn btn-red btn-sm' href='${esc(a.href)}'${a.download?' download':''}>${esc(a.label)}</a>`}).join('');
    m.querySelector('.modal-body').innerHTML=o.html?o.html:`<iframe src='${esc(o.src)}' title='${esc(o.title)}'></iframe>`;
    m.classList.add('open');
    m.querySelector('[data-close]').focus();
  }
  function closeModal(){modal.classList.remove('open');modal.querySelector('.modal-body').innerHTML='';if(lastFocus)lastFocus.focus();}
  window.WB={esc:esc,toast:showToast,copy:copy,openModal:openModal};

  // 页面之间的淡出淡入。浏览器不支持或系统开启了“减弱动态效果”时，自动退回普通跳转。
  (function(){
    var mq=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
    if(mq&&mq.matches)return;
    var root=document.documentElement,leaving=false,timer;
    function restore(){leaving=false;clearTimeout(timer);root.classList.remove('leaving');}
    document.addEventListener('click',function(e){
      if(leaving||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      var a=e.target.closest&&e.target.closest('a');
      if(!a||a.hasAttribute('download'))return;
      if(a.target&&a.target!=='_self')return;
      var raw=a.getAttribute('href')||'';
      if(!raw||raw.charAt(0)==='#')return;
      var url;
      try{url=new URL(a.href,location.href);}catch(err){return;}
      if(url.protocol!==location.protocol||url.host!==location.host)return;
      if(!/\.html$/i.test(url.pathname))return;
      if(url.pathname===location.pathname&&url.hash)return;
      e.preventDefault();
      leaving=true;
      root.classList.add('leaving');
      timer=setTimeout(function(){restore();},1500);
      setTimeout(function(){location.href=a.href;},110);
    });
    window.addEventListener('pageshow',restore);
  })();
  document.addEventListener('click',function(e){
    var c=e.target.closest('[data-copy]');
    if(c){copy(c.getAttribute('data-copy'),c.getAttribute('data-label'));}
  });
})();

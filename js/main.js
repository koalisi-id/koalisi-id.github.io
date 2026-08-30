(function(){
  const menuBtn=document.querySelector('.menu-btn');
  const navLinks=document.querySelector('.nav-links');
  if(menuBtn&&navLinks){
    menuBtn.addEventListener('click',()=>{menuBtn.classList.toggle('open');navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',navLinks.classList.contains('open'));});
    navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menuBtn.classList.remove('open');navLinks.classList.remove('open');}));
  }
  document.querySelectorAll('[data-mail-form]').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(!form.reportValidity()) return;
      const type=form.getAttribute('data-mail-form');
      const fd=new FormData(form);
      const entries=[];
      const grouped={};
      for(const [k,v] of fd.entries()){
        if(k==='persetujuan') continue;
        if(!grouped[k]) grouped[k]=[];
        if(String(v).trim()) grouped[k].push(String(v).trim());
      }
      Object.entries(grouped).forEach(([k,v])=>entries.push(`${k}: ${v.join(', ')}`));
      const subject= type==='relawan' ? 'Pendaftaran Relawan Koalisi.id' : 'Pengajuan Kolaborasi Koalisi.id';
      const body=`Halo tim Koalisi.id,\n\nBerikut data ${type==='relawan'?'pendaftaran relawan':'pengajuan kolaborasi'} saya:\n\n${entries.join('\n')}\n\nTerima kasih.`;
      const mailto=`mailto:kolaboraksiaksiindonesia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const status=form.querySelector('.status');
      if(status){status.textContent='Aplikasi email akan dibuka. Periksa kembali isi email sebelum menekan Kirim.';status.classList.add('show');}
      window.location.href=mailto;
    });
  });
  document.querySelectorAll('[data-copy-email]').forEach(btn=>{
    btn.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText('kolaboraksiaksiindonesia@gmail.com');btn.textContent='Email tersalin';setTimeout(()=>btn.textContent='Salin email',1800)}catch(e){}
    });
  });
})();

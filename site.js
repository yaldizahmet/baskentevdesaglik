{
  // Numara gelince buraya yazılacak, örn. "905321234567"
  const PHONE = "905318981891";

  const svcs = [
    ['serum','serum.jpg','Serum Takılması','Doktorunuzun yazdığı serum tedavisi evinizde takılır ve bitene kadar takip edilir.','center 30%'],
    ['pansuman','pansuman.jpg','Pansuman','Ameliyat sonrası ve diğer yaralar için pansumanınız evinizde yapılır.','center'],
    ['enjeksiyon','enjeksiyon.jpg','Enjeksiyon','Reçetenizdeki iğneler evinizde, belirlenen saatte yapılır.','center 35%'],
    ['sonda','sonda.jpg','Sonda Takılması ve Çıkarılması','İdrar sondası takılması, değiştirilmesi ve çıkarılması evinizde yapılır.','center']
  ];
  const card = ([k,img,t,d,pos]) => `<div class="card"><a href="${k}.html"><img src="img/${img}" alt="${t}" loading="lazy" style="object-position:${pos}"></a><div><h3>${t}</h3><p>${d}</p><a class="more" href="${k}.html">Detaylı bilgi →</a></div></div>`;
  const cards = svcs.map(card).join('');
  document.querySelectorAll('.js-cards').forEach(e => e.innerHTML = cards);

  const callIco = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
  const waIco = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';
  document.querySelectorAll('.js-aside').forEach(a => {
    const cur = document.body.dataset.page;
    a.innerHTML = `<div class="box"><h3>Hizmetlerimiz</h3><ul>${svcs.map(s => `<li><a href="${s[0]}.html"${s[0]===cur?' class="on"':''}>${s[2]}</a></li>`).join('')}</ul></div>
      <div class="box"><h3>Randevu ve bilgi</h3><div class="in"><span class="big tel">0 (531) 898 18 91</span><a class="btn b-red js-call" href="iletisim.html">${callIco}Hemen Arayın</a><a class="btn b-wa js-wa" href="iletisim.html">${waIco}WhatsApp'tan Yazın</a></div></div>`;
  });

  const mnav = document.getElementById('mnav'), burger = document.getElementById('burger');
  burger.addEventListener('click', () => { const o = mnav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });

  // Telefon
  const toast = document.getElementById('toast'); let tt;
  if (PHONE) {
    const pretty = '0 (' + PHONE.slice(2,5) + ') ' + PHONE.slice(5,8) + ' ' + PHONE.slice(8,10) + ' ' + PHONE.slice(10);
    document.querySelectorAll('.tel').forEach(e => e.textContent = pretty);
    document.querySelectorAll('.js-call').forEach(a => a.href = 'tel:+' + PHONE);
    document.querySelectorAll('.js-wa').forEach(a => { a.href = 'https://wa.me/' + PHONE; a.target = '_blank'; a.rel = 'noopener'; });
  } else {
    document.querySelectorAll('.tel').forEach(e => { if (!e.closest('.btn')) e.classList.add('ph'); });
    document.addEventListener('click', e => {
      const a = e.target.closest('.js-call,.js-wa');
      if (!a) return;
      e.preventDefault();
      toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2800);
    });
  }
}

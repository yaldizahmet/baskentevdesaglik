{
  const API = 'https://nidydlccherwlhguylpj.supabase.co/rest/v1/esfa_yorumlar';
  const KEY = 'sb_publishable_L3WFZucAtJuQ0muS2svAEQ_I036qA5-';
  const H = { apikey: KEY, 'Content-Type': 'application/json' };
  const list = document.getElementById('ylist');
  const aylar = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const tarih = s => { const d = new Date(s); return d.getDate() + ' ' + aylar[d.getMonth()] + ' ' + d.getFullYear(); };

  async function yukle() {
    try {
      const r = await fetch(API + '?select=ad,ilce,yorum,olusturma&order=olusturma.desc&limit=100', { headers: H });
      if (!r.ok) throw new Error(r.status);
      const rows = await r.json();
      list.textContent = '';
      if (!rows.length) {
        const p = document.createElement('p'); p.className = 'ybos';
        p.textContent = 'Henüz yayınlanmış yorum yok. İlk yorumu siz yazabilirsiniz.';
        list.append(p); return;
      }
      for (const y of rows) {
        const el = document.createElement('article'); el.className = 'yitem';
        const ust = document.createElement('div'); ust.className = 'yust';
        const b = document.createElement('b'); b.textContent = y.ad;
        const s = document.createElement('span'); s.textContent = (y.ilce ? y.ilce + ' · ' : '') + tarih(y.olusturma);
        ust.append(b, s);
        const p = document.createElement('p'); p.textContent = y.yorum;
        el.append(ust, p); list.append(el);
      }
    } catch (e) {
      list.innerHTML = '<p class="ybos">Yorumlar şu an yüklenemedi. Lütfen daha sonra tekrar deneyin.</p>';
    }
  }
  yukle();

  const f = document.getElementById('yform'), msg = document.getElementById('ymesaj'), btn = document.getElementById('y-gonder');
  const acilis = Date.now();
  const yaz = (t, ok) => { msg.textContent = t; msg.className = 'ymesaj ' + (ok ? 'ok' : 'hata'); };
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const ad = f.ad.value.trim(), yorum = f.yorum.value.trim(), ilce = f.ilce.value;
    if (f.website.value || Date.now() - acilis < 3000) { yaz('Teşekkürler, yorumunuz alındı. Kontrol edildikten sonra yayınlanacak.', true); f.reset(); return; }
    if (ad.length < 2) return yaz('Lütfen adınızı yazın.', false);
    if (yorum.length < 10) return yaz('Yorumunuz en az 10 karakter olmalı.', false);
    if (!document.getElementById('y-kvkk').checked) return yaz('Göndermek için aydınlatma metnini onaylamanız gerekiyor.', false);
    btn.disabled = true; yaz('Gönderiliyor…', true);
    try {
      const r = await fetch(API, { method: 'POST', headers: { ...H, Prefer: 'return=minimal' }, body: JSON.stringify({ ad, ilce: ilce || null, yorum, kvkk_onay: true }) });
      if (!r.ok) throw new Error(r.status);
      f.reset(); yaz('Teşekkürler, yorumunuz alındı. Kontrol edildikten sonra yayınlanacak.', true);
    } catch (e) {
      yaz('Yorumunuz gönderilemedi. Lütfen biraz sonra tekrar deneyin.', false);
    } finally { btn.disabled = false; }
  });
}

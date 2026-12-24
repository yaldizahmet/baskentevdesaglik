{
  const FN = 'https://nidydlccherwlhguylpj.supabase.co/functions/v1/esfa-yorum/';
  const q = new URLSearchParams(location.search);
  const id = Number(q.get('id')), t = q.get('t') || '';
  const $ = s => document.getElementById(s);
  const aylar = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  const cagir = async (yol, govde) => {
    const r = await fetch(FN + yol, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, t, ...govde }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.hata || 'Bir sorun oluştu.');
    return j;
  };
  const mesaj = (m, ok) => { $('o-mesaj').textContent = m; $('o-mesaj').className = 'ymesaj ' + (ok ? 'ok' : 'hata'); };
  (async () => {
    try {
      const { yorum: y } = await cagir('goster', {});
      $('o-ad').textContent = y.ad;
      const d = new Date(y.olusturma);
      $('o-bilgi').textContent = (y.ilce ? y.ilce + ' · ' : '') + d.getDate() + ' ' + aylar[d.getMonth()] + ' ' + d.getFullYear();
      $('o-metin').textContent = y.yorum;
      $('o-yorum').hidden = false; $('o-uyari').hidden = false;
      $('o-durum').textContent = y.onayli ? 'Bu yorum şu an sitede yayında.' : 'Bu yorum onay bekliyor, sitede görünmüyor.';
      $('o-butonlar').hidden = false;
      $('o-onayla').hidden = !!y.onayli;
      if (q.get('islem') === 'sil') $('o-sil').focus(); else $('o-onayla').focus();
    } catch (e) { $('o-durum').textContent = e.message; }
  })();
  const yap = async islem => {
    if (islem === 'sil' && !confirm('Yorum kalıcı olarak silinsin mi?')) return;
    $('o-onayla').disabled = $('o-sil').disabled = true;
    try {
      const j = await cagir('islem', { islem });
      mesaj(j.tamam, true); $('o-butonlar').hidden = true;
      $('o-durum').textContent = islem === 'sil' ? '' : 'Yorum artık Yorumlar sayfasında görünüyor.';
      if (islem === 'sil') $('o-yorum').hidden = $('o-uyari').hidden = true;
    } catch (e) { mesaj(e.message, false); $('o-onayla').disabled = $('o-sil').disabled = false; }
  };
  $('o-onayla').addEventListener('click', () => yap('onayla'));
  $('o-sil').addEventListener('click', () => yap('sil'));
}

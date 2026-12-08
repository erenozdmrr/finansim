(() => {
  const pageId = 'interest';
  const tcmb = {
    card: { normal: [3.08, 3.58, 4.08], overdue: [3.38, 3.88, 4.38] },
    kmh: { normal: 4.08, overdue: 4.38 },
    cash: { normal: 4.08, overdue: 4.38 },
    fx: { normal: 2.86, overdue: 3.16 }
  };
  const byId = id => document.getElementById(id);
  const val = id => Number(byId(id)?.value) || 0;
  const dateValue = id => byId(id)?.value || '';
  const dayDiff = (a,b) => Math.max(0, Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000));
  const fmt = n => new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:2}).format(n||0);
  const options = () => (db.debts||[]).map(d => '<option value="'+esc(d.id)+'">'+esc(d.name)+' · '+fmt(d.balance)+'</option>').join('');
  function defaults() {
    const kind=byId('iKind').value, status=byId('iStatus').value, balance=val('iBalance');
    let rate=0;
    if(kind==='card') rate=tcmb.card[status][balance<30000?0:balance<=180000?1:2];
    if(kind==='kmh') rate=tcmb.kmh[status];
    if(kind==='cash') rate=tcmb.cash[status];
    if(kind==='fx') rate=tcmb.fx[status];
    if(kind==='loan') rate=0;
    byId('iRate').value=rate.toFixed(2);
    byId('iRateHelp').textContent=kind==='loan'?'Kredi sözleşmendeki yıllık faiz oranını gir.':'TCMB Aralık 2026 azami aylık oranı; bankanın gerçek oranını biliyorsan değiştirebilirsin.';
    byId('iRateLabel').textContent=kind==='loan'?'Yıllık faiz oranı (%)':'Aylık faiz oranı (%)';
    calculate();
  }
  function fillDebt() {
    const d=(db.debts||[]).find(x=>x.id===byId('iDebt').value);
    if(!d)return;
    byId('iBalance').value=Number(d.balance||0).toFixed(2);
    const type=String(d.type||'').toLocaleLowerCase('tr-TR');
    byId('iKind').value=type.includes('kart')?'card':type.includes('ihtiyaç')||type.includes('taşıt')||type.includes('konut')?'loan':'kmh';
    if(byId('iKind').value==='loan' && Number(d.rate)>0) byId('iRate').value=Number(d.rate).toFixed(2);
    else defaults();
    calculate();
  }
  function calculate() {
    const start=dateValue('iStart'), end=dateValue('iEnd'), balance=val('iBalance'), rate=val('iRate'), kind=byId('iKind').value;
    const days=start&&end?dayDiff(start,end):0;
    let interest=0;
    if(days>0&&balance>0&&rate>0) interest=kind==='loan'?balance*(rate/100)*(days/365):balance*(rate/100)*(days/30);
    byId('iDays').textContent=days+' gün';
    byId('iInterest').textContent=fmt(interest);
    byId('iTotal').textContent=fmt(balance+interest);
    byId('iDaily').textContent=fmt(days?interest/days:0);
    byId('iFormula').textContent=kind==='loan'?'Anapara × yıllık faiz × gün / 365':'Anapara × aylık faiz × gün / 30';
  }
  function init() {
    const settings=Array.from(document.querySelectorAll('#settings .panel')).find(p=>p.innerText.includes('Finans araçları'));
    if(!settings || byId(pageId))return;
    const tools=settings.querySelector('.actions');
    if(tools) tools.insertAdjacentHTML('beforeend','<button class="secondary" onclick="showPage(\'interest\')">Faiz hesaplama</button>');
    const section=document.createElement('section');
    section.id=pageId; section.className='page';
    section.innerHTML=`
      <h1>Faiz hesaplama</h1>
      <p class="sub">Borçların için yaklaşık faiz tahmini. Banka ekstresi yerine geçmez.</p>
      <div class="notice">TCMB oranları azami sınırlardır. Bankan daha düşük oran uygulayabilir. Tahmin, girilen bakiyenin seçilen süre boyunca değişmediğini varsayar; vergi, ücret ve yeni harcamalar dahil değildir.</div>
      <div class="panel">
        <div class="field"><label>Kayıtlı borç (isteğe bağlı)</label><select id="iDebt" onchange="interestFillDebt()"><option value="">Elle tutar gir</option>${options()}</select></div>
        <div class="formgrid" style="margin-top:10px">
          <div class="field"><label>Borç türü</label><select id="iKind" onchange="interestDefaults()"><option value="card">Kredi kartı dönem borcu</option><option value="kmh">Ek hesap / KMH</option><option value="cash">Kart nakit avans</option><option value="fx">Döviz kredi kartı</option><option value="loan">Tüketici kredisi (yaklaşık)</option></select></div>
          <div class="field"><label>Faiz durumu</label><select id="iStatus" onchange="interestDefaults()"><option value="normal">Akdi faiz</option><option value="overdue">Gecikme faizi</option></select></div>
          <div class="field"><label>Faiz hesaplanacak bakiye (₺)</label><input id="iBalance" type="number" min="0" step="0.01" value="0" oninput="interestCalculate()"></div>
          <div class="field"><label id="iRateLabel">Aylık faiz oranı (%)</label><input id="iRate" type="number" min="0" step="0.01" value="3.08" oninput="interestCalculate()"></div>
          <div class="field"><label>Başlangıç tarihi</label><input id="iStart" type="date" value="${new Date().toISOString().slice(0,10)}" oninput="interestCalculate()"></div>
          <div class="field"><label>Hesaplama bitiş tarihi</label><input id="iEnd" type="date" value="${new Date(new Date().getFullYear(),new Date().getMonth()+1,0).toISOString().slice(0,10)}" oninput="interestCalculate()"></div>
        </div>
        <p class="item-sub" id="iRateHelp">TCMB Aralık 2026 azami aylık oranı; bankanın gerçek oranını biliyorsan değiştirebilirsin.</p>
        <div class="actions"><button class="secondary" onclick="interestDefaults()">TCMB varsayılan oranını uygula</button></div>
      </div>
      <div class="cards">
        <div class="card"><small>Hesaplanan süre</small><div class="amount" id="iDays">0 gün</div></div>
        <div class="card"><small>Tahmini faiz (vergi hariç)</small><div class="amount red" id="iInterest">₺0</div></div>
        <div class="card"><small>Faiz dahil tahmini tutar</small><div class="amount" id="iTotal">₺0</div></div>
        <div class="card"><small>Günlük ortalama</small><div class="amount" id="iDaily">₺0</div></div>
      </div>
      <div class="panel"><b>Hesaplama yöntemi</b><p class="item-sub" id="iFormula">Anapara × aylık faiz × gün / 30</p><p class="item-sub">Kredi kartı ve KMH için basitleştirilmiş tahmindir. Ekstredeki günlük bakiye, ödeme tarihi, asgari ödeme ve vergi uygulaması sonucu değiştirebilir.</p><p class="item-sub">TCMB resmi oran tablosu: <a href="https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Bankacilik+Verileri/Kredi_Karti_Islemlerinde_Uygulanacak_Azami_Faiz_Oranlari" target="_blank" rel="noopener">Azami faiz oranları</a></p></div>
      <div class="actions"><button class="secondary" onclick="showPage('settings')">Diğer bölüme dön</button></div>`;
    document.querySelector('.app').appendChild(section);
    window.interestDefaults=defaults; window.interestCalculate=calculate; window.interestFillDebt=fillDebt;
    defaults();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.addEventListener('pageshow',()=>{if(byId('iDebt'))byId('iDebt').innerHTML='<option value="">Elle tutar gir</option>'+options()});
})();
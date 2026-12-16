// Language switch and the contact form. The English text lives in the HTML;
// only the site's own text has a Filipino version. Project write-ups stay in English.
const FIL = {
  'au.title':'Saan napunta ang kita?',
  'au.intro': 'Gawa-gawang online gaming company ang Aureon. Sa loob ng tatlong buwan, tumaas ng 17.6% ang net revenue nito, pero ang dating kita na $60,822 ay naging lugi na $13,663. Tingnan sa dashboard kung bakit. Gumagawa ako ng mga ganitong report para sa mga may negosyo.',
  'au.case': 'Buksan ang buong dashboard',
  'au.ask':'Pag-usapan ang ulat na kailangan mo',
  'au.note': 'Maliit na web preview ng Tableau dashboard ko. Gawa-gawa ang lahat ng datos, at nasa English ang dashboard.',
  'au.alert':'Alamin agad kapag pumalya ang bayaran.',
  'au.demo':'Subukan ang aberya sa Nova. Kapag tatlong bayad ang pumalya, may lalabas na alerto. Suriin ang mga transaksyon at ibalik ang serbisyo. Sa browser mo lang ito tumatakbo.',
  'au.ind':'Parehong tanong sa iba’t ibang negosyo.',
  'au.indtext':'Puwedeng ihambing ng online store ang gastos sa pagkuha ng customer at mga kasunod na order. Puwedeng bantayan ng e-wallet ang mga naantalang withdrawal at sukatin ng subscription service ang bisa ng programa nito.',
  'bk.title': 'Saang bangko lilipat ang mga customer mo?',
  'bk.text': 'Tingnan kung paano nagiging paghahambing ng mga bangko, listahan ng problema sa serbisyo, at maikling ulat para sa management ang mga sagot sa survey bawat quarter.',
  'bk.open': 'Buksan ang banking study',
  'bk.file': 'Kunin ang Power BI file',
  'bk.note': 'Interactive web edition ng Power BI report ko. Gawa-gawa ang mga bangko at datos, at nasa English ang report.',
  'au.other':'Iba pang ulat',
  'nav.team': 'AI para sa team mo',
  'ways.h2': 'Dalawa pang paraan para magsimula',
  'ways.lede': 'Para sa team na gustong gumamit ng AI pero kailangan muna ng plano o practice.',
  'ways.s': 'Nakasulat na plano kung saan makakatulong ang AI sa negosyo mo, at kung saan hindi.',
  'ways.so': 'Tingnan ang AI Strategy',
  'ways.t': 'Live sessions kung saan sarili nilang gawain sa trabaho ang pinapractice ng staff mo.',
  'ways.to': 'Tingnan ang Team Teaching',
  'form.service': 'Ano ang kailangan mo?',
  'svc.unsure': 'Hindi pa sigurado',
  'svc.auto': 'Automated na reports at alerts',

  'team.title': 'AI para sa team mo: Russel King Enriquez',
  'team.h1': 'AI na magagamit talaga ng team mo.',
  'team.lede': 'Dalawang package para sa maliliit na negosyo: isang nakasulat na plano, o pagtuturo sa staff mo.',
  'team.cta': 'Magtanong tungkol sa package',
  'team.see': 'Tingnan ang dalawa',
  'team.pick': 'Plano muna, o practice muna',
  'team.picklede': 'Hiwalay ang bawat isa. Puwedeng isa lang, o plano muna bago ang pagtuturo.',
  'team.s0': 'Planong magagamit mo, kasama man ako o hindi.',
  'team.s1': 'Isang usapan natin, at hanggang tatlo kasama ang staff mo',
  'team.s2': 'Kung paano tumatakbo ang trabaho ngayon',
  'team.s3': 'Ang tatlong pinakamagandang paggamitan ng AI o automation',
  'team.s4': 'Kung ano ang hindi dapat galawin, tinatayang gastos, at kung ano ang uunahin',
  'team.s5': 'Isang oras na call para pag-usapan ang plano',
  'team.sw': 'Tapos sa loob ng dalawang linggo mula sa bayad.',
  'team.sb': 'Magtanong tungkol sa AI Strategy',
  'team.t0': 'Magpa-practice ang staff mo sa sarili nilang gawain.',
  'team.t1': 'Maikling call para piliin ang mga gawaing ipa-practice',
  'team.t2': 'Dalawang live session na tig-2 oras, isang linggo ang pagitan',
  'team.t3': 'Hanggang 10 tao, online o in person sa Cavite at Metro Manila',
  'team.t4': 'Maikling nakasulat na guide na maiiwan sa inyo',
  'team.t5': 'Dalawang linggong puwedeng magtanong sa email',
  'team.tw': 'Gabi o weekend ang sessions. Sagot mo ang AI subscriptions, at ang pamasahe ko kung in person.',
  'team.tb': 'Magtanong tungkol sa Team Teaching',
  'team.how': 'Alam mo ang presyo bago ka magbayad',
  'team.howlede': 'Fixed ang presyo, napagkasunduan bago magsimula, at buong binabayaran nang upfront.',
  'team.f1': 'Mag-usap', 'team.f1p': 'Libreng 20 minutong usapan tungkol sa kailangan mo.',
  'team.f2': 'Magkasundo', 'team.f2p': 'Isang pahina: saklaw, petsa, presyo at confidentiality. Pareho tayong pipirma.',
  'team.f3': 'Magbayad', 'team.f3p': 'Magpapadala ako ng invoice para sa buong halaga.',
  'team.f4': 'Magsimula', 'team.f4p': 'Magsisimula ang trabaho kapag bayad na ang invoice.',
  'team.ref': 'Kung magbago ang plano',
  'team.r1': 'Nag-cancel ka bago magsimula ang trabaho', 'team.r1p': 'Buong refund.',
  'team.r2': 'Hindi ko naibigay ang napagkasunduan', 'team.r2p': 'Buong refund.',
  'team.r3': 'Nagbago ang isip mo pagkatapos magsimula', 'team.r3p': 'Walang refund.',
  'team.r4': 'Kailangan mong ilipat ang isang session', 'team.r4p': 'Isang beses, kung magsasabi ka tatlong araw bago nito.',
  'team.me': 'Sino ang makakasama mo',
  'team.me1': 'Trabaho', 'team.me1p': 'Data analyst ako at gumagawa ng automation gamit ang AI tools.',
  'team.me2': 'Pagtuturo', 'team.me2p': 'Nag-coach ako ng junior analysts, pati kung paano ipaliwanag ang numero sa hindi technical.',
  'team.me3': 'Data mo', 'team.me3p': 'Walang confidential o customer data sa sessions. Gawa-gawa o nilinis na halimbawa lang.',
  'team.form': 'Alin ang bagay sa team mo?',
  'team.msg': 'Ikuwento ang team mo (puwedeng laktawan)',

  'skip': 'Pumunta sa nilalaman',
  'nav.projects': 'Mga project',
  'nav.recruiters': 'Para sa recruiters',
  'note.english': 'Nasa English ang detalye ng mga project.',

  'home.title': 'Russel King Enriquez: automated na reports at alerts',
  'home.h1': 'Makita ang problema bago matapos ang buwan.',
  'home.lede': 'Ina-automate ko ang reports at alerts ng maliliit na negosyo.',
  'home.cta': 'Ikuwento ang late na report',
  'home.see': 'Tingnan ang mga project',
  'lane.low': 'Alert: nangalahati ang margin',
  'demo.h2': 'Pumili ng buwan, tingnan ang alert',
  'demo.lede': 'Ang rule: mag-alert kapag nangalahati ang profit margin mula noong nakaraang buwan.',
  'demo.sales': 'Benta',
  'demo.profit': 'Kita',
  'demo.note': 'Demo gamit ang sample retail data mula sa Ops KPI project ko, 2026.',
  'demo.low': 'May alert: nabawasan ng higit kalahati ang margin',
  'demo.fine': 'Walang alert: hindi nangalahati ang margin',
  'm.1': 'Ene', 'm.2': 'Peb', 'm.3': 'Mar', 'm.4': 'Abr', 'm.5': 'May', 'm.6': 'Hun', 'm.7': 'Hul', 'm.8': 'Ago', 'm.9': 'Set', 'm.10': 'Okt', 'm.11': 'Nob', 'm.12': 'Dis',
  'fix.h2': 'Dito nawawalan ng pera ang negosyo',
  'fix.1': 'Mga report na laging late',
  'fix.1p': 'Kusang nabubuo at napapadala, sa araw na pipiliin mo.',
  'fix.2': 'Mga numerong hindi tugma',
  'fix.2p': 'Chine-check muna bago ipadala, at minamarkahan ang mali.',
  'fix.3': 'Mga follow-up na nakakalimutan',
  'fix.3p': 'May alert sa tamang tao bago pa mawala ang customer.',
  'open.ops': 'Buksan ang Ops KPI project',
  'open.harbor': 'Buksan ang Archipelago Insights project',
  'side.h2': 'Dalawang side project',
  'open.skyward': 'Tungkol sa Skyward Tower',
  'open.shorts': 'Tungkol sa Shorts Bot Creator',

  'form.h2': 'Anong report ang laging late?',
  'form.lede': 'Iwan ang email mo at ako ang susulat sa iyo.',
  'form.n1': 'Sasagot ako sa email mo.',
  'form.n2': 'Mag-uusap tayo nang 20 minuto kung paano ito ginagawa ngayon.',
  'form.n3': 'Padadalhan kita ng isang pahina tungkol sa isang problema, at ang susunod na hakbang.',
  'form.email': 'Email mo',
  'form.msg': 'Ano ang madalas pumalya? (puwedeng laktawan)',
  'form.send': 'Ipadala',
  'form.privacy': 'Gagamitin ko lang ang email mo para sagutin ka.',
  'form.direct': 'O mag-email nang direkta sa',
  'form.bad': 'Mukhang kulang ang email address. Isulat ito na parang name@example.com.',
  'form.off': 'Walang naipadala: hindi pa nakakonekta ang form. Mag-email muna nang direkta sa akin.',
  'form.busy': 'Ipinapadala…',
  'form.ok': 'Natanggap ko na. Sasagot ako sa ',
  'form.err': 'Hindi naipadala. Subukan ulit mamaya, o mag-email nang direkta sa akin.',

  'rec.title': 'Russel King Enriquez: para sa recruiters',
  'rec.h1': 'Data analyst na gumagawa ng automation.',
  'rec.lede': 'BI, data pipelines at AI tools. Nasa data na mula 2017.',
  'rec.email': 'Mag-email sa akin',
  'rec.portfolio': 'Buong portfolio',
  'rec.table': 'Karanasan',
  'rec.now': 'Mula 2025',
  'rec.did': 'Ang ginawa ko sa bawat trabaho',
  'rec.kmc': 'Client reporting, BigQuery pipelines, at internal web apps na ginawa gamit ang AI tools.',
  'rec.corex': 'Namuno sa BI team, nag-automate ng Tableau email reports, at nag-coach ng junior analysts.',
  'rec.bigcat': 'Nagtakda ng reporting standards at nangasiwa sa araw-araw na BI output.',
  'rec.shang': 'Gumawa ng mabilisang desisyon mula sa live na performance data.',
  'rec.tools': 'Mga tool na ginagamit ko',
  'rec.t1': 'Data', 'rec.t2': 'Reporting', 'rec.t3': 'Automation',
  'rec.built': 'Mga project na ako ang gumawa',
  'rec.open': 'Bukas ako sa bagong trabaho',
  'rec.roles': 'Data Analyst, AI Automation at AI Development roles, sa labas ng online gaming.',
  'rec.cases': 'Case studies at live na Tableau demo',

  'foot.place': 'Cavite, Philippines. Sample o gawa-gawang data ang gamit sa mga project dito.'
};

const root = document.documentElement;
root.classList.add('js');
const nodes = [...document.querySelectorAll('[data-i18n]')];
const english = new Map(nodes.map((n) => [n, n.textContent]));
const englishTitle = document.title;
const strings = {
  'demo.low': 'Alert sent: margin fell by more than half',
  'demo.fine': 'No alert: margin did not halve',
  'form.bad': 'That address looks incomplete. Write it as name@example.com.',
  'form.off': 'Nothing was sent: this form is not connected yet. Please email me directly for now.',
  'form.busy': 'Sending…',
  'form.ok': 'Got it. I will reply to ',
  'form.err': 'That did not go through. Try again later, or email me directly.'
};
const t = (key) => (root.lang === 'fil' && FIL[key]) || strings[key];

const months = [...document.querySelectorAll('.months button')];
const showMonth = (button) => {
  if (!button) return;
  const out = (name, text) => { document.querySelector(`[data-out="${name}"]`).textContent = text; };
  const money = (value) => '$' + Number(value).toLocaleString('en-US');
  months.forEach((m) => m.setAttribute('aria-pressed', String(m === button)));
  out('margin', button.dataset.margin + '%');
  out('state', t('low' in button.dataset ? 'demo.low' : 'demo.fine'));
  out('sales', money(button.dataset.sales));
  out('profit', money(button.dataset.profit));
};
months.forEach((m) => m.addEventListener('click', () => showMonth(m)));

const keys = [...document.querySelectorAll('[data-lang]')];
const setLanguage = (lang) => {
  root.lang = lang;
  nodes.forEach((n) => { n.textContent = (lang === 'fil' && FIL[n.dataset.i18n]) || english.get(n); });
  document.title = (lang === 'fil' && FIL[document.body.dataset.title]) || englishTitle;
  keys.forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.lang === lang)));
  months.forEach((m) => m.setAttribute('aria-label', `${m.querySelector('span').textContent}, ${m.dataset.margin}%`));
  showMonth(months.find((m) => m.getAttribute('aria-pressed') === 'true'));
};

let saved = 'en';
try { saved = localStorage.getItem('lang') === 'fil' ? 'fil' : 'en'; } catch {}
setLanguage(saved);
keys.forEach((k) => k.addEventListener('click', () => {
  setLanguage(k.dataset.lang);
  try { localStorage.setItem('lang', k.dataset.lang); } catch {}
}));

const form = document.querySelector('form[data-endpoint]');
if (form) {
  const email = form.elements.email;
  const help = form.querySelector('[aria-live]');
  const button = form.querySelector('button');
  // A package's own button picks that package in the form.
  document.querySelectorAll('[data-service]').forEach((link) => link.addEventListener('click', () => {
    form.elements.service.value = link.dataset.service;
  }));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const valid = email.checkValidity();
    email.toggleAttribute('aria-invalid', !valid);
    if (!valid) { help.textContent = t('form.bad'); email.focus(); return; }
    if (!form.dataset.endpoint) { help.textContent = t('form.off'); return; }
    button.disabled = true;
    help.textContent = t('form.busy');
    try {
      const response = await fetch(form.dataset.endpoint, { method: 'POST', body: new URLSearchParams(new FormData(form)) });
      const result = await response.json();
      if (!result.ok) throw new Error('rejected');
      help.textContent = t('form.ok') + email.value.trim() + '.';
      form.reset();
    } catch {
      help.textContent = t('form.err');
    }
    button.disabled = false;
  });
}

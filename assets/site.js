// Language switch and the contact form. The English text lives in the HTML;
// only the site's own text has a Filipino version. Project write-ups stay in English.
const FIL = {
  'skip': 'Pumunta sa nilalaman',
  'nav.projects': 'Mga project',
  'nav.recruiters': 'Para sa recruiters',
  'nav.lang': 'Wika',
  'note.english': 'Nasa English ang detalye ng mga project.',

  'home.title': 'Russel King Enriquez: automated na reports at alerts',
  'home.h1': 'Makita ang problema bago matapos ang buwan.',
  'home.lede': 'Ina-automate ko ang reports at alerts ng maliliit na negosyo.',
  'home.cta': 'Ikuwento ang late na report',
  'home.see': 'Tingnan ang mga project',
  'home.chart': 'Profit margin bawat buwan, 2026. Sample retail data mula sa Ops KPI project ko.',
  'home.mark': 'Abril: $958 ang kita sa $36,779 na benta',
  'fix.h2': 'Dito nawawalan ng pera ang negosyo',
  'fix.1': 'Mga report na laging late',
  'fix.1p': 'Kusang nabubuo at napapadala, sa araw na pipiliin mo.',
  'fix.2': 'Mga numerong hindi tugma',
  'fix.2p': 'Chine-check muna bago ipadala, at minamarkahan ang mali.',
  'fix.3': 'Mga follow-up na nakakalimutan',
  'fix.3p': 'May alert sa tamang tao bago pa mawala ang customer.',
  'open.ops': 'Buksan ang Ops KPI project',
  'open.harbor': 'Buksan ang Harbor & Pine project',
  'side.h2': 'Dalawang side project',
  'open.skyward': 'Tungkol sa Skyward Tower',
  'open.shorts': 'Tungkol sa Shorts Bot Creator',

  'form.h2': 'Anong report ang laging late?',
  'form.lede': 'Iwan ang email mo at ako ang susulat sa iyo.',
  'form.n1': 'Sasagot ako sa email mo.',
  'form.n2': 'Mag-uusap tayo nang 20 minuto kung paano ito ginagawa ngayon.',
  'form.n3': 'Padadalhan kita ng isang pahina kung ano ang uunahin kong ayusin.',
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
  'rec.years': 'Taon', 'rec.role': 'Posisyon', 'rec.where': 'Saan',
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
  'rec.cases': 'Case studies at video walkthroughs',

  'foot.place': 'Cavite, Philippines. Sample o gawa-gawang data ang gamit sa mga project dito.'
};

const root = document.documentElement;
root.classList.add('js');
const nodes = [...document.querySelectorAll('[data-i18n]')];
const english = new Map(nodes.map((n) => [n, n.textContent]));
const englishTitle = document.title;
const strings = {
  'form.bad': 'That address looks incomplete. Write it as name@example.com.',
  'form.off': 'Nothing was sent: this form is not connected yet. Please email me directly for now.',
  'form.busy': 'Sending…',
  'form.ok': 'Got it. I will reply to ',
  'form.err': 'That did not go through. Try again later, or email me directly.'
};
const t = (key) => (root.lang === 'fil' && FIL[key]) || strings[key];

const setLanguage = (lang) => {
  root.lang = lang;
  nodes.forEach((n) => { n.textContent = (lang === 'fil' && FIL[n.dataset.i18n]) || english.get(n); });
  document.title = (lang === 'fil' && FIL[document.body.dataset.title]) || englishTitle;
};

const picker = document.querySelector('.lang');
let saved = 'en';
try { saved = localStorage.getItem('lang') === 'fil' ? 'fil' : 'en'; } catch {}
picker.value = saved;
setLanguage(saved);
picker.addEventListener('change', () => {
  setLanguage(picker.value);
  try { localStorage.setItem('lang', picker.value); } catch {}
});

const form = document.querySelector('form[data-endpoint]');
if (form) {
  const email = form.elements.email;
  const help = form.querySelector('[aria-live]');
  const button = form.querySelector('button');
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

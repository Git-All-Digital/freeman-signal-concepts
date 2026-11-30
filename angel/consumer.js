(()=>{
  const form=document.querySelector('#called-form');if(!form)return;
  const params = new URLSearchParams(location.search);
  const lines = Number(params.get('lines'));
  const paths = {
    waitlist: {
      label: 'Free standard waitlist',
      timing: 'Invitation when your household’s standard launch wave opens.',
      membership: 'Keep your current Guild status. Membership is optional.',
    },
    'annual-existing': {
      label: 'Existing annual Guild member',
      timing: 'Earlier invitation in your available launch wave.',
      membership: 'Your current paid term qualifies. No early renewal is required.',
    },
    'annual-extend': {
      label: 'Pay ahead for my next annual Guild term',
      timing: 'Existing annual priority continues in your available launch wave.',
      membership: 'If supported, 12 more months begin after your current paid-through date.',
    },
    'annual-convert': {
      label: 'Switch my monthly Guild plan to annual',
      timing: 'Earlier invitation once annual status is confirmed.',
      membership: 'Angel would confirm annual billing and account for remaining paid time.',
    },
    'annual-new': {
      label: 'Join the Guild annually',
      timing: 'Earlier invitation once annual status is confirmed.',
      membership: 'Angel would set the first-year price and membership terms.',
    },
    responder: {
      label: 'First responder priority',
      timing: 'Verified first responders go first in their available launch wave.',
      membership: 'No Guild purchase or deposit required for the skip.',
    },
  };
  const requestedPath = params.get('offer') === 'annual' ? 'annual-existing' : params.get('offer');
  if (Object.hasOwn(paths, requestedPath)) form.elements.path.value = requestedPath;
  const selectedPath = () => paths[form.elements.path.value];
  if(Number.isInteger(lines)&&lines>=1&&lines<=12)form.elements.lines.value=String(lines);
  const count=()=>{const n=form.elements.lines.value;return `${n} ${n==='1'?'line':'lines'}`};
  const error=message=>{const e=document.querySelector('.journey-error');e.textContent=message;e.hidden=!message};
  const update=()=>{
    document.querySelector('[data-family-preview]').textContent=`${count()} of household interest. Illustrative paid-Guild wireless rate: $23 per line, including taxes and fees. Guild membership stays separate.`;
    const path = selectedPath();
    document.querySelector('[data-summary-name]').textContent = path.label;
    document.querySelector('[data-summary-description]').textContent = path.membership;
    document.querySelector('[data-summary-timing]').textContent = path.timing;
    error('');
  };
  const screen=name=>{
    document.querySelectorAll('[data-screen]').forEach(el=>el.hidden=el.dataset.screen!==name);
    document.querySelectorAll('[data-step-label]').forEach(el=>{if(el.dataset.stepLabel===name)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
    document.querySelector(`[data-screen="${name}"] h2`).focus();
  };
  window.CalledJourney={update,review(event){
    event.preventDefault();
    if(!form.elements.understood.checked){error('Confirm that you understand this is a sample preview before continuing.');form.elements.understood.focus();return false}
    const path = selectedPath();
    const rows = [
      ['Your path', path.label],
      ['Sample contact', 'Alex Morgan · alex@example.com'],
      ['Household interest', count()],
      ['Proposed invitation', path.timing],
      ['Guild membership', path.membership],
      ['Due in this preview', '$0'],
    ];
    const list=document.querySelector('[data-review-list]');list.replaceChildren();
    for(const [term,value] of rows){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=term;dd.textContent=value;list.append(dt,dd)}
    screen('review');return false;
  },back(){screen('choose')},confirm(){
    document.querySelector('[data-confirm-title]').textContent='Your waitlist preview is ready.';
    document.querySelector('[data-confirm-copy]').textContent=selectedPath().timing;
    document.querySelector('[data-ticket-title]').textContent=selectedPath().label;
    document.querySelector('[data-ticket-detail]').textContent=`${count()} of household interest. No enrollment or deposit.`;
    screen('done');
  },restart(){form.elements.understood.checked=false;update();screen('choose')}};
  update();
})();

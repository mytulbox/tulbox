var KEY = 'tulbox-' + WEEK_LABEL;
var done = {}, sel = 0, tier = 'garage';
try { done = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
try { var t = localStorage.getItem('tulbox-tier'); if (TIERS[t]) tier = t; } catch (e) {}
if (!TIERS[tier]) tier = Object.keys(TIERS)[0];
function save(){ try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function multiTier(){ return Object.keys(TIERS).length > 1; }

function renderTier(){
  var bar = document.getElementById('tierbar');
  /* Toggle only shows when TIERS has more than one setup. */
  bar.style.display = multiTier() ? '' : 'none';
  bar.innerHTML = multiTier() ? Object.keys(TIERS).map(function(k){
    return '<button type="button" data-t="'+k+'" aria-pressed="'+(k===tier)+'">'+esc(TIERS[k].label)+'</button>';
  }).join('') : '';
  document.getElementById('kit').textContent = 'You need: ' + TIERS[tier].kit;
}

function render(){
  document.getElementById('weekLabel').textContent = WEEK_LABEL;
  document.getElementById('days').innerHTML = WEEK.map(function(w,i){
    return '<button class="day'+(done[i]?' done':'')+'" role="tab" id="tab'+i+'" aria-selected="'+(i===sel)+'" data-i="'+i+'">'+
      '<span><b>'+esc(w.day)+'</b><small>'+esc(w.focus)+'</small></span><span class="tick"></span></button>';
  }).join('');
  var w = WEEK[sel];
  var moves = w[tier] || w.moves || [];
  var count = Object.keys(done).filter(function(k){return done[k];}).length;
  document.getElementById('panel').setAttribute('aria-labelledby','tab'+sel);
  document.getElementById('panel').innerHTML =
    '<header><h3>'+esc(w.name)+'</h3><div class="meta"><span class="chip hot">'+w.mins+' min</span>'+(multiTier() ? '<span class="chip">'+esc(TIERS[tier].label)+'</span>' : '')+'<span class="chip">'+esc(w.focus)+'</span></div></header>'+
    '<p class="note">'+esc(w.note)+'</p>'+
    '<ol class="moves">'+moves.map(function(m,j){
      return '<li><span class="n">'+String(j+1).padStart(2,'0')+'</span><div class="m">'+esc(m[0])+'<span>'+esc(m[1])+'</span></div><span class="rx">'+esc(m[2])+'</span></li>';
    }).join('')+'</ol>'+
    '<div class="foot"><button class="btn'+(done[sel]?' ghost':'')+'" id="mark">'+(done[sel]?'Undo':'Mark done')+'</button>'+
    '<div class="week"><span>'+count+' of '+WEEK.length+' done</span><div class="bar"><i style="width:'+(count/WEEK.length*100)+'%"></i></div></div></div>';
}
document.getElementById('tierbar').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b) return;
  tier = b.dataset.t;
  try { localStorage.setItem('tulbox-tier', tier); } catch (err) {}
  renderTier(); render();
});
document.getElementById('days').addEventListener('click', function(e){
  var b = e.target.closest('.day'); if(!b) return;
  sel = +b.dataset.i; render(); document.getElementById('tab'+sel).focus();
});
document.getElementById('panel').addEventListener('click', function(e){
  if(e.target.id === 'mark'){ done[sel] = !done[sel]; save(); render(); document.getElementById('mark').focus(); }
});

/* Journal: cards on the page, full article in a pop-up panel. */
function slugify(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
function hasBody(p){ return !!(p.body && String(p.body).trim()); }
POSTS.forEach(function(p, i){ p.id = p.id || slugify(p.title) || ('post' + i); });

/* Article text: a blank line starts a new paragraph. A line that starts with "## " is a subheading. */
function articleHtml(text){
  return String(text).trim().split(/\n\s*\n/).map(function(block){
    block = block.trim();
    if (/^##\s+/.test(block)) return '<h3>' + esc(block.replace(/^##\s+/, '')) + '</h3>';
    return '<p>' + esc(block).replace(/\n/g, '<br>') + '</p>';
  }).join('');
}

document.getElementById('posts').innerHTML = POSTS.map(function(p){
  var inner = '<div class="thumb" data-label="'+esc(p.art)+'"></div>'+
    '<div class="eyebrow"><span>'+esc(p.tag)+'</span><span>'+esc(p.date)+'</span></div>'+
    '<h3>'+esc(p.title)+'</h3><p>'+esc(p.text)+'</p>';
  return hasBody(p)
    ? '<a class="post" href="#post-'+esc(p.id)+'" data-id="'+esc(p.id)+'">'+inner+'</a>'
    : '<a class="post" href="#journal">'+inner+'</a>';
}).join('');

var dlg = document.createElement('dialog');
dlg.className = 'article';
dlg.setAttribute('aria-labelledby', 'article-title');
dlg.innerHTML = '<div class="article-inner">'+
  '<button type="button" class="article-close" aria-label="Close article">&times;</button>'+
  '<div class="eyebrow"></div><h2 id="article-title"></h2><div class="article-body"></div></div>';
document.body.appendChild(dlg);
var lastFocus = null;

function openPost(id){
  var p = POSTS.filter(function(x){ return x.id === id; })[0];
  if (!p || !hasBody(p)) return;
  dlg.querySelector('.eyebrow').innerHTML = '<span>'+esc(p.tag)+'</span><span>'+esc(p.date)+'</span>';
  dlg.querySelector('h2').textContent = p.title;
  dlg.querySelector('.article-body').innerHTML = articleHtml(p.body);
  dlg.querySelector('.article-inner').scrollTop = 0;
  if (!dlg.open) { lastFocus = document.activeElement; dlg.showModal(); }
}
function syncHash(){
  var m = /^#post-(.+)$/.exec(location.hash);
  if (m) openPost(decodeURIComponent(m[1]));
  else if (dlg.open) dlg.close();
}
document.getElementById('posts').addEventListener('click', function(e){
  var a = e.target.closest('a.post[data-id]'); if (!a) return;
  e.preventDefault();
  location.hash = 'post-' + a.dataset.id;
});
dlg.addEventListener('click', function(e){
  if (e.target === dlg || e.target.closest('.article-close')) dlg.close();
});
dlg.addEventListener('close', function(){
  if (/^#post-/.test(location.hash)) location.hash = 'journal';
  if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (err) {} }
});
window.addEventListener('hashchange', syncHash);
syncHash();

document.getElementById('form').addEventListener('submit', function(e){
  e.preventDefault();
  var form = e.target;
  var input = form.querySelector('input[type="email"]');
  var msg = document.getElementById('msg');
  var email = input ? input.value.trim() : '';
  if (!email) { msg.textContent = 'Enter your email address.'; return; }

  var btn = form.querySelector('button');
  if (btn) btn.disabled = true;
  msg.textContent = 'Sending...';

  var data = new FormData();
  data.append('email', email);

  fetch('https://buttondown.com/api/emails/embed-subscribe/tulbox', {
    method: 'POST',
    body: data,
    mode: 'no-cors'
  }).then(function(){
    form.reset();
    msg.textContent = 'Almost done. Check your inbox and confirm your email to start getting the weekly workout.';
  }).catch(function(){
    msg.textContent = 'Something went wrong. Try again.';
  }).then(function(){
    if (btn) btn.disabled = false;
  });
});
renderTier();
render();

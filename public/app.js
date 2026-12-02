(function () {
  async function request(url, body) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
      body: JSON.stringify(body || {})
    });
    if (!res.ok) throw new Error('falha');
    return res.json();
  }

  let t;
  function toast(msg) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(t);
    t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  document.addEventListener('click', async function (e) {
    const likeBtn = e.target.closest('.like-btn');
    if (likeBtn) {
      e.preventDefault();
      try {
        const data = await request('/posts/' + likeBtn.dataset.id + '/like');
        likeBtn.classList.toggle('liked', data.liked);
        const post = likeBtn.closest('.post');
        const c = post && post.querySelector('.like-count');
        if (c) c.textContent = data.count;
      } catch (err) { toast('Erro ao curtir'); }
      return;
    }
    const saveBtn = e.target.closest('.save-btn');
    if (saveBtn) {
      e.preventDefault();
      try {
        const data = await request('/posts/' + saveBtn.dataset.id + '/save');
        saveBtn.classList.toggle('saved', data.saved);
        toast(data.saved ? 'Salvo' : 'Removido');
      } catch (err) { toast('Erro'); }
      return;
    }
    const shareBtn = e.target.closest('.share-btn');
    if (shareBtn) {
      e.preventDefault();
      const link = location.origin + shareBtn.dataset.link;
      try { await navigator.clipboard.writeText(link); toast('Link copiado'); }
      catch (err) { toast(link); }
      return;
    }
    const menuBtn = e.target.closest('.post-menu > .icon-btn');
    if (menuBtn) {
      e.preventDefault();
      const menu = menuBtn.parentElement;
      document.querySelectorAll('.post-menu.open').forEach(function (m) { if (m !== menu) m.classList.remove('open'); });
      menu.classList.toggle('open');
      return;
    }
    if (!e.target.closest('.post-menu')) {
      document.querySelectorAll('.post-menu.open').forEach(function (m) { m.classList.remove('open'); });
    }
  });

  document.addEventListener('submit', async function (e) {
    const form = e.target.closest('.comment-form');
    if (!form) return;
    e.preventDefault();
    const input = form.querySelector('input');
    const text = input.value.trim();
    if (!text) return;
    try {
      const data = await request('/posts/' + form.dataset.id + '/comments', { text: text });
      const body = form.closest('.post-body');
      let list = body.querySelector('.comments');
      if (!list) { list = document.createElement('ul'); list.className = 'comments'; body.insertBefore(list, form); }
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'username'; a.href = '/profile/' + data.username; a.textContent = data.username;
      li.appendChild(a);
      li.appendChild(document.createTextNode(' ' + data.text));
      list.appendChild(li);
      input.value = '';
    } catch (err) { toast('Erro ao comentar'); }
  });

  const imageInput = document.getElementById('imageInput');
  const preview = document.getElementById('preview');
  const randomBtn = document.getElementById('randomImage');
  if (imageInput && preview) {
    imageInput.addEventListener('input', function () {
      preview.src = imageInput.value || 'https://picsum.photos/seed/bb-new/900/900';
    });
  }
  if (randomBtn && imageInput && preview) {
    randomBtn.addEventListener('click', function () {
      const seed = Math.random().toString(36).slice(2, 10);
      imageInput.value = 'https://picsum.photos/seed/' + seed + '/900/900';
      preview.src = imageInput.value;
    });
  }
})();
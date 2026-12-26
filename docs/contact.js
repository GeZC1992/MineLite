(() => {
  const form = document.querySelector('#feedback form');
  if (!form || !window.fetch || !window.AbortController) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const button = form.querySelector('button');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  form.append(status);
  const say = (cn, en) => zh ? cn : en;
  const message = form.elements.message;
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.hidden = true;
  picker.multiple = true;
  picker.accept = 'image/png,image/jpeg,image/webp';
  const area = document.createElement('div');
  area.className = 'attachments';
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'choose-photos';
  const gallery = document.createElement('div');
  gallery.className = 'thumbnails';
  const hint = document.createElement('small');
  hint.textContent = say('JPG、PNG、WebP · 本地压缩至每张 ≤ 3 MB，请先遮盖隐私信息。', 'JPG, PNG, WebP · Compressed locally to ≤ 3 MB each. Hide personal details first.');
  area.append(picker, add, gallery, hint);
  message.closest('label').after(area);
  const pictures = [];
  let processing = false;
  let sending = false;

  function update() {
    message.required = !pictures.length;
    add.textContent = processing ? say('正在处理图片…', 'Processing images…') :
      (pictures.length === 3 ? say('已选满', 'Limit reached') :
      say('＋ 添加图片 · 拖入或 Ctrl + V', '+ Add images · Drop or Ctrl + V')) + ' (' + pictures.length + '/3)';
    button.firstChild.textContent = pictures.length ? say('发送图文反馈', 'Send with images') : say('发送反馈', 'Send feedback');
    add.disabled = processing || pictures.length === 3;
    button.disabled = processing || sending;
  }

  function remove(photo) {
    URL.revokeObjectURL(photo.url);
    photo.tile.remove();
    pictures.splice(pictures.indexOf(photo), 1);
    status.textContent = '';
    update();
  }

  function preview(blob) {
    const tile = document.createElement('div');
    const photo = { blob, tile, url: URL.createObjectURL(blob) };
    const image = new Image();
    image.src = photo.url;
    image.alt = say('待发送的图片', 'Selected image');
    const del = document.createElement('button');
    del.type = 'button';
    del.textContent = '×';
    del.setAttribute('aria-label', say('移除图片', 'Remove image'));
    del.onclick = () => { remove(photo); add.focus(); };
    const size = document.createElement('small');
    size.textContent = blob.size < 1000000 ? Math.ceil(blob.size / 1000) + ' KB' : (blob.size / 1000000).toFixed(2) + ' MB';
    tile.append(image, del, size);
    gallery.append(tile);
    pictures.push(photo);
  }

  async function compress(file) {
    if (!picker.accept.split(',').includes(file.type)) throw new Error();
    const image = new Image();
    image.src = URL.createObjectURL(file);
    const canvas = document.createElement('canvas');
    try {
      await image.decode();
      const w = image.naturalWidth, h = image.naturalHeight;
      let scale = Math.min(1, 4096 / Math.max(w, h));
      const ctx = canvas.getContext('2d');
      const encode = (type, quality) => new Promise(resolve => canvas.toBlob(resolve, type, quality));
      for (let round = 0; round < 6; round++, scale *= 0.75) {
        canvas.width = Math.max(1, Math.round(w * scale));
        canvas.height = Math.max(1, Math.round(h * scale));
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        if (round === 0 && file.type === 'image/png') {
          const png = await encode('image/png');
          if (png && png.size <= 3000000) return png;
        }
        const jpeg = await encode('image/jpeg', round ? 0.84 : 0.92);
        if (jpeg && jpeg.size <= 3000000) return jpeg;
      }
      throw new Error();
    } finally {
      URL.revokeObjectURL(image.src);
      canvas.width = canvas.height = 0;
    }
  }

  async function select(files) {
    if (sending || processing || !files.length) return;
    processing = true;
    update();
    status.textContent = '';
    const warnings = new Set();
    try {
      for (const file of files) {
        if (pictures.length === 3) {
          warnings.add(say('最多添加 3 张图片，多出的未添加。', 'Limit of 3 images. Extras were skipped.'));
          break;
        }
        try { preview(await compress(file)); }
        catch { warnings.add(say('有图片无法处理，请用 JPG、PNG 或 WebP 重试。', 'An image could not be processed. Try JPG, PNG or WebP.')); }
      }
    } finally {
      processing = false;
      update();
      status.textContent = [...warnings].join(' ');
    }
  }

  update();
  add.onclick = () => picker.click();
  picker.onchange = () => { select([...picker.files]); picker.value = ''; };
  document.addEventListener('paste', event => {
    const rect = area.getBoundingClientRect();
    if (!form.contains(event.target) && (rect.top >= innerHeight || rect.bottom <= 0)) return;
    const files = [...(event.clipboardData?.files || [])];
    if (files.length) { event.preventDefault(); select(files); }
  });
  form.addEventListener('dragover', event => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    area.classList.add('dragging');
  });
  form.addEventListener('dragleave', event => {
    if (!form.contains(event.relatedTarget)) area.classList.remove('dragging');
  });
  form.addEventListener('drop', event => {
    area.classList.remove('dragging');
    if (event.dataTransfer.files.length) {
      event.preventDefault();
      select([...event.dataTransfer.files]);
    }
  });

  // FormSubmit's AJAX endpoint accepted our request but delivered text only.
  form.addEventListener('formdata', event => {
    if (!pictures.length) return;
    const data = event.formData;
    data.set('_captcha', 'false');
    pictures.forEach(({blob}, i) => {
      const ext = blob.type === 'image/png' ? 'png' : 'jpg';
      data.append(i ? 'attachment' + (i + 1) : 'attachment', blob, 'image-' + (i + 1) + '.' + ext);
    });
    if (!message.value.trim()) data.set('message', say('图片反馈', 'Image feedback'));
  });

  form.addEventListener('submit', async event => {
    if (button.disabled) {
      event.preventDefault();
      return;
    }
    if (pictures.length) {
      if (!window.FormDataEvent) {
        event.preventDefault();
        status.textContent = say('此浏览器无法发送图片，请换用新版浏览器。', 'Please use a current browser to send images.');
        return;
      }
      form.target = '_blank';
      form.rel = 'noopener';
      status.textContent = say('请在新标签页查看提交结果。此页保留草稿，请勿重复发送。', 'Check the result in the new tab. Your draft stays here. Please do not resend.');
      return;
    }
    event.preventDefault();
    sending = true;
    const data = new FormData(form);
    const fields = [...form.elements];
    fields.forEach(field => field.disabled = true);
    status.textContent = zh ? '正在发送，请勿重复提交。' : 'Sending. Please keep this page open.';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 90000);
    try {
      const url = new URL(form.action);
      url.pathname = '/ajax' + url.pathname;
      const response = await fetch(url, {
        method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: controller.signal
      });
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (/needs activation|activate form|confirm your email/i.test(result.message || '')) {
        status.textContent = zh ? '收件服务等待站点激活，留言尚未确认送达。请稍后重试。' : 'This site is awaiting activation. Delivery is unconfirmed. Please try again later.';
        return;
      }
      if (String(result.success) !== 'true') throw new Error();
      form.reset();
      pictures.slice().forEach(remove);
      status.textContent = zh ? '反馈已提交，谢谢！' : 'Feedback submitted. Thank you!';
    } catch {
      status.textContent = zh ? '未能确认发送结果，内容已保留在本页。请稍后重试。' : 'Could not confirm submission. Your message is still here. Please try again later.';
    } finally {
      clearTimeout(timer);
      sending = false;
      fields.forEach(field => field.disabled = false);
      update();
    }
  });
})();

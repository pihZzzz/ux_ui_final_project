const $ = (id) => document.getElementById(id);

  document.querySelectorAll('.section-head').forEach((head) => {
    head.addEventListener('click', () => {
      const open = head.parentElement.classList.toggle('open');
      head.setAttribute('aria-expanded', open);
    });
  });

  const lessons = document.querySelectorAll('.lessons li');

  lessons.forEach((lesson) => {
    const icon = lesson.querySelector('use');
    const original = icon.getAttribute('href');

    lesson.dataset.icon = original;
    lesson.tabIndex = 0;

    const select = () => {
      lessons.forEach((other) => {
        other.classList.remove('current');
        other.querySelector('use').setAttribute('href', other.dataset.icon);
      });

      lesson.classList.add('current');
      icon.setAttribute('href', '#playing');
    };

    lesson.addEventListener('click', select);

    lesson.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        select();
      }
    });
  });

  function showView(name) {
    $('workspace').hidden = name !== 'workspace';
    $('peers').hidden = name !== 'peers';

    document.querySelectorAll('.tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.view === name);
    });
  }

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => showView(tab.dataset.view));
  });

  function showPanelTop() {
    document.querySelector('.sandbox-head').scrollIntoView({
      block: 'nearest',
      behavior: 'smooth'
    });
  }

  const code = $('code');
  const starterCode = code.value;

  function updateNumbers() {
    const count = code.value.split('\n').length;

    $('numbers').textContent = Array.from(
      { length: count },
      (_, i) => i + 1
    ).join('\n');
  }

  code.addEventListener('input', () => {
    updateNumbers();
    setStatus('✓ 2/3 assertions ready · Waiting for solution check');
  });

  code.addEventListener('scroll', () => {
    $('numbers').scrollTop = code.scrollTop;
  });

  updateNumbers();

  function setStatus(text, type = '') {
    $('status').textContent = text;
    $('statusBar').className = 'status-bar ' + type;
  }

  $('hint').addEventListener('click', () => {
    showView('workspace');
    $('office').hidden = false;
    $('question').focus();
  });

  $('close').addEventListener('click', () => {
    $('office').hidden = true;
  });

  $('cancel').addEventListener('click', () => {
    $('office').hidden = true;
  });

  $('send').addEventListener('click', () => {
    $('office').hidden = true;
    showView('peers');
    showPanelTop();
  });

  $('check').addEventListener('click', () => {
    const fixed = /courseId\s*:\s*formData\.get\(\s*(['"])courseId\1\s*\)/.test(code.value);

    if (fixed) {
      setStatus('✓ 3/3 assertions passed · Solution verified', 'pass');
    } else {
      setStatus('✗ 2/3 assertions passed · Check line 9', 'fail');
    }

    $('office').hidden = true;
    showView('peers');
    showPanelTop();
  });

  $('reset').addEventListener('click', () => {
    code.value = starterCode;
    updateNumbers();
    setStatus('✓ 2/3 assertions ready · Reset to starter code');
  });

  const total = 24 * 60 + 30;
  let current = 11 * 60 + 48;
  let timer = null;

  const format = (s) => {
    return Math.floor(s / 60) + ':' +
      String(Math.floor(s % 60)).padStart(2, '0');
  };

  function drawTime() {
    $('time').textContent = format(current) + ' / ' + format(total);
    $('barFill').style.width = (current / total) * 100 + '%';
  }

  function setPlaying(play) {
    clearInterval(timer);
    timer = null;

    if (play) {
      timer = setInterval(() => {
        current = Math.min(
          total,
          current + Number($('speed').value)
        );

        drawTime();

        if (current === total) {
          setPlaying(false);
        }
      }, 1000);
    }

    document.querySelectorAll('.big-play use, #smallPlay use').forEach((icon) => {
      icon.setAttribute('href', play ? '#pause' : '#play');
    });
  }

  document.querySelectorAll('.big-play, #smallPlay').forEach((button) => {
    button.addEventListener('click', () => {
      setPlaying(!timer);
    });
  });

  $('bar').addEventListener('click', (e) => {
    const box = $('bar').getBoundingClientRect();

    current = ((e.clientX - box.left) / box.width) * total;

    drawTime();
  });

  $('cc').addEventListener('click', () => {
    $('cc').classList.toggle('on');
  });

  $('complete').addEventListener('click', () => {
    $('complete').classList.toggle('on');
  });

  drawTime();
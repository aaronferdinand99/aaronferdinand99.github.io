(() => {
  const canvas = document.querySelector('#observatory-canvas');
  if (!canvas) return;

  const context = canvas.getContext('2d', { alpha: false });
  const stage = canvas.closest('.observatory-stage');
  const buttons = [...document.querySelectorAll('[data-observatory-mode]')];
  const modeLabel = document.querySelector('#observatory-mode-label');
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const labels = {
    phase: 'PHASE SPACE / DAMPED FLOW',
    network: 'MODEL GRAPH / SIGNAL PROPAGATION',
    climate: 'CLIMATE FIELD / SYNTHETIC CONTOURS'
  };
  const accessibleLabels = {
    phase: 'Illustrative damped phase-space flow. Pointer movement perturbs the field.',
    network: 'Generative neural network diagram with animated signal propagation.',
    climate: 'Synthetic climate contour field, generated for illustration and not based on observational data.'
  };

  let mode = 'phase';
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let frame = 0;
  let animation = 0;
  let lastFrame = 0;
  let pointer = { x: 0.5, y: 0.5, active: false };

  const cyan = '#86e7f2';
  const chalk = '#d8e1e2';
  function resize() {
    const bounds = stage.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    window.cancelAnimationFrame(animation);
    render();
  }

  function drawGrid() {
    context.fillStyle = '#070a0b';
    context.fillRect(0, 0, width, height);
    context.save();
    context.strokeStyle = 'rgba(179, 208, 211, .075)';
    context.lineWidth = 1;
    const spacing = Math.max(34, Math.min(52, width / 18));
    for (let x = 0; x <= width; x += spacing) {
      context.beginPath();
      context.moveTo(Math.round(x) + .5, 0);
      context.lineTo(Math.round(x) + .5, height);
      context.stroke();
    }
    for (let y = 0; y <= height; y += spacing) {
      context.beginPath();
      context.moveTo(0, Math.round(y) + .5);
      context.lineTo(width, Math.round(y) + .5);
      context.stroke();
    }
    context.restore();
  }

  function drawCrosshair(x, y, radius = 8) {
    context.save();
    context.strokeStyle = cyan;
    context.globalAlpha = .8;
    context.lineWidth = 1;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.moveTo(x - radius - 6, y);
    context.lineTo(x - radius + 1, y);
    context.moveTo(x + radius - 1, y);
    context.lineTo(x + radius + 6, y);
    context.moveTo(x, y - radius - 6);
    context.lineTo(x, y - radius + 1);
    context.moveTo(x, y + radius - 1);
    context.lineTo(x, y + radius + 6);
    context.stroke();
    context.restore();
  }

  function drawPhase() {
    const cx = width * (.5 + (pointer.active ? (pointer.x - .5) * .11 : 0));
    const cy = height * (.52 + (pointer.active ? (pointer.y - .5) * .11 : 0));
    const scale = Math.min(width, height) * .31;
    const toScreen = (x, y) => [cx + x * scale, cy - y * scale];

    context.save();
    context.strokeStyle = 'rgba(208, 222, 224, .37)';
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(24, cy);
    context.lineTo(width - 24, cy);
    context.moveTo(cx, 20);
    context.lineTo(cx, height - 20);
    context.stroke();
    context.fillStyle = '#7e8c8f';
    context.font = '10px IBM Plex Mono, monospace';
    context.fillText('STATE X', width - 79, cy - 9);
    context.fillText('STATE Y', cx + 9, 30);

    for (let seed = -2; seed <= 2; seed += 1) {
      let x = seed * .65 + .14;
      let y = seed * .28 + .52;
      context.beginPath();
      context.strokeStyle = seed === 0 ? cyan : 'rgba(207, 222, 223, .43)';
      context.lineWidth = seed === 0 ? 1.6 : 1;
      for (let step = 0; step < 230; step += 1) {
        const velocityX = y;
        const velocityY = -.82 * x - .22 * y;
        x += velocityX * .018;
        y += velocityY * .018;
        const [px, py] = toScreen(x, y);
        if (step === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.stroke();
    }

    const orbitPhase = frame * .016;
    const dotX = Math.cos(orbitPhase) * 1.02;
    const dotY = -.78 * Math.sin(orbitPhase) + .12 * Math.cos(orbitPhase * 2);
    drawCrosshair(...toScreen(dotX, dotY), 6);
    context.restore();
  }

  function drawNetwork() {
    const layerSizes = [4, 6, 5, 3];
    const xPositions = layerSizes.map((_, index) => width * (.2 + index * .2));
    const nodes = layerSizes.map((count, layer) => Array.from({ length: count }, (_, index) => ({
      x: xPositions[layer],
      y: height * (.5 + (index - (count - 1) / 2) * .13),
      layer,
      index
    })));
    const pulse = (frame * .006) % 1;

    context.save();
    context.lineWidth = 1;
    for (let layer = 0; layer < nodes.length - 1; layer += 1) {
      for (const source of nodes[layer]) {
        for (const target of nodes[layer + 1]) {
          context.beginPath();
          context.moveTo(source.x, source.y);
          context.lineTo(target.x, target.y);
          context.strokeStyle = 'rgba(178, 199, 201, .2)';
          context.stroke();

          const progress = (pulse + source.index * .09 + target.index * .035) % 1;
          const px = source.x + (target.x - source.x) * progress;
          const py = source.y + (target.y - source.y) * progress;
          context.fillStyle = cyan;
          context.globalAlpha = Math.max(0, 1 - Math.abs(progress - .5) * 2) * .88;
          context.beginPath();
          context.arc(px, py, 1.7, 0, Math.PI * 2);
          context.fill();
          context.globalAlpha = 1;
        }
      }
    }

    nodes.flat().forEach(node => {
      const influence = pointer.active
        ? Math.max(0, 1 - Math.hypot(pointer.x * width - node.x, pointer.y * height - node.y) / 100)
        : 0;
      const beat = .5 + .5 * Math.sin(frame * .035 + node.index + node.layer * 2);
      const radius = 4 + beat * 1.2 + influence * 3;
      context.beginPath();
      context.arc(node.x, node.y, radius + 5, 0, Math.PI * 2);
      context.fillStyle = `rgba(134, 231, 242, ${.025 + influence * .1})`;
      context.fill();
      context.beginPath();
      context.arc(node.x, node.y, radius, 0, Math.PI * 2);
      context.fillStyle = node.layer === 0 || node.layer === 3 ? cyan : '#0a1112';
      context.fill();
      context.strokeStyle = node.layer === 0 || node.layer === 3 ? chalk : '#9eafb1';
      context.lineWidth = 1;
      context.stroke();
    });

    context.fillStyle = '#8b999b';
    context.font = '10px IBM Plex Mono, monospace';
    ['INPUT', 'ENCODER', 'LATENT', 'OUTPUT'].forEach((label, index) => {
      context.textAlign = 'center';
      context.fillText(label, xPositions[index], height - 22);
    });
    context.restore();
  }

  function climateField(x, y) {
    const shiftX = pointer.active ? (pointer.x - .5) * .7 : 0;
    const shiftY = pointer.active ? (pointer.y - .5) * .45 : 0;
    const wave = Math.sin(x * 7 + shiftX + frame * .0015 + Math.sin(y * 4) * .45);
    const fold = Math.cos(y * 8 + shiftY + Math.cos(x * 5) * .6);
    const ridge = Math.exp(-((x - .67 - shiftX * .2) ** 2 + (y - .4 - shiftY * .2) ** 2) * 18);
    const basin = Math.exp(-((x - .28) ** 2 + (y - .72) ** 2) * 24);
    return wave * .62 + fold * .51 + ridge * .85 - basin * .64;
  }

  function interpolate(a, b, level) {
    const amount = (level - a.value) / (b.value - a.value || 1);
    return { x: a.x + (b.x - a.x) * amount, y: a.y + (b.y - a.y) * amount };
  }

  function drawClimate() {
    const columns = Math.max(28, Math.round(width / 18));
    const rows = Math.max(18, Math.round(height / 16));
    const values = Array.from({ length: rows + 1 }, (_, row) =>
      Array.from({ length: columns + 1 }, (_, column) => climateField(column / columns, row / rows))
    );
    const edgePairs = [
      [], [[3, 0]], [[0, 1]], [[3, 1]], [[1, 2]], [[3, 2], [0, 1]], [[0, 2]], [[3, 2]],
      [[2, 3]], [[0, 2]], [[0, 1], [2, 3]], [[1, 2]], [[1, 3]], [[0, 1]], [[3, 0]], []
    ];
    const levels = [];
    for (let level = -1.3; level <= 1.31; level += .22) levels.push(level);

    context.save();
    context.lineWidth = 1;
    for (const level of levels) {
      context.beginPath();
      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const x = column / columns * width;
          const y = row / rows * height;
          const cell = [
            { x, y, value: values[row][column] },
            { x: x + width / columns, y, value: values[row][column + 1] },
            { x: x + width / columns, y: y + height / rows, value: values[row + 1][column + 1] },
            { x, y: y + height / rows, value: values[row + 1][column] }
          ];
          const mask = cell.reduce((sum, point, index) => sum | (point.value >= level ? 1 << index : 0), 0);
          for (const [edgeA, edgeB] of edgePairs[mask]) {
            const pointA = interpolate(cell[edgeA], cell[(edgeA + 1) % 4], level);
            const pointB = interpolate(cell[edgeB], cell[(edgeB + 1) % 4], level);
            context.moveTo(pointA.x, pointA.y);
            context.lineTo(pointB.x, pointB.y);
          }
        }
      }
      context.strokeStyle = Math.abs(level) < .12 ? 'rgba(134, 231, 242, .78)' : 'rgba(207, 219, 220, .36)';
      context.lineWidth = Math.abs(level) < .12 ? 1.5 : .8;
      context.stroke();
    }

    const markerX = width * (.67 + (pointer.active ? (pointer.x - .5) * .08 : 0));
    const markerY = height * (.4 + (pointer.active ? (pointer.y - .5) * .08 : 0));
    const pulseRadius = 9 + (frame % 50) / 50 * 19;
    context.beginPath();
    context.arc(markerX, markerY, pulseRadius, 0, Math.PI * 2);
    context.strokeStyle = 'rgba(134, 231, 242, .56)';
    context.stroke();
    drawCrosshair(markerX, markerY, 4);
    context.fillStyle = chalk;
    context.font = '10px IBM Plex Mono, monospace';
    context.fillText('FIELD ANOMALY / SYNTHETIC', 20, 24);
    context.restore();
  }

  function render(timestamp = 0) {
    if (!width || !height) return;
    if (timestamp && timestamp - lastFrame < 33) {
      animation = window.requestAnimationFrame(render);
      return;
    }
    lastFrame = timestamp;
    drawGrid();
    if (mode === 'phase') drawPhase();
    else if (mode === 'network') drawNetwork();
    else drawClimate();
    modeLabel.textContent = labels[mode];
    canvas.setAttribute('aria-label', accessibleLabels[mode]);
    frame += motionQuery.matches ? 0 : 1;
    if (!motionQuery.matches) animation = window.requestAnimationFrame(render);
  }

  function selectMode(nextMode) {
    mode = nextMode;
    buttons.forEach(button => {
      const selected = button.dataset.observatoryMode === mode;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('active', selected);
    });
    window.cancelAnimationFrame(animation);
    render();
  }

  buttons.forEach(button => button.addEventListener('click', () => selectMode(button.dataset.observatoryMode)));
  stage.addEventListener('pointermove', event => {
    const bounds = stage.getBoundingClientRect();
    pointer = {
      x: (event.clientX - bounds.left) / bounds.width,
      y: (event.clientY - bounds.top) / bounds.height,
      active: true
    };
    if (motionQuery.matches) render();
  });
  stage.addEventListener('pointerleave', () => {
    pointer.active = false;
    if (motionQuery.matches) render();
  });
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') {
      const bounds = stage.getBoundingClientRect();
      pointer = { x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height, active: true };
      if (motionQuery.matches) render();
    }
  });
  motionQuery.addEventListener?.('change', () => {
    window.cancelAnimationFrame(animation);
    render();
  });
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);

  resize();
})();

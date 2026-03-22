(function(){
  const stamp = document.getElementById('stamp');
  const petalLayer = document.getElementById('petal-layer');
  const tree = document.getElementById('tree');
  const treeSvg = document.getElementById('treeSvg');
  const trunkImage = document.getElementById('trunkImage');
  const flowersGroup = document.getElementById('flowersGroup');
  const loveText = document.getElementById('love-text');
  let started = false;

  stamp.addEventListener('click', startSequence);

  function startSequence(){
    if(started) return;
    started = true;
    stamp.classList.add('used');
    loveText.textContent = 'Un pequeño sello... preparando la sorpresa 💛';

    // 1) lluvia de pétalos
    spawnPetals(42);

    // 2) hacer crecer lentamente el tronco (imagen)
    setTimeout(()=>{
      if(trunkImage) trunkImage.classList.add('grow-fill');
    }, 700);

    // 3) cuando termina de crecer el tronco, brotar flores
    setTimeout(()=>{
      loveText.textContent = 'Mira... un árbol que florece por ti.';
      bloomFlowers();
    }, 1700);
  }

  function spawnPetals(count){
    for(let i=0;i<count;i++){
      const p = document.createElement('div');
      p.className='petal';
      const startX = Math.random()*100; // percent
      const size = 8 + Math.random()*12; // px
      p.style.width = size+'px';
      p.style.height = size+'px';
      p.style.left = startX + '%';
      p.style.top = (-10 - Math.random()*10) + 'vh';
      const duration = 2500 + Math.random()*4500; // ms
      const delay = Math.random()*600; // ms
      p.style.animation = `fall ${duration}ms linear ${delay}ms forwards`;
      p.style.opacity = (0.85 + Math.random()*0.15).toString();
      petalLayer.appendChild(p);
      setTimeout(()=>{ p.remove(); }, duration + delay + 800);
    }
  }

  function bloomFlowers(){
    // expanded positions for more flowers, including top branches
    const positions = [
      // extra topmost yellow flowers
      {x:44,y:7},{x:56,y:7},{x:50,y:4},
      // topmost small tips (solo 5, quitando extremos)
      {x:38,y:12},{x:50,y:10},{x:62,y:12},{x:18,y:20},{x:80,y:20},
      // upper-mid branches
      {x:34,y:24},{x:46,y:22},{x:54,y:22},{x:66,y:26},{x:78,y:26},{x:22,y:28},{x:82,y:30},
      // left upper cluster
      {x:30,y:52},{x:24,y:44},{x:18,y:36},{x:34,y:36},{x:20,y:28},{x:28,y:34},
      // right upper cluster (adjusted inward)
      {x:70,y:52},{x:76,y:44},{x:78,y:36},{x:66,y:36},{x:76,y:28},{x:72,y:34},
      // center/upper branches
      {x:50,y:34},{x:46,y:28},{x:54,y:28},{x:58,y:40},{x:42,y:40},{x:50,y:20},
      // mid/lower blooms adjusted onto branches
      {x:44,y:52},{x:56,y:52},{x:36,y:46},{x:64,y:46},{x:28,y:48},{x:72,y:48},
      // extra fillers moved inward to sit on branches
      {x:72,y:56},{x:67,y:63},
      // girasol extra en la parte derecha (cerca del tronco, rama media)
      {x:66,y:58}
    ];

    // create SVG <image> elements positioned relative to SVG viewBox (360x240)
    const svgW = 360, svgH = 240;
    // Alternar girasoles en posiciones altas y medias para distribuirlos
    const sunflowerIdxs = [3, 5, 8, 12, 16, 20, 23, 27, 31, 35, positions.length-1]; // mantener el último como girasol
    positions.forEach((pos, idx)=>{
      setTimeout(()=>{
        // Solo flores amarillas en las 3 más altas
        const isTop3 = idx < 3;
        const useSun = isTop3 ? false : sunflowerIdxs.includes(idx);
        const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
        const hrefNS = 'http://www.w3.org/1999/xlink';
        img.setAttributeNS(hrefNS, 'href', useSun ? 'resources/g.png' : 'resources/f.png');
        const size = 28;
        const x = (pos.x/100) * svgW - size/2;
        const y = (pos.y/100) * svgH - size/2;
        img.setAttribute('x', x);
        img.setAttribute('y', y);
        img.setAttribute('width', size);
        img.setAttribute('height', size);
        img.setAttribute('class', 'flower-img sunflower');
        flowersGroup.appendChild(img);
        setTimeout(()=>{ img.classList.add('bloom'); }, 80 + idx*140);
      }, 500 + idx*220);
    });

    // final message after all blooms
    setTimeout(()=>{
      loveText.innerHTML = 'Cada flor es un motivo más para amarte. Te amo. 💛';
      // Mostrar la foto "mo" después de un pequeño delay
      setTimeout(()=>{
        const msgDiv = document.querySelector('.message');
        const moImg = document.createElement('img');
        moImg.src = 'resources/mo.jpeg';
        moImg.alt = 'Foto especial';
        moImg.style.display = 'block';
        moImg.style.margin = '32px auto 0';
        moImg.style.maxWidth = '220px';
        moImg.style.borderRadius = '18px';
        moImg.style.boxShadow = '0 6px 24px rgba(0,0,0,0.13)';
        msgDiv.appendChild(moImg);

        // Botón pequeño para ir a YouTube
        const ytBtn = document.createElement('a');
        ytBtn.href = 'https://youtu.be/zJo4kskE93k?si=uQqIp95EAu21AoNv';
        ytBtn.target = '_blank';
        ytBtn.rel = 'noopener noreferrer';
        ytBtn.textContent = '🌻 Escucha esta canción';
        ytBtn.style.display = 'inline-block';
        ytBtn.style.margin = '18px auto 0';
        ytBtn.style.padding = '8px 18px';
        ytBtn.style.background = '#ffe066';
        ytBtn.style.color = '#7A4B2A';
        ytBtn.style.fontWeight = 'bold';
        ytBtn.style.fontSize = '1rem';
        ytBtn.style.borderRadius = '16px';
        ytBtn.style.boxShadow = '0 2px 8px rgba(0,0,0,0.10)';
        ytBtn.style.textDecoration = 'none';
        ytBtn.style.transition = 'background 0.2s';
        ytBtn.onmouseover = ()=>{ ytBtn.style.background = '#ffd23f'; };
        ytBtn.onmouseout = ()=>{ ytBtn.style.background = '#ffe066'; };
        msgDiv.appendChild(ytBtn);
      }, 1800);
    }, 220 + positions.length*140 + 400);
  }

})();

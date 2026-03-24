const STEPS = 24;

const INSTRUMENTS = [
  ['kick',    'Bombo',      'drums'],
  ['snare',   'Caja',       'drums'],
  ['tom',     'Tom',        'drums'],
  ['hihat',   'H.Hat',      'cymbals'],
  ['openhat', 'H.Hat Ab.',  'cymbals'],
  ['ride',    'Ride',       'cymbals'],
  ['clap',    'Palmada',    'fx'],
  ['snap',    'Snap',       'fx'],
  ['cowbell', 'Cowbell',    'fx'],
];

//#region Ejemplos
// Ejemplos para ver el programa
const p24 = arr => [...arr, 0,0,0,0,0,0,0,0];

const presets = {
  techno: {
    kick:    p24([1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]),
    snare:   p24([0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0]),
    tom:     p24([0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0]),
    hihat:   p24([0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]),
    openhat: p24([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]),
    ride:    new Array(STEPS).fill(0),
    clap:    p24([0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0]),
    snap:    new Array(STEPS).fill(0),
    cowbell: p24([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1]),
  },
  house: {
    kick:    p24([1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]),
    snare:   p24([0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0]),
    tom:     p24([0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0]),
    hihat:   p24([0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]),
    openhat: p24([0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1]),
    ride:    p24([1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0]),
    clap:    p24([0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0]),
    snap:    new Array(STEPS).fill(0),
    cowbell: new Array(STEPS).fill(0),
  },
  trap: {
    kick:    p24([1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0]),
    snare:   p24([0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0]),
    tom:     new Array(STEPS).fill(0),
    hihat:   p24([1,0,1,0,1,0,1,0,1,1,0,1,0,1,1,1]),
    openhat: p24([0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0]),
    ride:    new Array(STEPS).fill(0),
    clap:    p24([0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0]),
    snap:    p24([0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0]),
    cowbell: new Array(STEPS).fill(0),
  },
  breakbeat: {
    kick:    p24([1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0]),
    snare:   p24([0,0,0,0,1,0,0,0,0,1,0,0,1,0,0,0]),
    tom:     p24([0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1]),
    hihat:   p24([1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0]),
    openhat: p24([0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0]),
    ride:    new Array(STEPS).fill(0),
    clap:    new Array(STEPS).fill(0),
    snap:    new Array(STEPS).fill(0),
    cowbell: p24([0,0,1,0,0,0,1,0,0,0,0,0,1,0,0,0]),
  },
  minimal: {
    kick:    p24([1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0]),
    snare:   p24([0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0]),
    tom:     new Array(STEPS).fill(0),
    hihat:   p24([0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1]),
    openhat: new Array(STEPS).fill(0),
    ride:    new Array(STEPS).fill(0),
    clap:    p24([0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0]),
    snap:    new Array(STEPS).fill(0),
    cowbell: new Array(STEPS).fill(0),
  },
};
//#endregion

/* FUNCION 
  Como suena cada sonido disponible
*/
function synth(ctx, inst, t) {
  const now = t ?? ctx.currentTime
  const out = ctx.destination

  const ramp = (g, v0, v1, d) => { 
    g.gain.setValueAtTime(v0,now)
    g.gain.exponentialRampToValueAtTime(v1,now+d)
  }

  const noise = d => {
    const b = ctx.createBuffer(1, ctx.sampleRate*d, ctx.sampleRate)
    const arr = b.getChannelData(0)
    for(let i=0;i<arr.length;i++) arr[i]=Math.random()*2-1
    const s=ctx.createBufferSource(); s.buffer=b; return s
  };

  switch(inst){
    case 'kick': {
      const o=ctx.createOscillator(),g=ctx.createGain()
      o.connect(g)
      g.connect(out)
      o.frequency.setValueAtTime(60,now)
      o.frequency.exponentialRampToValueAtTime(0.01,now+0.5)
      ramp(g,1,0.01,0.5);
      o.start(now);o.stop(now+0.5)
      break
    }
    case 'snare': {
      const s=noise(0.2),g=ctx.createGain()
      s.connect(g)
      g.connect(out)
      ramp(g,0.3,0.01,0.2);s.start(now)
      break
    }
    case 'tom': {
      const o=ctx.createOscillator(),g=ctx.createGain()
      o.connect(g);g.connect(out)
      o.frequency.setValueAtTime(180,now)
      o.frequency.exponentialRampToValueAtTime(40,now+0.3)
      ramp(g,0.8,0.01,0.35)
      o.start(now)
      o.stop(now+0.35)
      break
    }
    case 'hihat': {
      const s=noise(0.05),f=ctx.createBiquadFilter(),g=ctx.createGain();
      f.type='highpass'
      f.frequency.value=8000;s.connect(f)
      f.connect(g)
      g.connect(out)
      ramp(g,0.12,0.01,0.05)
      s.start(now)
      break
    }
    case 'openhat': {
      const s=noise(0.3),f=ctx.createBiquadFilter(),g=ctx.createGain()
      f.type='highpass'
      f.frequency.value=8000;s.connect(f)
      f.connect(g)
      g.connect(out)
      ramp(g,0.12,0.01,0.3)
      s.start(now)
      break
    }
    case 'ride': {
      const s=noise(0.4),f=ctx.createBiquadFilter(),g=ctx.createGain()
      f.type='bandpass'
      f.frequency.value=6000;f.Q.value=0.5
      s.connect(f)
      f.connect(g)
      g.connect(out)
      ramp(g,0.08,0.01,0.4)
      s.start(now)
      const o=ctx.createOscillator(),og=ctx.createGain()
      o.type='sine'
      o.frequency.value=3000
      o.connect(og)
      og.connect(out)
      ramp(og,0.06,0.001,0.35);o.start(now)
      o.stop(now+0.4)
      break
    }
    case 'clap': {
      const s=noise(0.1),g=ctx.createGain()
      s.connect(g)
      g.connect(out)
      ramp(g,0.22,0.01,0.1)
      s.start(now)
      break
    }
    case 'snap': {
      const s=noise(0.04),f=ctx.createBiquadFilter(),g=ctx.createGain();
      f.type='bandpass'
      f.frequency.value=1800
      f.Q.value=1.5
      s.connect(f)
      f.connect(g)
      g.connect(out)
      ramp(g,0.5,0.01,0.04)
      s.start(now)
      break
    }
    case 'cowbell': {
      [[562,.15],[845,.1]].forEach(([freq,vol])=>{
        const o=ctx.createOscillator(),g=ctx.createGain();
        o.type='square'
        o.frequency.value=freq
        o.connect(g)
        g.connect(out)
        ramp(g,vol,0.001,0.5)
        o.start(now)
        o.stop(now+0.55)
      })
      break
    }

  }
}

/* El ESTADO de la aplicacion */
let audioCtx=null, isPlaying=false, currentStep=0, intervalId=null;
let pattern={};
INSTRUMENTS.forEach(([id])=>{ pattern[id]=new Array(STEPS).fill(0); });

/*
 Funciones para construir el grid para crear el ritmo
*/
//#region Grid
function buildStepLabels(){
  const cont = document.getElementById('stepLabels')
  cont.innerHTML=''
  const spacer = document.createElement('div'); cont.appendChild(spacer)

  for(let i=0; i<STEPS; i++) {
    const d = document.createElement('div');
    d.className='step-lbl'+(i%8===0?' bar-start':'');
    d.textContent=i+1;
    cont.appendChild(d);
  }
}

function buildGrid(){
  const seq = document.getElementById('sequencer');
  seq.innerHTML='';
  let lastGroup = null;

  INSTRUMENTS.forEach(([id,label,group])=>{
    if(lastGroup && group !== lastGroup) {
      const sep = document.createElement('div'); 
      sep.className = 'group-sep'; 
      seq.appendChild(sep);
    }

    lastGroup = group;
    const track = document.createElement('div');
    track.className = 'track';
    const lbl = document.createElement('div'); 
    lbl.className='track-lbl'; 
    lbl.textContent=label;
    track.appendChild(lbl);

    for(let i = 0; i<STEPS; i++){
      const s = document.createElement('div');
      s.className = 'step'; 
      s.dataset.instrument=id; 
      s.dataset.step=i;

      s.addEventListener('click', e =>{
        const inst=e.target.dataset.instrument, step=+e.target.dataset.step;
        pattern[inst][step]^=1; 
        e.target.classList.toggle('active');
      });

      track.appendChild(s);
    }
    seq.appendChild(track);
  });
}

function updateGrid(){
  INSTRUMENTS.forEach(([id]) => {
    pattern[id].forEach((v,i) => {
      const el = document.querySelector(`[data-instrument="${id}"][data-step="${i}"]`);
      if(el) el.classList.toggle('active',!!v);
    });
  });
}
//#endregion

// El tick
function tick(){
  document.querySelectorAll('.step').forEach(el=>el.classList.remove('playing'));
  INSTRUMENTS.forEach(([id])=>{
    const el = document.querySelector(`[data-instrument="${id}"][data-step="${currentStep}"]`);
    if(el) { 
      el.classList.add('playing'); 
      if(pattern[id][currentStep]) synth(audioCtx,id); 
    }
  })

  currentStep=(currentStep+1)%STEPS;
}

// Funciones varias de musica tipica
//#region Funciones
function play(){
  if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  if(isPlaying){ pause(); return; }

  isPlaying = true;
  const tempo =+ document.getElementById('tempoSlider').value;
  document.getElementById('led').classList.add('on');
  document.querySelector('#playBtn span').textContent='Pausar';
  tick(); 
  intervalId = setInterval(tick,(60/tempo/4)*1000);
}

function pause(){
  isPlaying = false; 
  clearInterval(intervalId);
  document.getElementById('led').classList.remove('on');
  document.querySelector('#playBtn span').textContent='Play';
}

function stop() { 
  pause(); 
  currentStep = 0; 
  document.querySelectorAll('.step').forEach(el=>el.classList.remove('playing')); 
}

function clear(){ 
  INSTRUMENTS.forEach(([id]) => pattern[id].fill(0)); 
  updateGrid(); 
}
//#endregion

// ── Download ─────────────────────────────────────────────────────────────────
function encodeWAV(samples,sr){
  const buf = new ArrayBuffer(44+samples.length*2), v=new DataView(buf);
  const ws = (o,s) => { for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i)); }

  ws(0,'RIFF');
  v.setUint32(4,36+samples.length*2,true);
  ws(8,'WAVE');
  ws(12,'fmt ');
  v.setUint32(16,16,true);
  v.setUint16(20,1,true);
  v.setUint16(22,1,true);
  v.setUint32(24,sr,true);
  v.setUint32(28,sr*2,true);
  v.setUint16(32,2,true);
  v.setUint16(34,16,true);
  ws(36,'data');
  v.setUint32(40,samples.length*2,true);
  let o=44; 
  for(let i = 0; i<samples.length; i++) { 
    const s = Math.max(-1,Math.min(1,samples[i]));
    v.setInt16(o,s<0?s*0x8000:s*0x7FFF,true);
    o+=2;
  }

  return buf;
}

async function downloadBeat(){
  const btn = document.getElementById('downloadBtn');
  btn.disabled = true; 
  btn.querySelector('span').textContent='Procesando...';

  try {
    const tempo =+ document.getElementById('tempoSlider').value;
    const stepDur = 60/tempo/4, sr=44100;
    const offCtx = new OfflineAudioContext(1,Math.ceil(sr*(stepDur*STEPS+0.8)),sr);
    INSTRUMENTS.forEach(([id])=>{ pattern[id].forEach((v,i) => { if(v) synth(offCtx,id,i*stepDur); }); });
    const rendered = await offCtx.startRendering();
    const wavBuf = encodeWAV(rendered.getChannelData(0),sr);
    const blob = new Blob([wavBuf],{type:'audio/wav'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); 
    a.href=url; 
    a.download='rhy-machine-beat.wav'; 
    a.click();
    URL.revokeObjectURL(url);
    showToast('Descargado como rhy-beat.wav ✓','success');
  }
  catch(e) { showToast('Error al exportar.','error'); }
  finally { 
    btn.disabled=false; 
    btn.querySelector('span').textContent='Descargar'; 
  }
}

// Ventana emergente
function showToast(msg,type ='info'){
  const el=document.getElementById('toast');
  el.textContent=msg; el.className=`toast show ${type}`;
  setTimeout(()=>el.classList.remove('show'),3000);
}

// Eventos
document.getElementById('playBtn').addEventListener('click', play);
document.getElementById('stopBtn').addEventListener('click', stop);
document.getElementById('clearBtn').addEventListener('click', clear);
document.getElementById('downloadBtn').addEventListener('click', downloadBeat);


document.getElementById('tempoSlider').addEventListener('input', e => {
  document.getElementById('tempoVal').textContent=`${e.target.value} BPM`
  if(isPlaying){ pause(); play(); }
})

document.querySelectorAll('.preset-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const p=presets[btn.dataset.preset];
    if(p){pattern=JSON.parse(JSON.stringify(p));updateGrid();showToast(`Preset: ${btn.dataset.preset}`,'success');}
  })
})

document.querySelectorAll('.idea-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{document.getElementById('beatInput').value=btn.dataset.idea;generateBeat();});
});

// ── Init ─────────────────────────────────────────────────────────────────────
buildStepLabels();
buildGrid();
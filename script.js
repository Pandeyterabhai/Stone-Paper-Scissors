 const ICONS = {
    stone: `<path d="M10 40 Q8 26 24 20 Q34 12 46 18 Q58 22 56 36 Q58 48 46 50 L18 50 Q10 48 10 40 Z" fill="#8a93a0"/>
            <path d="M18 26 Q28 22 38 24" stroke="#6c7480" stroke-width="2" fill="none" opacity="0.6"/>
            <path d="M16 36 Q26 34 34 37" stroke="#6c7480" stroke-width="2" fill="none" opacity="0.5"/>
            <path d="M24 44 Q34 43 42 45" stroke="#9aa2ad" stroke-width="2" fill="none" opacity="0.5"/>`,
    paper: `<path d="M14 8 H42 L50 16 V56 H14 Z" fill="#f0e6d2" stroke="#c9bb9c" stroke-width="1.5"/>
            <path d="M42 8 V16 H50 Z" fill="#ded1b6"/>
            <line x1="20" y1="26" x2="44" y2="26" stroke="#c9bb9c" stroke-width="1.5"/>
            <line x1="20" y1="34" x2="44" y2="34" stroke="#c9bb9c" stroke-width="1.5"/>
            <line x1="20" y1="42" x2="38" y2="42" stroke="#c9bb9c" stroke-width="1.5"/>`,
    scissors: `<circle cx="16" cy="46" r="7" fill="none" stroke="#e3bd44" stroke-width="3.5"/>
            <circle cx="16" cy="18" r="7" fill="none" stroke="#e3bd44" stroke-width="3.5"/>
            <path d="M22 22 L52 50" stroke="#e3bd44" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M22 42 L52 14" stroke="#e3bd44" stroke-width="3.5" stroke-linecap="round"/>`
  };

  const BEATS = { stone: 'scissors', paper: 'stone', scissors: 'paper' };
  const NAMES = { stone: 'Stone', paper: 'Paper', scissors: 'Scissors' };

  let score = { you: 0, cpu: 0, tie: 0 };
  let playing = false;

  const arena = document.getElementById('arena');
  const fighterYou = document.getElementById('fighterYou');
  const fighterCpu = document.getElementById('fighterCpu');
  const iconYou = document.getElementById('iconYou');
  const iconCpu = document.getElementById('iconCpu');
  const resultLine = document.getElementById('resultLine');
  const choicesEl = document.getElementById('choices');
  const replayBtn = document.getElementById('replayBtn');

  function renderTally(){
    fillTally('tallyYou', score.you, 'you');
    fillTally('tallyTie', score.tie, 'tie');
    fillTally('tallyCpu', score.cpu, '');
  }
  function fillTally(id, count, cls){
    const el = document.getElementById(id);
    el.innerHTML = '';
    for(let i=0;i<count;i++){
      const m = document.createElement('div');
      m.className = 'tally-mark' + (cls ? ' ' + cls : '');
      el.appendChild(m);
    }
  }

  function setButtonsEnabled(enabled){
    choicesEl.querySelectorAll('.choice-btn').forEach(b => b.disabled = !enabled);
  }

  function play(choice){
    if(playing) return;
    playing = true;
    setButtonsEnabled(false);
    replayBtn.style.display = 'none';

    const cpuChoice = ['stone','paper','scissors'][Math.floor(Math.random()*3)];

    // reset visual state
    fighterYou.classList.remove('winner','loser');
    fighterCpu.classList.remove('winner','loser');
    arena.classList.remove('playing','shake');
    resultLine.className = 'result-line';
    resultLine.textContent = 'Shaking hands\u2026';

    iconYou.innerHTML = ICONS[choice];
    iconCpu.innerHTML = ICONS[cpuChoice];

    void arena.offsetWidth; // restart animation
    arena.classList.add('playing');

    setTimeout(() => {
      arena.classList.add('shake');
      let outcome;
      if(choice === cpuChoice){
        outcome = 'tie';
        score.tie++;
        resultLine.textContent = `Both played ${NAMES[choice]}. A tie.`;
        resultLine.classList.add('tie');
      } else if(BEATS[choice] === cpuChoice){
        outcome = 'win';
        score.you++;
        fighterYou.classList.add('winner');
        fighterCpu.classList.add('loser');
        resultLine.textContent = `${NAMES[choice]} beats ${NAMES[cpuChoice]}. You win.`;
        resultLine.classList.add('win');
      } else {
        outcome = 'lose';
        score.cpu++;
        fighterCpu.classList.add('winner');
        fighterYou.classList.add('loser');
        resultLine.textContent = `${NAMES[cpuChoice]} beats ${NAMES[choice]}. Table wins.`;
      }
      renderTally();
      replayBtn.style.display = 'inline-block';
      playing = false;
    }, 520);
  }

  choicesEl.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => play(btn.dataset.choice));
  });

  replayBtn.addEventListener('click', () => {
    setButtonsEnabled(true);
    resultLine.textContent = 'Make your move.';
    resultLine.className = 'result-line';
    fighterYou.classList.remove('winner','loser');
    fighterCpu.classList.remove('winner','loser');
    arena.classList.remove('playing','shake');
    replayBtn.style.display = 'none';
  });

  renderTally();
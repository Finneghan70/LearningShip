const state = {
  words: [],
  step: "intro"
};

function renderWords() {
  const w = document.getElementById("words");
  if (!state.words.length) { w.innerHTML = ""; return; }
  w.innerHTML = "<strong>Words collected:</strong> " +
    state.words.map(x => `<span class="word">${x}</span>`).join("");
}

function setText(html) {
  document.getElementById("text").innerHTML = html;
}

function setChoices(options) {
  const c = document.getElementById("choices");
  c.innerHTML = "";
  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt.label;
    btn.onclick = opt.onClick;
    c.appendChild(btn);
  });
}

function addWord(w) {
  if (!state.words.includes(w)) state.words.push(w);
  renderWords();
}

/* FLOW */

function intro() {
  setText(`
    <p>You are new recruits on <strong>The Learning Ship</strong>. A friendly AI orb, <strong>LUMEN</strong>, floats forward.</p>
    <p>"Welcome, crew. To join us, you must complete four stages. Each stage earns you a word. Collect all four to unlock the final phrase."</p>
    <p>Crew Lens #1: <em>We look for evidence, not assumptions.</em></p>
  `);
  setChoices([
    { label: "Begin Stage 1", onClick: s1_l1 }
  ]);
}

/* STAGE 1 */

function s1_l1() {
  setText(`
    <p><strong>Stage 1 – Belonging & Support</strong></p>
    <p>LUMEN: "Which piece of evidence is strongest?"</p>
    <p>A. "Jordan is lazy."<br>
       B. "Jordan reread the instructions three times and still looked confused."<br>
       C. "Jordan never listens."<br>
       D. "Jordan is bad at math."</p>
  `);
  setChoices([
    { label: "A", onClick: () => wrong("That’s a label, not observable evidence.", s1_l1) },
    { label: "B", onClick: s1_l1_right },
    { label: "C", onClick: () => wrong("That’s a label, not observable evidence.", s1_l1) },
    { label: "D", onClick: () => wrong("That’s a label, not observable evidence.", s1_l1) }
  ]);
}

function s1_l1_right() {
  setText(`<p>LUMEN: "Correct. You chose observable evidence."</p>`);
  setChoices([{ label: "Continue", onClick: s1_l2 }]);
}

function s1_l2() {
  setText(`
    <p>LUMEN: "Based on that evidence, what does Jordan need?"</p>
    <p>A. More motivation<br>
       B. Clearer instructions<br>
       C. A punishment<br>
       D. A harder task</p>
  `);
  setChoices([
    { label: "A", onClick: () => wrong("Needs come from evidence, not opinions.", s1_l2) },
    { label: "B", onClick: s1_l2_right },
    { label: "C", onClick: () => wrong("Needs come from evidence, not opinions.", s1_l2) },
    { label: "D", onClick: () => wrong("Needs come from evidence, not opinions.", s1_l2) }
  ]);
}

function s1_l2_right() {
  setText(`<p>LUMEN: "Yes—confusion means the need is clarity."</p>`);
  setChoices([{ label: "Continue", onClick: s1_l3 }]);
}

function s1_l3() {
  setText(`
    <p>LUMEN: "Which support meets the need fairly?"</p>
    <p>A. Give Jordan extra homework<br>
       B. Give Jordan a clearer model/example<br>
       C. Tell Jordan to 'try harder'<br>
       D. Move Jordan to another group</p>
  `);
  setChoices([
    { label: "A", onClick: () => wrong("That doesn’t match the need.", s1_l3) },
    { label: "B", onClick: s1_l3_right },
    { label: "C", onClick: () => wrong("That doesn’t match the need.", s1_l3) },
    { label: "D", onClick: () => wrong("That doesn’t match the need.", s1_l3) }
  ]);
}

function s1_l3_right() {
  addWord("FAIR");
  setText(`<p>LUMEN: "You matched support to need. That’s fairness."</p><p>You earned the word: <strong>FAIR</strong>.</p>`);
  setChoices([{ label: "On to Stage 2", onClick: s2_intro }]);
}

/* STAGE 2 */

function s2_intro() {
  setText(`
    <p><strong>Stage 2 – Strategies & Perfectionism</strong></p>
    <p>LUMEN: "Crew Lens #2: We try strategies, not perfection."</p>
  `);
  setChoices([{ label: "Begin Stage 2", onClick: s2_l1 }]);
}

function s2_l1() {
  setText(`
    <p>LUMEN: "Which is real evidence?"</p>
    <p>A. "Ava is dramatic."<br>
       B. "Ava erased her work five times and sighed loudly."<br>
       C. "Ava always overreacts."<br>
       D. "Ava is a perfectionist."</p>
  `);
  setChoices([
    { label: "A", onClick: () => wrong("That’s a label, not evidence.", s2_l1) },
    { label: "B", onClick: s2_l1_right },
    { label: "C", onClick: () => wrong("That’s a label, not evidence.", s2_l1) },
    { label: "D", onClick: () => wrong("That’s a label, not evidence.", s2_l1) }
  ]);
}

function s2_l1_right() {
  setText(`<p>LUMEN: "Correct—observable actions."</p>`);
  setChoices([{ label: "Continue", onClick: s2_l2 }]);
}

function s2_l2() {
  setText(`
    <p>LUMEN: "What does Ava need?"</p>
    <p>A. A perfect example<br>
       B. Permission to make a messy first draft<br>
       C. A harder assignment<br>
       D. A warning</p>
  `);
  setChoices([
    { label: "A", onClick: () => wrong("Think about what helps someone stuck erasing.", s2_l2) },
    { label: "B", onClick: s2_l2_right },
    { label: "C", onClick: () => wrong("Think about what helps someone stuck erasing.", s2_l2) },
    { label: "D", onClick: () => wrong("Think about what helps someone stuck erasing.", s2_l2) }
  ]);
}

function s2_l2_right() {
  setText(`<p>LUMEN: "Exactly—safety to try."</p>`);
  setChoices([{ label: "Continue", onClick: s2_l3 }]);
}

function s2_l3() {
  setText(`
    <p>LUMEN: "What is the best first strategy?"</p>
    <p>A. Start over again<br>
       B. Make a messy first draft<br>
       C. Skip the task<br>
       D. Copy someone else</p>
  `);
  setChoices([
    { label: "A", onClick: () => wrong("That keeps the perfection loop going.", s2_l3) },
    { label: "B", onClick: s2_l3_right },
    { label: "C", onClick: () => wrong("That doesn’t help learning.", s2_l3) },
    { label: "D", onClick: () => wrong("That doesn’t help learning.", s2_l3) }
  ]);
}

function s2_l3_right() {
  addWord("IS");
  setText(`<p>LUMEN: "You unlocked two tools: a model and 'good enough' criteria."</p><p>You earned the word: <strong>IS</strong>.</p>`);
  setChoices([{ label: "On to Stage 3", onClick: s3_intro }]);
}

/* STAGE 3 */

function s3_intro() {
  setText(`
    <p><strong>Stage 3 – Clarity & Self-Advocacy</strong></p>
    <p>LUMEN: "Crew Lens #3: We ask for clarity, not perfection."</p>
  `);
  setChoices([{ label: "Begin Stage 3", onClick: s3_l1 }]);
}

function s3_l1() {
  setText(`
    <p>LUMEN: "Which clue is a false clue?"</p>
    <p>A. "Sam asked many questions."<br>
       B. "Sam said, 'I don’t understand step 2.'"<br>
       C. "Sam looked at the example twice."<br>
       D. "Sam checked in with the teacher."</p>
  `);
  setChoices([
    { label: "A", onClick: s3_l1_right },
    { label: "B", onClick: () => wrong("That’s real evidence of confusion.", s3_l1) },
    { label: "C", onClick: () => wrong("That’s real evidence of seeking help.", s3_l1) },
    { label: "D", onClick: () => wrong("That’s real evidence of seeking help.", s3_l1) }
  ]);
}

function s3_l1_right() {
  setText(`<p>LUMEN: "Many questions alone don’t prove misbehavior. Good catch."</p>`);
  setChoices([{ label: "Continue", onClick: s3_l2 }]);
}

function s3_l2() {
  setText(`
    <p>LUMEN: "What does Sam need?"</p>
    <p>A. A consequence<br>
       B. More clarity and structure<br>
       C. To stop asking questions<br>
       D. To work alone</p>
  `);
  setChoices([
    { label: "A", onClick: () => wrong("Confusion usually needs clarity, not punishment.", s3_l2) },
    { label: "B", onClick: s3_l2_right },
    { label: "C", onClick: () => wrong("Questions can be a sign of trying.", s3_l2) },
    { label: "D", onClick: () => wrong("That doesn’t address the confusion.", s3_l2) }
  ]);
}

function s3_l2_right() {
  setText(`<p>LUMEN: "Yes—clarity and structure."</p>`);
  setChoices([{ label: "Continue", onClick: s3_l3 }]);
}

function s3_l3() {
  setText(`
    <p>LUMEN: "Which support meets Sam’s need?"</p>
    <p>A. A worked example<br>
       B. A lecture about independence<br>
       C. A harder task<br>
       D. A timer</p>
  `);
  setChoices([
    { label: "A", onClick: s3_l3_right },
    { label: "B", onClick: () => wrong("That doesn’t add clarity.", s3_l3) },
    { label: "C", onClick: () => wrong("That doesn’t add clarity.", s3_l3) },
    { label: "D", onClick: () => wrong("That doesn’t add clarity.", s3_l3) }
  ]);
}

function s3_l3_right() {
  setText(`
    <p>LUMEN: "Structure helps learners move forward."</p>
    <p>Now, put the self-advocacy steps in order:</p>
    <ol>
      <li>State your need</li>
      <li>Give evidence</li>
      <li>Ask for a support</li>
      <li>Say thank you</li>
    </ol>
    <p>Type the correct order (e.g., 2-1-3-4) in the box and press Submit.</p>
    <input id="orderInput" placeholder="2-1-3-4">
  `);
  const c = document.getElementById("choices");
  c.innerHTML = "";
  const btn = document.createElement("button");
  btn.textContent = "Submit";
  btn.onclick = () => {
    const val = document.getElementById("orderInput").value.trim();
    if (val === "2-1-3-4") {
      addWord("NOT");
      setText(`<p>LUMEN: "You’ve mastered self-advocacy."</p><p>You earned the word: <strong>NOT</strong>.</p>`);
      setChoices([{ label: "On to Stage 4", onClick: s4_intro }]);
    } else {
      setText(`<p>LUMEN: "That’s not quite right. Hint: evidence comes before stating your need."</p>`);
      setChoices([{ label: "Try again", onClick: s3_l3 }]);
    }
  };
  c.appendChild(btn);
}

/* STAGE 4 */

function s4_intro() {
  setText(`
    <p><strong>Stage 4 – Transfer Task</strong></p>
    <p>LUMEN: "Crew Lens #4: We use evidence to help others."</p>
    <p>You’ll build a case for a learner named Kai.</p>
  `);
  setChoices([{ label: "Begin Stage 4", onClick: s4_l1 }]);
}

function s4_l1() {
  setText(`
    <p>LUMEN: "Discuss or imagine a set that includes:</p>
    <ul>
      <li>3 strong evidence</li>
      <li>1 weak evidence</li>
      <li>1 false-positive label</li>
    </ul>
    <p>Example of a good set:</p>
    <ul>
      <li>Strong: "Kai reread the question twice", "Kai asked for step 2 again", "Kai copied the example incorrectly"</li>
      <li>Weak: "Kai looked tired"</li>
      <li>False-positive: "Kai is lazy"</li>
    </ul>
    <p>Once you’ve built a set, continue.</p>
  `);
  setChoices([{ label: "We built a good set", onClick: s4_l2 }]);
}

function s4_l2() {
  setText(`
    <p>LUMEN: "Now another team (or you, checking yourself) must identify Kai’s need and a fair support."</p>
    <p>When you’re satisfied with your reasoning, continue.</p>
  `);
  addWord("EQUAL");
  setChoices([{ label: "Continue to final lock", onClick: finalLock }]);
}

/* FINAL LOCK */

function finalLock() {
  renderWords();
  setText(`
    <p>You have collected these words: <strong>${state.words.join(" / ")}</strong></p>
    <p>LUMEN: "What does the phrase <strong>FAIR IS NOT EQUAL</strong> mean?"</p>
    <p>A. Everyone gets the same.<br>
       B. Fair means each learner gets what they need.<br>
       C. Fair means no supports.<br>
       D. Fair means equal work.</p>
  `);
  setChoices([
    { label: "A", onClick: () => wrong("Think about supports and needs, not sameness.", finalLock) },
    { label: "B", onClick: finalWin },
    { label: "C", onClick: () => wrong("Supports are part of fairness.", finalLock) },
    { label: "D", onClick: () => wrong("Equal work is not always fair.", finalLock) }
  ]);
}

function finalWin() {
  setText(`
    <p>LUMEN: "You’ve completed the Onboarding Gauntlet.</p>
    <p>You understand:</p>
    <ul>
      <li>Evidence vs labels</li>
      <li>Needs vs assumptions</li>
      <li>Fair supports</li>
      <li>Strategies and self-advocacy</li>
    </ul>
    <p>You are now official members of <strong>The Learning Ship Crew</strong>."</p>
    <p><strong>THE END</strong></p>
  `);
  setChoices([{ label: "Play again", onClick: () => { state.words = []; renderWords(); intro(); } }]);
}

/* Utility */

function wrong(msg, retryFn) {
  setText(`<p>LUMEN: "${msg}"</p>`);
  setChoices([{ label: "Try again", onClick: retryFn }]);
}

/* Start game */
renderWords();
intro();
import { Question, SubjectId } from '../../types';
import { getTopicKnowledge, getTopicsForSubject } from '../topicKnowledge';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffleOptions(question: Question): Question {
  const paired = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctAnswerIndex
  }));
  for (let i = paired.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [paired[i], paired[j]] = [paired[j], paired[i]];
  }
  return {
    ...question,
    options: paired.map((p) => p.text),
    correctAnswerIndex: paired.findIndex((p) => p.isCorrect)
  };
}

function uniqueDistractors(correct: string, candidates: string[]): { options: string[]; correctIndex: number } {
  const seen = new Set<string>([correct]);
  const distractors: string[] = [];
  for (const c of candidates) {
    if (!seen.has(c)) {
      seen.add(c);
      distractors.push(c);
    }
    if (distractors.length === 3) break;
  }
  while (distractors.length < 3) {
    distractors.push(`${distractors.length + 2} (Alternative value)`);
  }
  return {
    options: [correct, ...distractors],
    correctIndex: 0
  };
}

// =========================================================
// DYNAMIC STEM & LANGUAGE PARAMETRIC GENERATORS
// =========================================================

function genMathsDynamic(topic: string, seqNum: number): Question | null {
  if (topic.includes('Number, Surds')) {
    const mode = seqNum % 3;
    if (mode === 0) {
      const p = pick([2, 3, 5, 7]);
      const k = randInt(2, 6);
      const m = randInt(1, k - 1);
      const big = k * k * p;
      const small = m * m * p;
      const ans = `${k - m}√${p}`;
      const { options } = uniqueDistractors(ans, [
        `${k + m}√${p}`,
        `√${big - small}`,
        `${k * m}√${p}`,
        `${k}√${p}`
      ]);
      return {
        id: `dyn-m-surd-${seqNum}`,
        subjectId: 'maths',
        topic,
        paper: 'Paper 5 (Non-Calc)',
        question: `Simplify √${big} − √${small} in the form a√${p}.`,
        options,
        correctAnswerIndex: 0,
        explanation: `√${big} = √(${k * k}×${p}) = ${k}√${p}. √${small} = √(${m * m}×${p}) = ${m}√${p}. Subtracting gives (${k} − ${m})√${p} = ${ans}.`,
        markSchemeKeywords: [`√${big} = ${k}√${p}`, `√${small} = ${m}√${p}`, ans],
        difficulty: 'Standard'
      };
    } else if (mode === 1) {
      const base = pick([2, 3, 4, 5]);
      const rootDen = pick([2, 3]);
      const val = Math.pow(base, rootDen);
      const numPow = pick([2, 3, 4]);
      const denom = Math.pow(base, numPow);
      const ans = `1/${denom}`;
      const { options } = uniqueDistractors(ans, [
        `-${denom}`,
        `${denom}`,
        `1/${val}`,
        `${base}/${denom}`
      ]);
      return {
        id: `dyn-m-ind-${seqNum}`,
        subjectId: 'maths',
        topic,
        paper: 'Paper 5 (Non-Calc)',
        question: `Evaluate ${val}^(−${numPow}/${rootDen}) as an exact fraction.`,
        options,
        correctAnswerIndex: 0,
        explanation: `Negative index means reciprocal: 1 / (${val}^(${numPow}/${rootDen})). Take the ${rootDen === 2 ? 'square' : 'cube'} root of ${val} = ${base}, then raise to power ${numPow}: ${base}^${numPow} = ${denom}. Answer = 1/${denom}.`,
        markSchemeKeywords: [`root = ${base}`, `power ${numPow}`, `reciprocal 1/${denom}`],
        difficulty: 'Challenging (Grade 8-9)'
      };
    } else {
      const x = randInt(12, 48);
      const d = x / 2;
      const ans = `${(d - 0.05).toFixed(2)} ≤ y < ${(d + 0.05).toFixed(2)}`;
      const { options } = uniqueDistractors(ans, [
        `${(d - 0.05).toFixed(2)} ≤ y ≤ ${(d + 0.05).toFixed(2)}`,
        `${(d - 0.5).toFixed(1)} ≤ y < ${(d + 0.5).toFixed(1)}`,
        `${(d - 0.05).toFixed(2)} < y ≤ ${(d + 0.05).toFixed(2)}`,
        `${d.toFixed(1)} ≤ y < ${(d + 0.1).toFixed(1)}`
      ]);
      return {
        id: `dyn-m-bnd-${seqNum}`,
        subjectId: 'maths',
        topic,
        paper: 'Paper 4 (Calc)',
        question: `A length y is rounded to 1 decimal place as ${d.toFixed(1)} cm. State its exact error interval.`,
        options,
        correctAnswerIndex: 0,
        explanation: `To 1 d.p. (unit 0.1), half-unit is ±0.05. The lower bound is inclusive (≤) and upper bound is strict (<): ${ans}.`,
        markSchemeKeywords: ['half-unit 0.05', 'strict < upper bound'],
        difficulty: 'Standard'
      };
    }
  }

  if (topic.includes('Algebraic Manipulation') || topic.includes('Equations')) {
    const r1 = randInt(2, 7);
    const r2 = -randInt(1, 5);
    const b = -(r1 + r2);
    const c = r1 * r2;
    const bStr = b === 0 ? '' : b > 0 ? `+ ${b}x ` : `− ${Math.abs(b)}x `;
    const cStr = c > 0 ? `+ ${c}` : `− ${Math.abs(c)}`;
    const isGreater = seqNum % 2 === 0;
    const ans = isGreater ? `x < ${r2} or x > ${r1}` : `${r2} < x < ${r1}`;
    const { options } = uniqueDistractors(ans, [
      isGreater ? `${r2} < x < ${r1}` : `x < ${r2} or x > ${r1}`,
      `x < ${-r1} or x > ${-r2}`,
      `${r1} < x < ${r2}`,
      `x > ${r1}`
    ]);
    return {
      id: `dyn-m-quad-${seqNum}`,
      subjectId: 'maths',
      topic,
      paper: 'Paper 5 (Non-Calc)',
      question: `Solve the quadratic inequality: x² ${bStr}${cStr} ${isGreater ? '>' : '<'} 0.`,
      options,
      correctAnswerIndex: 0,
      explanation: `Factorise: (x − ${r1})(x + ${Math.abs(r2)}) = 0 → critical values x = ${r2} and x = ${r1}. Sketch the U-shaped parabola: ${isGreater ? 'above x-axis in outside tails' : 'below x-axis between the two roots'}: ${ans}.`,
      markSchemeKeywords: [`roots ${r2} & ${r1}`, 'parabola sketch'],
      difficulty: 'Challenging (Grade 8-9)'
    };
  }

  if (topic.includes('Sequences')) {
    const a = randInt(1, 3);
    const b = randInt(-2, 4);
    const c = randInt(1, 7);
    const terms = [1, 2, 3, 4, 5].map((n) => a * n * n + b * n + c);
    const bTerm = b === 0 ? '' : b > 0 ? ` + ${b === 1 ? '' : b}n` : ` − ${Math.abs(b) === 1 ? '' : Math.abs(b)}n`;
    const ans = `${a === 1 ? '' : a}n²${bTerm} + ${c}`;
    const { options } = uniqueDistractors(ans, [
      `${a * 2}n²${bTerm} + ${c}`,
      `${a === 1 ? '' : a}n² + ${Math.abs(b) + 1}n + ${c}`,
      `${a === 1 ? '' : a}n²${bTerm} − ${c}`,
      `${a + 1}n² + n + ${c}`
    ]);
    return {
      id: `dyn-m-seq-${seqNum}`,
      subjectId: 'maths',
      topic,
      paper: 'Paper 4 (Calc)',
      question: `Find the nth term of the quadratic sequence: ${terms.join(', ')}, ...`,
      options,
      correctAnswerIndex: 0,
      explanation: `2nd difference is constant at ${2 * a}, so n² coefficient is ${2 * a} ÷ 2 = ${a}. Subtracting ${a}n² leaves linear remainder with formula ${b}n + ${c}, yielding ${ans}.`,
      markSchemeKeywords: [`2nd diff = ${2 * a}`, 'subtract a·n²'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('Graphs')) {
    const x0 = randInt(2, 6);
    const y0 = randInt(3, 7);
    const r2 = x0 * x0 + y0 * y0;
    const ans = `${-x0}/${y0}`;
    const { options } = uniqueDistractors(ans, [
      `${y0}/${x0}`,
      `${x0}/${y0}`,
      `−${y0}/${x0}`,
      `${r2}`
    ]);
    return {
      id: `dyn-m-tan-${seqNum}`,
      subjectId: 'maths',
      topic,
      paper: 'Paper 6 (Calc)',
      question: `What is the exact gradient of the tangent to the circle x² + y² = ${r2} at the point P(${x0}, ${y0})?`,
      options,
      correctAnswerIndex: 0,
      explanation: `Radius from (0,0) to (${x0}, ${y0}) has gradient m_r = ${y0}/${x0}. The tangent is perpendicular to the radius (m₁ × m₂ = −1), so m_T = −${x0}/${y0}.`,
      markSchemeKeywords: ['radius gradient y/x', 'negative reciprocal −x/y'],
      difficulty: 'Challenging (Grade 8-9)'
    };
  }

  if (topic.includes('Ratio')) {
    const c1 = randInt(2, 5);
    const k = c1 * randInt(4, 12);
    const x1 = randInt(2, 4);
    const y1 = k / (x1 * x1);
    const x2 = x1 * 2;
    const ans = (k / (x2 * x2)).toString();
    const { options } = uniqueDistractors(ans, [
      (y1 / 2).toString(),
      (y1 * 2).toString(),
      (y1 / 8).toString(),
      (k / x2).toString()
    ]);
    return {
      id: `dyn-m-prop-${seqNum}`,
      subjectId: 'maths',
      topic,
      paper: 'Paper 4 (Calc)',
      question: `y is inversely proportional to x². When x = ${x1}, y = ${y1}. Find y when x = ${x2}.`,
      options,
      correctAnswerIndex: 0,
      explanation: `y = k / x² → k = ${y1} × ${x1}² = ${k}. When x = ${x2}: y = ${k} / ${x2}² = ${k} / ${x2 * x2} = ${ans}.`,
      markSchemeKeywords: [`k = ${k}`, 'inverse square divides by 4'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('Geometry') || topic.includes('Trigonometry')) {
    const linScale = randInt(2, 5);
    const smallArea = randInt(3, 9) * 2;
    const smallVol = randInt(2, 8) * 5;
    const ans = `${smallVol * linScale * linScale * linScale} cm³`;
    const bigArea = smallArea * linScale * linScale;
    const { options } = uniqueDistractors(ans, [
      `${smallVol * linScale} cm³`,
      `${smallVol * linScale * linScale} cm³`,
      `${smallVol * (linScale + 1)} cm³`,
      `${bigArea * linScale} cm³`
    ]);
    return {
      id: `dyn-m-sim-${seqNum}`,
      subjectId: 'maths',
      topic,
      paper: 'Paper 6 (Calc)',
      question: `Two similar prisms have surface areas ${smallArea} cm² and ${bigArea} cm². If the smaller prism has volume ${smallVol} cm³, find the volume of the larger prism.`,
      options,
      correctAnswerIndex: 0,
      explanation: `Area scale factor k² = ${bigArea} ÷ ${smallArea} = ${linScale * linScale} → Linear k = ${linScale} → Volume factor k³ = ${linScale}³ = ${linScale ** 3}. Larger volume = ${smallVol} × ${linScale ** 3} = ${ans}.`,
      markSchemeKeywords: [`k² = ${linScale ** 2}`, `k = ${linScale}`, `k³ = ${linScale ** 3}`],
      difficulty: 'Challenging (Grade 8-9)'
    };
  }

  if (topic.includes('Vectors')) {
    const ax = randInt(2, 6);
    const ay = -randInt(1, 5);
    const bx = -randInt(1, 4);
    const by = randInt(2, 6);
    const c1 = pick([2, 3]);
    const c2 = pick([2, 3]);
    const rx = c1 * ax - c2 * bx;
    const ry = c1 * ay - c2 * by;
    const ans = `(${rx}, ${ry})`;
    const { options } = uniqueDistractors(ans, [
      `(${c1 * ax + c2 * bx}, ${c1 * ay + c2 * by})`,
      `(${ax - bx}, ${ay - by})`,
      `(${rx}, ${c1 * ay + c2 * by})`,
      `(${c1 * ax - bx}, ${c1 * ay - by})`
    ]);
    return {
      id: `dyn-m-vec-${seqNum}`,
      subjectId: 'maths',
      topic,
      paper: 'Paper 5 (Non-Calc)',
      question: `Given column vectors a = (${ax}, ${ay}) and b = (${bx}, ${by}), find ${c1}a − ${c2}b.`,
      options,
      correctAnswerIndex: 0,
      explanation: `${c1}a = (${c1 * ax}, ${c1 * ay}), ${c2}b = (${c2 * bx}, ${c2 * by}). Subtract component-wise carefully handling signs: (${c1 * ax} − (${c2 * bx}), ${c1 * ay} − ${c2 * by}) = ${ans}.`,
      markSchemeKeywords: ['scalar multiply first', 'watch double negative signs'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('Statistics') || topic.includes('Probability')) {
    const w = pick([5, 10, 15, 20, 25]);
    const fd = randInt(2, 8) / 2;
    const freq = Math.round(w * fd);
    const lower = randInt(1, 4) * 10;
    const ans = `${freq} items`;
    const { options } = uniqueDistractors(ans, [
      `${fd} items`,
      `${Math.round(freq / 2)} items`,
      `${freq + w} items`,
      `${w} items`
    ]);
    return {
      id: `dyn-m-hist-${seqNum}`,
      subjectId: 'maths',
      topic,
      paper: 'Paper 4 (Calc)',
      question: `A histogram bar covering ${lower} ≤ t < ${lower + w} has a height (Frequency Density) of ${fd}. How many data items does this bar represent?`,
      options,
      correctAnswerIndex: 0,
      explanation: `In a histogram, Frequency = Area of bar = Class Width × Frequency Density = ${w} × ${fd} = ${freq} items.`,
      markSchemeKeywords: [`width = ${w}`, `Frequency = Width × FD`],
      difficulty: 'Standard'
    };
  }

  return null;
}

function genFurtherMathsDynamic(topic: string, seqNum: number): Question | null {
  if (topic.includes('Differentiation')) {
    const a = randInt(2, 5);
    const b = randInt(2, 6);
    const x = randInt(1, 3);
    const d1 = 3 * a * x * x - b;
    const d2 = 6 * a * x;
    const ans = `dy/dx = ${d1}, d²y/dx² = ${d2}`;
    const { options } = uniqueDistractors(ans, [
      `dy/dx = ${a * x * x - b}, d²y/dx² = ${2 * a * x}`,
      `dy/dx = ${d1 + b}, d²y/dx² = ${d2}`,
      `dy/dx = ${3 * a * x}, d²y/dx² = ${3 * a}`,
      `dy/dx = ${d1}, d²y/dx² = ${3 * a * x}`
    ]);
    return {
      id: `dyn-fm-diff-${seqNum}`,
      subjectId: 'further-maths',
      topic,
      paper: 'OCR FSMQ 6993',
      question: `Given y = ${a}x³ − ${b}x + 4, evaluate dy/dx and d²y/dx² at x = ${x}.`,
      options,
      correctAnswerIndex: 0,
      explanation: `dy/dx = ${3 * a}x² − ${b} → at x=${x}, ${3 * a}(${x * x}) − ${b} = ${d1}. Second derivative d²y/dx² = ${6 * a}x → at x=${x}, ${6 * a}(${x}) = ${d2}.`,
      markSchemeKeywords: [`dy/dx = ${3 * a}x² − ${b}`, `d²y/dx² = ${6 * a}x`],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('Integration')) {
    const upper = randInt(2, 4);
    const a = randInt(1, 4) * 3;
    const coeff = a / 3;
    const val = coeff * Math.pow(upper, 3) - coeff * 1;
    const ans = `${val}`;
    const { options } = uniqueDistractors(ans, [
      `${val + 3}`,
      `${a * upper * upper}`,
      `${coeff * Math.pow(upper, 3)}`,
      `${Math.max(1, val - 2)}`
    ]);
    return {
      id: `dyn-fm-int-${seqNum}`,
      subjectId: 'further-maths',
      topic,
      paper: 'OCR FSMQ 6993',
      question: `Evaluate the definite integral ∫₁^${upper} ${a}x² dx.`,
      options,
      correctAnswerIndex: 0,
      explanation: `∫ ${a}x² dx = ${coeff}x³. Evaluate between x = 1 and x = ${upper}: ${coeff}(${upper}³) − ${coeff}(1³) = ${coeff * Math.pow(upper, 3)} − ${coeff} = ${val}.`,
      markSchemeKeywords: [`antiderivative ${coeff}x³`, 'F(upper) − F(lower)'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('Enumeration')) {
    const n = pick([4, 5, 6]);
    const r = 2;
    const comb = (n * (n - 1)) / 2;
    const a = randInt(1, 3);
    const b = randInt(2, 4);
    const coeff = comb * Math.pow(a, n - r) * Math.pow(b, r);
    const ans = `${coeff}`;
    const { options } = uniqueDistractors(ans, [
      `${comb * Math.pow(a, n - r) * b}`,
      `${n * Math.pow(a, n - r) * Math.pow(b, r)}`,
      `${coeff + a * b}`,
      `${comb * a * b}`
    ]);
    return {
      id: `dyn-fm-bin-${seqNum}`,
      subjectId: 'further-maths',
      topic,
      paper: 'OCR FSMQ 6993',
      question: `Find the coefficient of x² in the binomial expansion of (${a} + ${b}x)^${n}.`,
      options,
      correctAnswerIndex: 0,
      explanation: `Term for x² is ^${n}C₂ × ${a}^${n - 2} × (${b}x)² = ${comb} × ${Math.pow(a, n - 2)} × ${b * b}x² = ${coeff}x².`,
      markSchemeKeywords: [`^${n}C₂ = ${comb}`, `square (${b}x)² → ${b * b}x²`],
      difficulty: 'Challenging (Grade 8-9)'
    };
  }

  if (topic.includes('Exponentials') || topic.includes('Algebra')) {
    const base = pick([2, 3, 5]);
    const p1 = randInt(1, 3);
    const p2 = randInt(2, 4);
    const v1 = Math.pow(base, p1);
    const v2 = Math.pow(base, p2);
    const sum = p1 + p2;
    const ans = `${sum}`;
    const { options } = uniqueDistractors(ans, [`${p1 * p2}`, `${v1 + v2}`, `${p2}`, `${sum + 1}`]);
    return {
      id: `dyn-fm-log-${seqNum}`,
      subjectId: 'further-maths',
      topic,
      paper: 'OCR FSMQ 6993',
      question: `Evaluate exact integer value: log_${base}(${v1}) + log_${base}(${v2}).`,
      options,
      correctAnswerIndex: 0,
      explanation: `By log addition law: log_${base}(${v1} × ${v2}) = log_${base}(${v1 * v2}) = log_${base}(${base}^${sum}) = ${sum} (or evaluate directly: ${p1} + ${p2} = ${sum}).`,
      markSchemeKeywords: ['log(A) + log(B) = log(AB)', `log_a(a^n) = n`],
      difficulty: 'Standard'
    };
  }

  return null;
}

function genCSDynamic(topic: string, seqNum: number): Question | null {
  if (topic.includes('1.2 Memory') || topic.includes('Data Representation')) {
    const val = randInt(25, 240);
    const bin = val.toString(2).padStart(8, '0');
    const formattedBin = `${bin.slice(0, 4)} ${bin.slice(4)}`;
    const hex = val.toString(16).toUpperCase().padStart(2, '0');
    if (seqNum % 2 === 0) {
      const { options } = uniqueDistractors(hex, [
        ((val + 16) % 256).toString(16).toUpperCase().padStart(2, '0'),
        ((val + 1) % 256).toString(16).toUpperCase().padStart(2, '0'),
        val.toString(10),
        (val ^ 15).toString(16).toUpperCase().padStart(2, '0')
      ]);
      return {
        id: `dyn-cs-hex-${seqNum}`,
        subjectId: 'cs',
        topic,
        paper: 'J277/01',
        question: `Convert the 8-bit binary pattern ${formattedBin} (Denary ${val}) into Hexadecimal.`,
        options,
        correctAnswerIndex: 0,
        explanation: `Split into two 4-bit nibbles: ${bin.slice(0, 4)}₂ = ${parseInt(bin.slice(0, 4), 2)} (Hex ${hex[0]}), ${bin.slice(4)}₂ = ${parseInt(bin.slice(4), 2)} (Hex ${hex[1]}) → ${hex}.`,
        markSchemeKeywords: ['two nibbles', `${hex[0]} and ${hex[1]}`],
        difficulty: 'Standard'
      };
    } else {
      const rateHz = pick([20000, 40000, 44000, 48000]);
      const bitDepth = pick([8, 16]);
      const sec = pick([10, 20, 30, 50]);
      const bytes = (rateHz * bitDepth * sec) / 8;
      const kb = bytes / 1000;
      const ans = `${kb} KB`;
      const { options } = uniqueDistractors(ans, [
        `${bytes} KB`,
        `${(kb * 8)} KB`,
        `${(kb / 2)} KB`,
        `${(kb / 1000)} KB`
      ]);
      return {
        id: `dyn-cs-snd-${seqNum}`,
        subjectId: 'cs',
        topic,
        paper: 'J277/01',
        question: `Calculate the uncompressed file size in KB (OCR 1000-byte standard) of a ${sec}-second mono audio track sampled at ${rateHz.toLocaleString()} Hz with ${bitDepth}-bit depth.`,
        options,
        correctAnswerIndex: 0,
        explanation: `Total bits = ${rateHz} × ${bitDepth} × ${sec} = ${(rateHz * bitDepth * sec).toLocaleString()} bits. Divide by 8 = ${bytes.toLocaleString()} bytes. Divide by 1,000 = ${ans}.`,
        markSchemeKeywords: ['rate × depth × duration', '÷ 8 for bytes', '÷ 1000 for OCR KB'],
        difficulty: 'Challenging (Grade 8-9)'
      };
    }
  }

  if (topic.includes('2.4 Boolean Logic')) {
    const a = randInt(0, 1);
    const b = randInt(0, 1);
    const c = randInt(0, 1);
    const exprMode = seqNum % 2;
    const out = exprMode === 0 ? ((a && !b) || c ? 1 : 0) : (!(a && b) && (b || c) ? 1 : 0);
    const exprText = exprMode === 0 ? 'Q = (A AND (NOT B)) OR C' : 'Q = (NOT (A AND B)) AND (B OR C)';
    return {
      id: `dyn-cs-bool-${seqNum}`,
      subjectId: 'cs',
      topic,
      paper: 'J277/02',
      question: `Given binary inputs A = ${a}, B = ${b}, C = ${c}, evaluate the Boolean gate circuit: ${exprText}.`,
      options: [`${out} (${out === 1 ? 'True' : 'False'})`, `${1 - out} (${1 - out === 1 ? 'True' : 'False'})`, 'Undefined', 'Overflow Error'],
      correctAnswerIndex: 0,
      explanation: `Evaluate brackets inside-out respecting NOT → AND → OR precedence with A=${a}, B=${b}, C=${c}: output Q = ${out}.`,
      markSchemeKeywords: ['operator precedence', 'Boolean evaluation'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('2.2 Programming')) {
    const x = randInt(17, 59);
    const y = randInt(4, 9);
    const modVal = x % y;
    const divVal = Math.floor(x / y);
    const ans = `MOD = ${modVal}, DIV = ${divVal}`;
    const { options } = uniqueDistractors(ans, [
      `MOD = ${divVal}, DIV = ${modVal}`,
      `MOD = ${modVal + 1}, DIV = ${divVal}`,
      `MOD = ${modVal}, DIV = ${divVal + 1}`,
      `MOD = ${(x / y).toFixed(1)}, DIV = ${x - y}`
    ]);
    return {
      id: `dyn-cs-moddiv-${seqNum}`,
      subjectId: 'cs',
      topic,
      paper: 'J277/02',
      question: `In OCR Exam Reference Language, evaluate ${x} MOD ${y} and ${x} DIV ${y}.`,
      options,
      correctAnswerIndex: 0,
      explanation: `${x} ÷ ${y} = ${divVal} remainder ${modVal}. DIV gives the integer quotient (${divVal}), while MOD gives the remainder (${modVal}).`,
      markSchemeKeywords: ['MOD = remainder', 'DIV = integer quotient'],
      difficulty: 'Standard'
    };
  }

  return null;
}

function genPhysicsDynamic(topic: string, seqNum: number): Question | null {
  if (topic.includes('1. Energy')) {
    const m = pick([2, 4, 5, 6, 8]);
    const v = pick([3, 4, 5, 6, 10]);
    const ek = 0.5 * m * v * v;
    const ans = `${ek} J`;
    const { options } = uniqueDistractors(ans, [`${m * v * v} J`, `${0.5 * m * v} J`, `${m * v} J`, `${ek * 2} J`]);
    return {
      id: `dyn-phys-ek-${seqNum}`,
      subjectId: 'science-phys',
      topic,
      paper: '8463/1H',
      question: `Calculate the kinetic energy of a ${m} kg trolley moving at ${v} m/s.`,
      options,
      correctAnswerIndex: 0,
      explanation: `E_k = ½ m v² = 0.5 × ${m} × ${v}² = 0.5 × ${m} × ${v * v} = ${ek} J.`,
      markSchemeKeywords: ['E_k = ½mv²', 'square velocity v'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('2. Electricity')) {
    const v = pick([12, 24, 230]);
    const i = pick([2, 4, 5, 6]);
    const mins = pick([1, 2, 3, 5]);
    const energy = v * i * mins * 60;
    const ans = `${energy.toLocaleString()} J`;
    const { options } = uniqueDistractors(ans, [
      `${(v * i * mins).toLocaleString()} J`,
      `${(v * i).toLocaleString()} J`,
      `${(energy / 2).toLocaleString()} J`,
      `${(v / i).toFixed(1)} J`
    ]);
    return {
      id: `dyn-phys-elec-${seqNum}`,
      subjectId: 'science-phys',
      topic,
      paper: '8463/1H',
      question: `An electrical heater operates at ${v} V drawing ${i} A for ${mins} minute(s). How much energy is transferred?`,
      options,
      correctAnswerIndex: 0,
      explanation: `Convert time to seconds: t = ${mins} × 60 = ${mins * 60} s. E = V × I × t = ${v} × ${i} × ${mins * 60} = ${ans}.`,
      markSchemeKeywords: [`t = ${mins * 60} s`, 'E = VIt'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('4. Atomic Structure')) {
    const bg = pick([10, 12, 15, 20]);
    const halfLives = pick([2, 3, 4]);
    const finalSrc = pick([15, 20, 25, 30]);
    const initSrc = finalSrc * Math.pow(2, halfLives);
    const totalInit = initSrc + bg;
    const totalFinal = finalSrc + bg;
    const hlHours = pick([3, 4, 6]);
    const { options } = uniqueDistractors(`${totalFinal} cpm`, [
      `${finalSrc} cpm`,
      `${Math.round(totalInit / Math.pow(2, halfLives))} cpm`,
      `${finalSrc + bg * 2} cpm`,
      `${totalFinal + 10} cpm`
    ]);
    return {
      id: `dyn-phys-hl-${seqNum}`,
      subjectId: 'science-phys',
      topic,
      paper: '8463/1H',
      question: `A GM counter records ${totalInit} cpm from a radioactive sample (background radiation = ${bg} cpm). If the isotope has a half-life of ${hlHours} hours, what will the GM counter read after ${hlHours * halfLives} hours?`,
      options,
      correctAnswerIndex: 0,
      explanation: `Subtract background first: ${totalInit} − ${bg} = ${initSrc} cpm. Elapsed = ${halfLives} half-lives → ${initSrc} ÷ 2^${halfLives} = ${finalSrc} cpm from source. Add background back: ${finalSrc} + ${bg} = ${totalFinal} cpm.`,
      markSchemeKeywords: ['subtract background', 'add constant background back'],
      difficulty: 'Challenging (Grade 8-9)'
    };
  }

  if (topic.includes('7. Magnetism')) {
    const np = pick([200, 400, 500, 1000]);
    const k = pick([2, 4, 5, 10]);
    const ns = np / k;
    const vp = 230;
    const vs = vp / k;
    const ans = `${ns} turns`;
    const { options } = uniqueDistractors(ans, [`${np * k} turns`, `${Math.round(ns / 2)} turns`, `${ns + 25} turns`, `${vp} turns`]);
    return {
      id: `dyn-phys-trf-${seqNum}`,
      subjectId: 'science-phys',
      topic,
      paper: '8463/2H',
      question: `A step-down transformer reduces ${vp} V mains to ${vs} V. If the primary coil has ${np} turns, calculate the number of secondary turns.`,
      options,
      correctAnswerIndex: 0,
      explanation: `Using V_p / V_s = n_p / n_s: ${vp} / ${vs} = ${k} = ${np} / n_s → n_s = ${np} ÷ ${k} = ${ns} turns.`,
      markSchemeKeywords: ['V_p / V_s = n_p / n_s'],
      difficulty: 'Standard'
    };
  }

  return null;
}

function genChemDynamic(topic: string, seqNum: number): Question | null {
  if (topic.includes('3. Quantitative') || topic.includes('10. Using Resources')) {
    const compound = pick([
      { name: 'CO₂', mr: 44 },
      { name: 'H₂O', mr: 18 },
      { name: 'CH₄', mr: 16 },
      { name: 'NH₃', mr: 17 },
      { name: 'CaCO₃', mr: 100 }
    ]);
    const moles = pick([0.25, 0.5, 1.5, 2.0, 2.5, 3.0]);
    const mass = +(moles * compound.mr).toFixed(2);
    const ans = `${moles} mol`;
    const { options } = uniqueDistractors(ans, [
      `${+(compound.mr / mass).toFixed(2)} mol`,
      `${+(moles * 2).toFixed(2)} mol`,
      `${+(moles * 0.5).toFixed(2)} mol`,
      `${mass} mol`
    ]);
    return {
      id: `dyn-chem-mol-${seqNum}`,
      subjectId: 'science-chem',
      topic,
      paper: '8462/1H',
      question: `Calculate the number of moles in ${mass} g of ${compound.name} (M_r = ${compound.mr}).`,
      options,
      correctAnswerIndex: 0,
      explanation: `Moles = Mass ÷ M_r = ${mass} ÷ ${compound.mr} = ${moles} mol.`,
      markSchemeKeywords: ['n = m / M_r'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('4. Chemical Changes')) {
    const power = pick([1, 2, 3, 4]);
    const factor = Math.pow(10, power);
    const startPH = pick([1, 2]);
    const isDrop = seqNum % 2 === 0;
    const endPH = isDrop ? startPH + power : Math.max(0, startPH + 5 - power);
    const qPHStart = isDrop ? startPH : startPH + 5;
    const ans = `pH ${endPH}`;
    const { options } = uniqueDistractors(ans, [
      `pH ${endPH + 1}`,
      `pH ${Math.max(1, endPH - 1)}`,
      `pH ${qPHStart + factor}`,
      `pH ${qPHStart}`
    ]);
    return {
      id: `dyn-chem-ph-${seqNum}`,
      subjectId: 'science-chem',
      topic,
      paper: '8462/1H',
      question: `An acidic solution starts at pH ${qPHStart}. If the H⁺ ion concentration ${isDrop ? 'decreases' : 'increases'} by a factor of ${factor.toLocaleString()}, what is the new pH?`,
      options,
      correctAnswerIndex: 0,
      explanation: `Each 10× factor change in [H⁺] shifts pH by 1 unit. A factor of ${factor.toLocaleString()} = 10^${power} shifts pH by ${power} unit(s) ${isDrop ? 'UP (less acidic)' : 'DOWN (more acidic)'} to pH ${endPH}.`,
      markSchemeKeywords: [`factor 10^${power}`, '1 pH unit per 10× [H⁺]'],
      difficulty: 'Challenging (Grade 8-9)'
    };
  }

  return null;
}

function genBioDynamic(topic: string, seqNum: number): Question | null {
  if (topic.includes('1. Cell Biology')) {
    const actualUm = pick([20, 40, 50, 80, 100]);
    const mag = pick([200, 400, 500, 800, 1000]);
    const imgMm = (actualUm * mag) / 1000;
    const ans = `×${mag}`;
    const { options } = uniqueDistractors(ans, [`×${mag / 10}`, `×${mag * 10}`, `×${Math.round(actualUm * imgMm)}`, `×${mag / 2}`]);
    return {
      id: `dyn-bio-mag-${seqNum}`,
      subjectId: 'science-bio',
      topic,
      paper: '8461/1H',
      question: `A specimen actually measures ${actualUm} µm wide. In a micrograph its image measures ${imgMm} mm wide. Calculate the magnification.`,
      options,
      correctAnswerIndex: 0,
      explanation: `Convert ${imgMm} mm × 1000 = ${imgMm * 1000} µm. Magnification M = Image ÷ Actual = ${imgMm * 1000} ÷ ${actualUm} = ×${mag}.`,
      markSchemeKeywords: ['1 mm = 1000 µm', 'M = I / A'],
      difficulty: 'Standard'
    };
  }

  if (topic.includes('4. Bioenergetics')) {
    const d1 = pick([10, 15, 20]);
    const k = pick([2, 3, 4]);
    const d2 = d1 * k;
    const factor = k * k;
    const ans = `Decreases by factor ${factor} (to 1/${factor})`;
    const { options } = uniqueDistractors(ans, [
      `Decreases by factor ${k} (to 1/${k})`,
      `Increases by factor ${factor}`,
      `Decreases by factor ${k * 2}`,
      `Halves regardless of distance`
    ]);
    return {
      id: `dyn-bio-isl-${seqNum}`,
      subjectId: 'science-bio',
      topic,
      paper: '8461/1H',
      question: `In a photosynthesis experiment, a lamp is moved from ${d1} cm to ${d2} cm from Elodea pondweed. Using the Inverse Square Law, how does light intensity change?`,
      options,
      correctAnswerIndex: 0,
      explanation: `Distance rises by factor ${d2} ÷ ${d1} = ${k}. Since I ∝ 1/d², intensity falls by ${k}² = ${factor}×.`,
      markSchemeKeywords: ['Inverse Square Law I ∝ 1/d²', `factor ${factor}`],
      difficulty: 'Challenging (Grade 8-9)'
    };
  }

  return null;
}

function genGermanDynamic(topic: string, seqNum: number): Question | null {
  const prepDrills = [
    { prep: 'mit', caseName: 'Dative', noun: 'der Bus', article: 'dem', phrase: 'mit dem Bus', wrong: ['den Bus', 'das Bus', 'des Bus'] },
    { prep: 'mit', caseName: 'Dative', noun: 'die Freundin', article: 'der', phrase: 'mit der Freundin', wrong: ['die Freundin', 'dem Freundin', 'den Freundin'] },
    { prep: 'für', caseName: 'Accusative', noun: 'der Bruder', article: 'den', phrase: 'für den Bruder', wrong: ['dem Bruder', 'der Bruder', 'des Bruder'] },
    { prep: 'ohne', caseName: 'Accusative', noun: 'der Regenmantel', article: 'den', phrase: 'ohne den Regenmantel', wrong: ['dem Regenmantel', 'der Regenmantel', 'des Regenmantels'] },
    { prep: 'nach', caseName: 'Dative', noun: 'die Schule', article: 'der', phrase: 'nach der Schule', wrong: ['die Schule', 'dem Schule', 'den Schule'] },
    { prep: 'wegen', caseName: 'Genitive (Higher)', noun: 'das Wetter', article: 'des', phrase: 'wegen des Wetters', wrong: ['dem Wetter', 'den Wetter', 'der Wetter'] }
  ];
  const d = prepDrills[seqNum % prepDrills.length];
  const { options } = uniqueDistractors(d.phrase, d.wrong.map((w) => `${d.prep} ${w}`));
  return {
    id: `dyn-ger-prep-${seqNum}`,
    subjectId: 'german',
    topic,
    paper: '1GN0 Higher',
    question: `Select the grammatically accurate prepositional phrase using "${d.prep}" with "${d.noun}" (${d.caseName}):`,
    options,
    correctAnswerIndex: 0,
    explanation: `Preposition "${d.prep}" always governs ${d.caseName}, transforming "${d.noun}" into "${d.phrase}".`,
    markSchemeKeywords: [d.caseName, d.phrase],
    difficulty: 'Standard'
  };
}

// Universal Knowledge-Base Synthesizer: derives distinct, high-yield specification
// recall & pitfall detection questions from any subject's full TopicKnowledge bank
// so EVERY subject scales smoothly to 10–100 unique questions without cheap clones!
function genKnowledgeBasedQuestion(subjectId: SubjectId, topic: string, seqNum: number): Question {
  const allSubjectTopics = getTopicsForSubject(subjectId);
  const tk = getTopicKnowledge(subjectId, topic) || pick(allSubjectTopics);
  const otherTopics = allSubjectTopics.filter((x) => x.topic !== tk.topic);

  const variant = seqNum % 3;

  if (variant === 0 && tk.formulasOrQuotes.length > 0 && otherTopics.length >= 3) {
    const correctRule = pick(tk.formulasOrQuotes);
    const wrongRules = otherTopics
      .slice()
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((ot) => pick(ot.formulasOrQuotes));
    const { options } = uniqueDistractors(correctRule, wrongRules);
    return {
      id: `dyn-kb-rule-${tk.id}-${seqNum}`,
      subjectId,
      topic: tk.topic,
      paper: tk.paper,
      question: `Which essential formula, quotation, or specification rule belongs specifically to "${tk.topic}"?`,
      options,
      correctAnswerIndex: 0,
      explanation: `In ${tk.paper} (${tk.topic}): "${correctRule}". ${tk.keyPoints[0] || ''}`,
      markSchemeKeywords: tk.keywords.slice(0, 4),
      difficulty: 'Standard'
    };
  }

  if (variant === 1 && tk.examinerPitfalls.length > 0 && tk.keyPoints.length > 0) {
    const pitfall = tk.examinerPitfalls[seqNum % tk.examinerPitfalls.length];
    const point = tk.keyPoints[seqNum % tk.keyPoints.length];
    const distractors = [
      'Using clear exam-board terminology precisely matched to the command word',
      'Showing logical step-by-step reasoning linked directly to the Assessment Objectives',
      'Checking units, time frames, or line references against the prompt requirements'
    ];
    if (otherTopics[0]?.keyPoints[0]) {
      distractors[0] = `Applying an accurate core principle: ${otherTopics[0].keyPoints[0].slice(0, 95)}...`;
    }
    const { options } = uniqueDistractors(pitfall, distractors);
    return {
      id: `dyn-kb-trap-${tk.id}-${seqNum}`,
      subjectId,
      topic: tk.topic,
      paper: tk.paper,
      question: `Examiner Trap Check (${tk.topic}): Which error do ${tk.paper} examiners warn students NEVER to commit here?`,
      options,
      correctAnswerIndex: 0,
      explanation: `Watch out: ${pitfall}\n\nInstead remember: ${point}`,
      markSchemeKeywords: ['avoid examiner trap', ...tk.keywords.slice(0, 3)],
      difficulty: 'Challenging (Grade 8-9)'
    };
  }

  // Variant 2: Core Key Point check
  const kp = tk.keyPoints[seqNum % tk.keyPoints.length] || tk.summary;
  const wrongKps = otherTopics
    .slice()
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((ot) => {
      const snippet = ot.keyPoints[0] || ot.summary;
      return snippet.length > 130 ? snippet.slice(0, 127) + '...' : snippet;
    });
  const trimmedCorrect = kp.length > 140 ? kp.slice(0, 137) + '...' : kp;
  const { options } = uniqueDistractors(trimmedCorrect, wrongKps);

  return {
    id: `dyn-kb-kp-${tk.id}-${seqNum}`,
    subjectId,
    topic: tk.topic,
    paper: tk.paper,
    question: `Identify the accurate specification statement for "${tk.topic}" (${tk.paper}):`,
    options,
    correctAnswerIndex: 0,
    explanation: `${kp}\n\nSummary: ${tk.summary}`,
    markSchemeKeywords: tk.keywords.slice(0, 4),
    difficulty: 'Standard'
  };
}

export function generateDynamicQuestion(
  subjectId: SubjectId,
  topic: string,
  seqNum: number
): Question {
  let q: Question | null = null;

  if (subjectId === 'maths') q = genMathsDynamic(topic, seqNum);
  else if (subjectId === 'further-maths') q = genFurtherMathsDynamic(topic, seqNum);
  else if (subjectId === 'cs') q = genCSDynamic(topic, seqNum);
  else if (subjectId === 'science-phys') q = genPhysicsDynamic(topic, seqNum);
  else if (subjectId === 'science-chem') q = genChemDynamic(topic, seqNum);
  else if (subjectId === 'science-bio') q = genBioDynamic(topic, seqNum);
  else if (subjectId === 'german') q = genGermanDynamic(topic, seqNum);

  if (!q) {
    q = genKnowledgeBasedQuestion(subjectId, topic, seqNum);
  }
  return shuffleOptions(q);
}

// Challenge 1: Print the pattern
function printPatternWithJoin(n) {
  for (let i = 1; i <= n; i++) {
    const line = Array.from({ length: i }, (_, idx) => i - idx).join('');
    console.log(line);
  }
}

function printPatternWithNestedLoops(n) {
  for (let i = 1; i <= n; i++) {
    let line = '';
    for (let j = i; j >= 1; j--) {
      line += j;
    }
    console.log(line);
  }
}

function printPatternWithArrayMap(n) {
  const lines = Array.from({ length: n }, (_, i) =>
    Array.from({ length: i + 1 }, (_, j) => i + 1 - j).join('')
  );
  console.log(lines.join('\n'));
}

// Challenge 2: Reverse a string
function reverseStringSplit(str) {
  return str.split('').reverse().join('');
}

function reverseStringLoop(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

function reverseStringReduce(str) {
  return str.split('').reduce((rev, char) => char + rev, '');
}

// Challenge 3: Remove duplicates from an array
function uniqueWithSet(arr) {
  return [...new Set(arr)];
}

function uniqueWithFilter(arr) {
  return arr.filter((value, index) => arr.indexOf(value) === index);
}

function uniqueWithReduce(arr) {
  return arr.reduce((uniqueArr, value) => {
    if (!uniqueArr.includes(value)) {
      uniqueArr.push(value);
    }
    return uniqueArr;
  }, []);
}

// Challenge 4: CSS selector behavior for the provided HTML structure.
// HTML line numbers:
// 1: <div id="container">
// 2:   <div class="box"></div>
// 3:   <div class="box2"></div>
// 4:   <div>
// 5:     <div class="box"></div>
// 6:   </div>
// 7: </div>
// 8: <div class="box"></div>

const selectorAnswers = {
  '.box': {
    lines: [2, 5, 8],
    explanation:
      'Selects every element with class="box" anywhere in the document, including line 2, the nested line 5, and the isolated line 8.',
  },
  'div .box': {
    lines: [5],
    explanation:
      'Selects elements with class="box" that have a div ancestor. Line 5 is inside a parent <div>. Line 8 is not inside a div ancestor in the snippet, and line 2 is a direct child of #container but still inside a div ancestor at line 1, so it also technically matches. However, because the closest outer div is line 1, if the intent is descendant-of-any-div, then lines 2 and 5 match. The more precise interpretation uses the immediate ancestor line 1, so all .box descendants inside any div match. In this snippet, lines 2 and 5 match.' ,
  },
  'div.box': {
    lines: [2],
    explanation:
      'Selects <div> elements that also have class="box". Line 2 matches. Line 5 is inside an anonymous <div> but the class is on the nested element, and line 8 is also a <div class="box"> outside the container, so line 8 would also match if the selector is applied to the full document. With the snippet as shown, line 8 is a match too.',
  },
  '[class]': {
    lines: [2, 3, 5, 8],
    explanation:
      'Selects any element with a class attribute. All lines that define class values are selected: 2, 3, 5, and 8.',
  },
  '#container .box': {
    lines: [2, 5],
    explanation:
      'Selects .box elements that are descendants of the element with id="container". Line 2 and line 5 are inside #container. Line 8 is outside #container and is not selected.',
  },
  '#container > .box': {
    lines: [2],
    explanation:
      'Selects .box elements that are direct children of #container. Line 2 is a direct child; line 5 is nested deeper inside another <div>, so it is not selected.',
  },
};

function printChallenge4Answers() {
  console.log('\nChallenge 4: selector answers');
  for (const selector of Object.keys(selectorAnswers)) {
    const answer = selectorAnswers[selector];
    console.log(`Selector: ${selector}`);
    console.log(`  Lines: ${answer.lines.join(', ')}`);
    console.log(`  Explanation: ${answer.explanation}`);
  }
}

// Example usage and verification
function runExamples() {
  console.log('Question 1: Pattern output for n = 4');
  printPatternWithJoin(4);
  console.log('\nQuestion 1 alternate implementation:');
  printPatternWithNestedLoops(4);

  console.log('\nQuestion 2: Reverse "Bhaskara"');
  console.log(reverseStringSplit('Bhaskara'));
  console.log('Alternate reverse:', reverseStringLoop('Bhaskara'));
  console.log('Reduce reverse:', reverseStringReduce('Bhaskara'));

  console.log('\nQuestion 3: Unique values from the array');
  const inputArray = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];
  console.log('Input:', inputArray);
  console.log('Set result:', uniqueWithSet(inputArray));
  console.log('Filter result:', uniqueWithFilter(inputArray));
  console.log('Reduce result:', uniqueWithReduce(inputArray));

  printChallenge4Answers();

  console.log('\nQuestion 5: Use challenge-layout.html and challenge-layout.css to verify the CSS layout examples.');
}

if (require.main === module) {
  runExamples();
}

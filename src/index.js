/* eslint-disable react/react-in-jsx-scope, react/jsx-filename-extension, no-unused-vars */

/* @jsx createElement */

function createElement(tagName, props, ...children) {
  const element = document.createElement(tagName);

  Object.entries(props || {}).forEach(([key, value]) => {
    element[key.toLowerCase()] = value;
  });

  children.flat().forEach((child) => {
    if (child instanceof Node) {
      element.appendChild(child);
      return;
    }
    element.appendChild(document.createTextNode(child));
  });

  return element;
}

const createUseState = () => {
  const values = [];
  let cursor = 0;
  const reset = () => {
    cursor = 0;
  };
  function useState(init) {
    const currentCursor = cursor;
    values[currentCursor] = values[currentCursor] || init;

    const setValue = (newValue) => {
      if (typeof newValue === 'function') {
        values[currentCursor] = newValue(values[currentCursor]);
      } else {
        values[currentCursor] = newValue;
      }
    };
    cursor += 1;
    return [values[currentCursor], setValue];
  }

  function render(element) {
    reset();
    document.getElementById('app').textContent = '';
    document.getElementById('app').appendChild(element);
  }
  return { useState, reset, render };
};

const { useState, render } = createUseState();

function operatorCacl(a, b, operator) {
  switch (operator) {
  case '+':
    return a + b;
  case '-':
    return a - b;
  case '*':
    return a * b;
  case '/':
    return a / b;
  default:
    throw Error();
  }
}

function renderElement() {
  const [num, setNum] = useState(0);
  const [prevNum, setPrevNum] = useState(0);
  const [prevOperator, setPrevOperator] = useState('');
  const [prevClicked, setPrevClicked] = useState('');
  function handleClick(clicked) {
    const operators = '+,-,*,/,=';
    if (operators.includes(clicked)) {
      if (clicked === '=' || (prevOperator && '+,-,*,/'.includes(clicked))) {
        setNum(operatorCacl(prevNum, num, prevOperator));
      }
      setPrevOperator(clicked);
      if (clicked === '=') {
        setPrevNum(0);
      }
    } else {
      setNum(
        operators.includes(prevClicked)
          ? (prev) => (prev ? Number(`${prev}${clicked}`) : clicked)
          : clicked,
      );
      setPrevNum(num);
    }
    render(renderElement());
    setPrevClicked(clicked);
  }
  const element = (
    <div>
      <p>간단 계산기</p>
      <div>{num}</div>
      {
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((i) => (
          <button type="button" onClick={() => handleClick(i)}>{i}</button>
        ))
      }
      <br />
      <br />
      {
        ['+', '-', '*', '/', '='].map((i) => (
          <button type="button" onClick={() => handleClick(i)}>{i}</button>
        ))
      }
    </div>
  );

  return element;
}

render(renderElement());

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
  let value;
  function useState(init) {
    value = value || init;
    const setValue = (newValue) => {
      if (typeof newValue === 'function') {
        value = newValue(value);
      } else {
        value = newValue;
      }
    };
    return [value, setValue];
  }
  return useState;
};

const useState1 = createUseState();
const useState2 = createUseState();
const useState3 = createUseState();
const useState4 = createUseState();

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

function render() {
  const [num, setNum] = useState1(0);
  const [prevNum, setPrevNum] = useState2(0);
  const [prevOperator, setPrevOperator] = useState3('');
  const [prevClicked, setPrevClicked] = useState4('');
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
    render();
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

  document.getElementById('app').textContent = '';
  document.getElementById('app').appendChild(element);
}

render();

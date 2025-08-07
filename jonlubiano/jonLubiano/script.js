const h1 = document.getElementById('mainTitle');
console.log(h1);

const p = document.getElementsByClassName('info');
console.log(p);

const firstDiv = document.querySelector('div');
console.log(firstDiv);

const element = document.getElementById('mainTitle');

const parentNode = element.parentNode;
console.log(parentNode);

const childNodes = element.parentNode.childNodes;
console.log(childNodes);

const firstChild = element.parentNode.firstChild;
console.log(firstChild);

const lastChild = element.parentNode.lastChild;
console.log(lastChild);

const nextSibling = element.nextSibling;
console.log(nextSibling);

const previousSibling = element.previousSibling;
console.log(previousSibling);
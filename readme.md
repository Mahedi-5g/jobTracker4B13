## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Answer:
The diffrence between getElementById , getElementsByClassName, and querySelector / querySelectorAll is
in getElementById rertun a single element and its works only id,
in getElementByClassName works only class name to find element and return html collection and it's looks like an array but not array,
in querySelector using css selector to find element and return only first matching element,
in QuerySelectorAll  using css selector to find element and return NodeList.

### 2. How do you create and insert a new element into the DOM?
Answer:
To create and insert a new element using document.createElement(),and content or attributes to it,and then insert it into the DOM using methods like appendChild() or append().


### 3. What is Event Bubbling? And how does it work?
Answer:
Event Bubbling is a DOM event propagation method where an event starts from the target element and then moves upward (bubbles up) through its parent elements until it reaches the document object.

### 4. What is Event Delegation in JavaScript? Why is it useful?
Answer:
Event Delegation is a technique where a single event listener is attached to a parent element to handle events for its child elements using event bubbling. It improves performance and works for dynamically added elements.


### 5. What is the difference between preventDefault() and stopPropagation() methods?
Answer:
In preventDefault() it prevents the default browser behavior of an element and
 in stopPropagation() it stops the event from bubbling up to parent elements.
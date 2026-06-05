# Frontend Mentor - Password generator app solution

This is a solution to the [Password generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/password-generator-app-Mr8CLycqjh). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- Generate a password based on the selected inclusion options
- Copy the generated password to the computer's clipboard
- See a strength rating for their generated password
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.jpg)


### Links

- Solution URL: https://github.com/naveen-developer/fm-project18
- Live Site URL: https://naveen-developer.github.io/fm-project18//

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow

### What I learned

Working on this Password Generator project helped me improve my JavaScript, DOM manipulation, and problem-solving skills. Throughout the project, I gained hands-on experience building interactive UI components and implementing application logic from scratch.

Some of the key concepts I learned include:

* Generating random passwords using JavaScript.
* Handling multiple checkbox inputs with a single event handler.
* Dynamically updating the UI based on user selections.
* Working with DOM methods such as `getElementById()`, `querySelector()`, and `addEventListener()`.
* Creating a custom-styled range slider and updating its progress using JavaScript.
* Building custom checkbox components with HTML and CSS.
* Calculating password strength based on selected character types and password length.
* Using loops, conditional statements, and string manipulation to generate passwords.
* Using the Clipboard API to copy generated passwords and provide user feedback.
* Organizing JavaScript code into reusable functions for better readability and maintenance.

Example of handling multiple checkbox options:

```js
const checkboxEventHandler = () => {
  let characters = "";

  if (uppercase.checked) characters += UPPERCASE;
  if (lowercase.checked) characters += LOWERCASE;
  if (numbers.checked) characters += NUMBERS;
  if (symbols.checked) characters += SYMBOLS;

  generatedPassword.value = randomText(slider.value, characters);
};
```

This project gave me a better understanding of how HTML, CSS, and JavaScript work together to create dynamic and interactive web applications.

### Continued Development

For future projects, I would like to continue improving my skills in:

* Writing cleaner and more maintainable JavaScript.
* Using modern ES6+ features more effectively.
* Creating stronger password validation and strength-scoring systems.
* Improving code organization and reusability.
* Building more accessible custom form controls.
* Learning advanced DOM manipulation techniques.
* Exploring React and other modern frontend frameworks.
* Following industry best practices for scalable frontend development.

### Useful Resources

* MDN Web Docs – JavaScript DOM Manipulation
* MDN Web Docs – Event Listeners
* MDN Web Docs – Clipboard API
* MDN Web Docs – Range Input Element
* Frontend Mentor Community Solutions
* ChatGPT – Used for debugging, code reviews, and learning JavaScript concepts

### AI Collaboration

I used ChatGPT throughout this project as a learning and development assistant.

AI helped me with:

* Debugging JavaScript issues.
* Reviewing and improving my code.
* Understanding event handling and DOM manipulation.
* Finding cleaner solutions for password generation logic.
* Improving the custom slider and checkbox implementations.
* Learning best practices for code structure and readability.

While AI helped guide me through challenges, I implemented and tested the final solutions myself to ensure I understood the concepts and logic behind the code.

## Author

* Naveen
* Frontend Mentor - https://www.frontendmentor.io/profile/@naveen-developer

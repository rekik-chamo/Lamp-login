let lamp = document.getElementById('lamp');
let switchButton = document.getElementById('switch');
let box = document.getElementById('box');
let signupBtn = document.getElementById('signupbtn');
  
   document.body.classList.toggle('on-body');
    lamp.classList.toggle('on-lamp');
    box.classList.toggle('show');
     switchButton.textContent = "OFF";

switchButton.addEventListener('click', () => {
    switchButton.textContent = switchButton.textContent === 'ON' ? 'OFF' : 'ON';
    document.body.classList.toggle('on-body');
    lamp.classList.toggle('on-lamp');
    box.classList.toggle('show');
});

signupBtn.addEventListener('click', () => {
    switchButton.textContent = 'OFF';
    document.body.classList.add('on-body');
    lamp.classList.add('on-lamp');
    box.classList.add('show');
});
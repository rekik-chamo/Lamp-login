let lamp = document.getElementById('lamp');
let switchButton = document.getElementById('switch');
let box = document.querySelector('.box');

switchButton.addEventListener('click', () => {
    switchButton.textContent = switchButton.textContent === 'ON' ? 'OFF' : 'ON';
    document.body.classList.toggle('on-body');
    lamp.classList.toggle('on-lamp');
    box.classList.toggle('show');
   
    
});

    
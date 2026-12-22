const button=document.getElementById('click-button');

button.addEventListener('click',() => {
    alert('Button was clicked! click OK to see a fun fact about me.');
    button.textContent = 'Clicked!';
});
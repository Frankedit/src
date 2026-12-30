document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que el formulario se envíe de forma normal

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Aquí podrías agregar lógica para enviar los datos a un servidor o guardarlos localmente
    console.log('Usuario registrado:', username, email, password);

    // Limpia el formulario después del registro
    this.reset();
    
    alert('Registro exitoso. ¡Bienvenido a la recarga de diamantes!');
});

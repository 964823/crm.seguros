document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');

    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        errorMessage.textContent = '';

        try {
            const { error } = await supabaseClient.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if (error) {
                errorMessage.textContent = 'Credenciais inválidas. Por favor, tente novamente.';
                throw error;
            }

            // Redirect to the dashboard on successful login
            window.location.href = '/dashboard';
        } catch (error) {
            console.error('Error during login:', error.message);
            // Even if the error is caught, we still want to show the message
            errorMessage.textContent = 'Credenciais inválidas. Por favor, tente novamente.';
        }
    });
});

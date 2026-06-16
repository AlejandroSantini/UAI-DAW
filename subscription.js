document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('subscription-form');
    const title = document.getElementById('form-title');
    const fullNameInput = document.getElementById('fullName');

    const fields = {
        fullName: {
            el: document.getElementById('fullName'),
            errorEl: document.getElementById('error-fullName'),
            validate: (value) => value.length > 6 && value.includes(' '),
            errorMessage: 'Debe tener más de 6 letras y al menos un espacio entre medio.'
        },
        email: {
            el: document.getElementById('email'),
            errorEl: document.getElementById('error-email'),
            validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
            errorMessage: 'Debe tener un formato de email válido.'
        },
        password: {
            el: document.getElementById('password'),
            errorEl: document.getElementById('error-password'),
            validate: (value) => value.length >= 8 && /[a-zA-Z]/.test(value) && /[0-9]/.test(value),
            errorMessage: 'Al menos 8 caracteres, formados por letras y números.'
        },
        confirmPassword: {
            el: document.getElementById('confirmPassword'),
            errorEl: document.getElementById('error-confirmPassword'),
            validate: (value) => value === document.getElementById('password').value && value !== '',
            errorMessage: 'Las contraseñas no coinciden.'
        },
        age: {
            el: document.getElementById('age'),
            errorEl: document.getElementById('error-age'),
            validate: (value) => Number.isInteger(Number(value)) && Number(value) >= 18,
            errorMessage: 'Número entero mayor o igual a 18.'
        },
        phone: {
            el: document.getElementById('phone'),
            errorEl: document.getElementById('error-phone'),
            validate: (value) => value.length >= 7 && !/[\s\-\(\)]/.test(value) && /^\d+$/.test(value),
            errorMessage: 'Número de al menos 7 dígitos, no aceptar espacios, guiones ni paréntesis.'
        },
        address: {
            el: document.getElementById('address'),
            errorEl: document.getElementById('error-address'),
            validate: (value) => value.length >= 5 && /[a-zA-Z]/.test(value) && /[0-9]/.test(value) && value.includes(' '),
            errorMessage: 'Al menos 5 caracteres, con letras, números y un espacio en el medio.'
        },
        city: {
            el: document.getElementById('city'),
            errorEl: document.getElementById('error-city'),
            validate: (value) => value.length >= 3,
            errorMessage: 'Al menos 3 caracteres.'
        },
        postalCode: {
            el: document.getElementById('postalCode'),
            errorEl: document.getElementById('error-postalCode'),
            validate: (value) => value.length >= 3,
            errorMessage: 'Al menos 3 caracteres.'
        },
        dni: {
            el: document.getElementById('dni'),
            errorEl: document.getElementById('error-dni'),
            validate: (value) => /^\d{7,8}$/.test(value),
            errorMessage: 'Número de 7 u 8 dígitos.'
        }
    };

    const updateTitle = () => {
        setTimeout(() => {
            const name = fullNameInput.value.trim();
            if (name) {
                title.textContent = `HOLA ${name.toUpperCase()}`;
            } else {
                title.textContent = 'HOLA';
            }
        }, 0);
    };
    
    fullNameInput.addEventListener('keydown', updateTitle);
    fullNameInput.addEventListener('focus', updateTitle);

    const validateField = (key) => {
        const field = fields[key];
        const value = field.el.value.trim();
        const isValid = field.validate(value);

        if (!isValid) {
            field.errorEl.textContent = field.errorMessage;
            field.errorEl.style.display = 'block';
            field.el.style.borderColor = '#e63946'; 
        } else {
            field.errorEl.style.display = 'none';
            field.errorEl.textContent = '';
            field.el.style.borderColor = '#28a745';
        }

        return isValid;
    };

    Object.keys(fields).forEach(key => {
        const field = fields[key];
        
        field.el.addEventListener('blur', () => {
            validateField(key);
        });

        field.el.addEventListener('focus', () => {
            field.errorEl.style.display = 'none';
            field.el.style.borderColor = '#ccc'; 
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let allValid = true;
        let errorMessages = [];
        let successData = [];

        Object.keys(fields).forEach(key => {
            const field = fields[key];
            const isValid = validateField(key);
            
            if (!isValid) {
                allValid = false;
                errorMessages.push(`- ${field.el.previousElementSibling.textContent}: ${field.errorMessage}`);
            } else {
                successData.push(`- ${field.el.previousElementSibling.textContent}: ${field.el.value}`);
            }
        });

        if (allValid) {
            alert(`Suscripción exitosa!\n\nDatos ingresados:\n${successData.join('\n')}`);
        } else {
            alert(`Errores en el formulario:\n\n${errorMessages.join('\n')}`);
        }
    });
});

// Máscara simples para CPF, telefone e CEP
function setMask(input, mask) {
    input.addEventListener('input', () => {
        let value = input.value.replace(/\D/g, '');
        let i = 0;
        input.value = mask.replace(/#/g, _ => value[i++] || '');
    });
}

const cpf = document.querySelector('input[name="cpf"]');
const telefone = document.querySelector('input[name="telefone"]');
const cep = document.querySelector('input[name="cep"]');

if(cpf) setMask(cpf, '###.###.###-##');
if(telefone) setMask(telefone, '(##) #####-####');
if(cep) setMask(cep, '#####-###');

// Validação simples do formulário
const form = document.querySelector('form');
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Cadastro enviado com sucesso!');
        form.reset();
    });
}
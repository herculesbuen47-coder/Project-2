const form = document.getElementById('formCadastro');
const nome = document.getElementById('nome');
const estado = document.getElementById('estado');
const cidade = document.getElementById('cidade');
const email = document.getElementById('email');
const curso = document.getElementById('curso');
const termos = document.getElementById('termos');
const senha = document.getElementById('senha');
const btnEnviar = document.getElementById('btnEnviar');
const erroSumario = document.getElementById('erroSumario');
const forcaSenha = document.getElementById('forcaSenha');
const msgEmail = document.getElementById('msgEmail');

// Função para validar todos os campos
function validarCampos() {
  let erros = [];

  if (!nome.value.trim()) erros.push('Nome é obrigatório.');
  if (!estado.value) erros.push('Estado é obrigatório.');
  if (!cidade.value) erros.push('Cidade é obrigatória.');
  if (!email.value || !/^[^@]+@[^@]+\.[^@]+$/.test(email.value)) erros.push('E-mail inválido.');
  if (!curso.value) erros.push('Curso é obrigatório.');
  if (!senha.value || avaliarForcaSenha(senha.value) === 'fraca') erros.push('Senha deve ser pelo menos média.');
  if (!termos.checked) erros.push('Você deve aceitar os termos.');

  erroSumario.innerHTML = erros.length ? '<ul><li>' + erros.join('</li><li>') + '</li></ul>' : '';
  btnEnviar.disabled = erros.length > 0;
}

// Indicador de força da senha
function avaliarForcaSenha(s) {
  let forca = 0;
  if (s.length >= 6) forca++;
  if (/[A-Z]/.test(s)) forca++;
  if (/[0-9]/.test(s)) forca++;
  if (/[^A-Za-z0-9]/.test(s)) forca++;
  if (s.length >= 10) forca++;

  if (forca <= 1) return 'fraca';
  if (forca <= 3) return 'média';
  return 'forte';
}

senha && senha.addEventListener('input', () => {
  const valor = senha.value;
  let forca = avaliarForcaSenha(valor);
  let cor = forca === 'fraca' ? 'red' : forca === 'média' ? 'orange' : 'green';
  forcaSenha.textContent = valor ? `Força: ${forca}` : '';
  forcaSenha.style.color = cor;
  validarCampos();
});

// Validação em tempo real
[nome, estado, cidade, email, curso, termos].forEach(el => {
  el && el.addEventListener('input', validarCampos);
  el && el.addEventListener('change', validarCampos);
});
form && form.addEventListener('input', validarCampos);

// Reset e envio
form && form.addEventListener('submit', e => {
  e.preventDefault();
  validarCampos();
  if (!btnEnviar.disabled) {
    erroSumario.innerHTML = '';
    form.reset();
    forcaSenha.textContent = '';
    msgEmail.textContent = '';
    alert('Cadastro realizado com sucesso!');
    btnEnviar.disabled = true;
  }
});

// Exemplo de cidades por estado
const cidadesPorEstado = {
  SP: ['São Paulo', 'Campinas', 'Santos'],
  RJ: ['Rio de Janeiro', 'Niterói', 'Petrópolis']
};
estado && estado.addEventListener('change', () => {
  cidade.innerHTML = '<option value="">Selecione um estado primeiro</option>';
  cidade.disabled = !estado.value;
  if (estado.value && cidadesPorEstado[estado.value]) {
    cidade.innerHTML = '<option value="">Selecione...</option>' +
      cidadesPorEstado[estado.value].map(c => `<option value="${c}">${c}</option>`).join('');
    cidade.disabled = false;
  }
  validarCampos();
});

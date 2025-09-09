const form = document.querySelector("#form");

const iconeErro = '<i class="fa-solid fa-circle-exclamation"></i>';

const fields = [
  { id: "nome", label: "Primeiro Nome", validador: nameIsValid },
  { id: "sobrenome", label: "Último Nome", validador: nameIsValid },
  { id: "rg", label: "RG", validador: rgIsValid },
  { id: "cpf", label: "CPF", validador: cpfIsValid },
  { id: "email", label: "E-mail", validador: emailIsValid },
  { id: "telefone", label: "Telefone", validador: telefoneIsValid },
  { id: "logradouro", label: "Logradouro", validador: selectIsValid },
  { id: "endereco", label: "Endereço", validador: requiredField },
  { id: "complemento", label: "Complemento", validador: requiredField },
  { id: "cidade", label: "Cidade", validador: nameIsValid },
  { id: "estado", label: "Estado", validador: selectIsValid },
  { id: "cep", label: "CEP", validador: cepIsValid },
  { id: "curso", label: "Curso", validador: nameIsValid },
  { id: "ano", label: "Ano de Conclusão", validador: anoIsValid }
];

function validateField(field) {
  const input = document.getElementById(field.id);
  const inputBox = input.closest(".input_box");
  const erroSpan = inputBox.querySelector(".erro");

  const value = input.value.trim();
  const result = field.validador(value);

  inputBox.classList.remove("valid", "invalid");
  erroSpan.innerHTML = "";

  if (!result.isValid) {
    inputBox.classList.add("invalid");
    erroSpan.innerHTML = `${iconeErro} ${result.errorMensagem}`;
    return false;
  } else {
    inputBox.classList.add("valid");
    return true;
  }
}

fields.forEach((field) => {
  const input = document.getElementById(field.id);
  input.addEventListener("input", () => validateField(field));
  input.addEventListener("blur", () => validateField(field));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let allValid = true;

  fields.forEach((field) => {
    if (!validateField(field)) {
      allValid = false;
    }
  });


  const radios = document.getElementsByName("escolaridade");
  const radioContainer = document.querySelector(".radio_container");

  radioContainer.classList.remove("valid", "invalid");

  const selected = [...radios].some((r) => r.checked);
  if (!selected) {
    radioContainer.classList.add("invalid");
    if (!radioContainer.querySelector(".erro")) {
      const erroSpan = document.createElement("span");
      erroSpan.classList.add("erro");
      erroSpan.innerHTML = `${iconeErro} Selecione uma opção!`;
      radioContainer.appendChild(erroSpan);
    }
    allValid = false;
  } else {
    radioContainer.classList.add("valid");
    const erroSpan = radioContainer.querySelector(".erro");
    if (erroSpan) erroSpan.innerHTML = "";
  }

  if (allValid) {
    alert("Formulário enviado com sucesso!");
    form.submit();
  }
});

function isEmpty(value) {
  return value === "";
}

function requiredField(value) {
  if (isEmpty(value)) {
    return { isValid: false, errorMensagem: "O campo é obrigatório!" };
  }
  return { isValid: true, errorMensagem: null };
}

function nameIsValid(value) {
    if (isEmpty(value)) {
      return { isValid: false, errorMensagem: "O campo é obrigatório!" };
    }
    const regex = /^[a-zA-Z\u00C0-\u00FF\s]+$/;
    if (!regex.test(value)) {
      return { isValid: false, errorMensagem: "Digite apenas letras." };
    }
    if (value.length < 3) {
      return { isValid: false, errorMensagem: "Digite pelo menos 3 letras." };
    }
    return { isValid: true, errorMensagem: null };
  }

  function emailIsValid (value){
    const validador ={
        isValid: true,
        errorMensagem: null
    }
    if (isEmpty(value)){
        validador.isValid = false;
    validador.errorMensagem = ' o e-mail é obrigatório!';
    return validador;
}
    const regex = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$");
    if (!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O e-mail precisa ser válido!';
        return validador;
    }

    return validador;
}

function rgIsValid(value) {
    if (isEmpty(value)) {
      return { isValid: false, errorMensagem: "O RG é obrigatório!" };
    }
    const regex = new RegExp("^\\d{1,2}\\.?\\d{3}\\.?\\d{3}-?(\\d|x|X)$");
    if (!regex.test(value)) {
      return { isValid: false, errorMensagem: "Digite um RG válido (somente números)." };
    }
    return { isValid: true, errorMensagem: null };
  }

  function cpfIsValid(value) {
    if (isEmpty(value)) {
      return { isValid: false, errorMensagem: "O CPF é obrigatório!" };
    }
    const regex = new RegExp("^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$");
    if (!regex.test(value)) {
      return { isValid: false, errorMensagem: "Digite um CPF válido (11 dígitos)." };
    }
    return { isValid: true, errorMensagem: null };
  }
  
  function telefoneIsValid(value) {
    if (isEmpty(value)) {
      return { isValid: false, errorMensagem: "O telefone é obrigatório!" };
    }
    const regex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/; 
    if (!regex.test(value)) {
      return { isValid: false, errorMensagem: "Digite um telefone válido." };
    }
    return { isValid: true, errorMensagem: null };
  }

  function cepIsValid(value) {
    if (isEmpty(value)) {
      return { isValid: false, errorMensagem: "O CEP é obrigatório!" };
    }
    const regex = /^[0-9]{5}-?[0-9]{3}$/;  
    if (!regex.test(value)) {
      return { isValid: false, errorMensagem: "Digite um CEP válido (ex: 12345-678)." };
    }
    return { isValid: true, errorMensagem: null };
  }

function selectIsValid(value) {
  if (value === "") {
    return { isValid: false, errorMensagem: "Selecione uma opção!" };
  }
  return { isValid: true, errorMensagem: null };
}

function anoIsValid(value) {
    if (isEmpty(value)) {
      return { isValid: false, errorMensagem: "O ano de conclusão é obrigatório!" };
    }
    const regex = /^[0-9]{4}$/; 
    if (!regex.test(value)) {
      return { isValid: false, errorMensagem: "Digite um ano válido (ex: 2025)." };
    }
  
    const ano = parseInt(value, 10);
    const anoAtual = new Date().getFullYear();
  
    if (ano < 1900 || ano > anoAtual + 10) {
      return { isValid: false, errorMensagem: `Digite um ano entre 1900 e ${anoAtual + 10}.` };
    }
  
    return { isValid: true, errorMensagem: null };
  }


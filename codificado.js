// ==========================================
// CIFRA DE CÉSAR - Arquivo Completo
// ==========================================


// -------------------------------
// FUNÇÃO PARA CODIFICAR
// -------------------------------
function codificar(deslocamento, texto) {

  let resultado = "";

  for (let i = 0; i < texto.length; i++) {

    let letra = texto[i];

    // Verifica se é letra minúscula
    if (letra >= "a" && letra <= "z") {

      let codigo = letra.charCodeAt(0);
      let novoCodigo = codigo + deslocamento;

      if (novoCodigo > 122) {
        novoCodigo -= 26;
      }

      resultado += String.fromCharCode(novoCodigo);
    }

    // Verifica se é letra maiúscula
    else if (letra >= "A" && letra <= "Z") {

      let codigo = letra.charCodeAt(0);
      let novoCodigo = codigo + deslocamento;

      if (novoCodigo > 90) {
        novoCodigo -= 26;
      }

      resultado += String.fromCharCode(novoCodigo);
    }

    // Se não for letra
    else {
      resultado += letra;
    }
  }

  return resultado;
}



// -------------------------------
// FUNÇÃO PARA DECODIFICAR
// -------------------------------
function decodificar(deslocamento, texto) {

  let resultado = "";

  for (let i = 0; i < texto.length; i++) {

    let letra = texto[i];

    // Verifica minúscula
    if (letra >= "a" && letra <= "z") {

      let codigo = letra.charCodeAt(0);
      let novoCodigo = codigo - deslocamento;

      if (novoCodigo < 97) {
        novoCodigo += 26;
      }

      resultado += String.fromCharCode(novoCodigo);
    }

    // Verifica maiúscula
    else if (letra >= "A" && letra <= "Z") {

      let codigo = letra.charCodeAt(0);
      let novoCodigo = codigo - deslocamento;

      if (novoCodigo < 65) {
        novoCodigo += 26;
      }

      resultado += String.fromCharCode(novoCodigo);
    }

    // Outros caracteres
    else {
      resultado += letra;
    }
  }

  return resultado;
}



// -------------------------------
// TESTE DO PROGRAMA
// -------------------------------

let textoOriginal = "Rodrigo Lima";
let deslocamento = 3;

let textoCodificado = codificar(deslocamento, textoOriginal);
let textoDecodificado = decodificar(deslocamento, textoCodificado);

console.log("Texto original:", textoOriginal);
console.log("Texto codificado:", textoCodificado);
console.log("Texto decodificado:", textoDecodificado);
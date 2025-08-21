const metodo = (valor) => {
      if (valor) {
        return "Esta es la respuesta del servicio";
      } else {
          return "Error en el Servicio no esta disponible";
      }
}

console.log(metodo(false));


let errores = false;
calcularValorTotal = function () {
    limpiar();
    //variables para recuperar los valores de las cajas de texto
    let nombreProducto;
    let precioProducto; // SE UTILIZA PARA RECUPERAR EL PRECIO COMO FLOAT
    let cantidad; // SE UTILIZA PARA RECUPERAR LA CANTIDAD COMO INT
    let porcentajeDescuento;

    //variables para almacenar los retornos de las funciones
    let valorSubtotal;
    let valorDescuento;
    let valorIVA;
    let valorTotal;
    nombreProducto = document.getElementById("txtProducto").value;
    validaNombre(nombreProducto);

    precioProducto = parseFloat(document.getElementById("txtPrecio").value);
    validaPrecio(precioProducto);
    cantidad = parseInt(document.getElementById("txtCantidad").value);
    validaCantidad(cantidad);
    valeDato(nombreProducto, cantidad, precioProducto);
    valorSubtotal = calcularSubtotal(precioProducto, cantidad);
    valorSubtotal = parseFloat(valorSubtotal);
    valorSubtotal = valorSubtotal.toFixed(2);
    mostrarTexto("infoTotal", valorSubtotal);

    valorDescuento = calcularValorDescuento(valorSubtotal, cantidad);
    valorDescuento = valorDescuento.toFixed(2);
    mostrarTexto("infoTotal1", valorDescuento);

    let monto = valorSubtotal - valorDescuento;
    valorIVA = calcularIva(valorSubtotal);
    mostrarTexto("infoTotal2", valorIVA);

    valorTotal = calcularTotal(monto, valorIVA);
    mostrarTexto("infoTotal3", valorTotal);
}

limpiar = function () {
    mostrarTexto("txtProducto", "");
    mostrarTexto("txtPrecio", 0);
    mostrarTexto("txtCantidad", 0);
}

validaNombre = function (nombreProducto) {
    if (nombreProducto.length > 10) {
        mostrarTexto("error1", "ERROR EL NOMBRE DE PRODUCTO ES MUY LARGO");
        erorres = true;
    }
}
validaCantidad = function (cantidad) {
    if (cantidad > 0 && cantidad < 101) {
        errores = false;
    }
    else {
        mostrarTexto("error2", "ERROR la cantidad debe estar entre 1 y 100");
        errores = true
    }
}
validaPrecio = function (precioProducto) {
    if (precioProducto > 0 && precioProducto < 51) {
        errores = false;
    }
    else {
        mostrarTexto("error2", "ERROR el precio debe estar entre 1 y 50");
        errores = true
    }
}
valeDato = function (nombreProducto, precioProducto, cantidad) {
    if (nombreProducto == "" || cantidad == 0 || precioProducto == 0) {
        mostrarTexto("error1", "CAMPO OBLIGATORIO");
        mostrarTexto("error2", "CAMPO OBLIGATORIO");
        mostrarTexto("error3", "CAMPO OBLIGATORIO");
    }
}
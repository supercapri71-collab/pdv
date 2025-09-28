calcularValorDescuento = function (valorSubtotal, cantidad) {
    let descuento;
    if (cantidad < 3) {
        descuento = 0;// (monto * porcentajeDescuento) / 100;
    } else {
        if (cantidad > 2 && cantidad < 6) {
            descuento = (valorSubtotal * 3) / 100;
        } else {
            if (cantidad > 5 && cantidad < 12) {
                descuento = (valorSubtotal * 4) / 100;
            } else {
                if (cantidad > 11) {
                    descuento = (valorSubtotal * 5) / 100;
                }
            }
        }
    }
    valorDescuento = parseFloat(descuento);
    return valorDescuento;
}
calcularIva = function (monto) {
    let iva = monto * 12 / 100;
    valorIVA = parseFloat(iva);
    return valorIVA;
}
calcularSubtotal = function (precio, cantidad) {
    valorSubtotal = parseFloat(precio) * parseInt(cantidad);
    return valorSubtotal;
}
calcularTotal = function (monto, valorIVA) {
    let total;
    total = 0;
    valorTotal = parseFloat(monto) + parseFloat(valorIVA);
    valorTotal=valorTotal.toFixed(2)
    return valorTotal;
}
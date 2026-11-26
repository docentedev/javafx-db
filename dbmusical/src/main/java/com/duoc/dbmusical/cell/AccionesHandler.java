package com.duoc.dbmusical.cell;

import com.duoc.dbmusical.model.Instrumento;

/**
 * Lo que la celda le pide al controller cuando apretás un botón.
 * Así la celda no conoce al controller ni a la base de datos.
 */
public interface AccionesHandler {

    void onEditar(Instrumento instrumento);

    void onEliminar(Instrumento instrumento);
}

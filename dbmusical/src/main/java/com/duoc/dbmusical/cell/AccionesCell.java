package com.duoc.dbmusical.cell;

import com.duoc.dbmusical.model.Instrumento;
import javafx.geometry.Pos;
import javafx.scene.control.Button;
import javafx.scene.control.TableCell;
import javafx.scene.layout.HBox;

/**
 * Celda de la columna "Acciones": muestra dos botones por fila.
 * No decide qué hacer: se lo avisa al AccionesHandler (el controller).
 */
public class AccionesCell extends TableCell<Instrumento, Void> {

    private final Button btnEditar;
    private final Button btnEliminar;
    private final HBox botones;

    public AccionesCell(AccionesHandler handler) {
        btnEditar = new Button("Editar");
        btnEliminar = new Button("Eliminar");

        btnEditar.setOnAction(event -> {
            Instrumento instrumento = obtenerInstrumento();
            if (instrumento != null) {
                handler.onEditar(instrumento);
            }
        });

        btnEliminar.setOnAction(event -> {
            Instrumento instrumento = obtenerInstrumento();
            if (instrumento != null) {
                handler.onEliminar(instrumento);
            }
        });

        botones = new HBox(6, btnEditar, btnEliminar);
        botones.setAlignment(Pos.CENTER);
    }

    /** Mejor que getIndex(): funciona aunque la tabla esté ordenada o filtrada. */
    private Instrumento obtenerInstrumento() {
        if (getTableRow() == null) {
            return null;
        }
        return getTableRow().getItem();
    }

    @Override
    protected void updateItem(Void item, boolean empty) {
        super.updateItem(item, empty);
        setGraphic(empty ? null : botones);
    }
}

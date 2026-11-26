package com.duoc.dbmusical.controller;

import com.duoc.dbmusical.cell.AccionesCell;
import com.duoc.dbmusical.cell.AccionesHandler;
import com.duoc.dbmusical.model.Instrumento;
import com.duoc.dbmusical.repository.InstrumentoRepository;
import com.duoc.dbmusical.repository.InstrumentoRepositoryImpl;
import com.duoc.dbmusical.repository.RepositoryException;
import javafx.beans.property.ReadOnlyDoubleWrapper;
import javafx.beans.property.ReadOnlyIntegerWrapper;
import javafx.beans.property.ReadOnlyStringWrapper;
import javafx.collections.FXCollections;
import javafx.fxml.FXML;
import javafx.scene.control.Alert;
import javafx.scene.control.Button;
import javafx.scene.control.ButtonType;
import javafx.scene.control.Label;
import javafx.scene.control.TableColumn;
import javafx.scene.control.TableView;
import javafx.scene.control.TextField;

public class TiendaController implements AccionesHandler {

    private final InstrumentoRepository repository = new InstrumentoRepositoryImpl();

    /** 0 = estamos creando; mayor que 0 = id del instrumento que estamos editando. */
    private int idEnEdicion = 0;

    @FXML
    private TableView<Instrumento> tablaInstrumentos;
    @FXML
    private TableColumn<Instrumento, Number> colId;
    @FXML
    private TableColumn<Instrumento, String> colNombre;
    @FXML
    private TableColumn<Instrumento, String> colDescripcion;
    @FXML
    private TableColumn<Instrumento, String> colTipo;
    @FXML
    private TableColumn<Instrumento, Number> colPrecio;
    @FXML
    private TableColumn<Instrumento, Number> colPrecioConIva;
    @FXML
    private TableColumn<Instrumento, Void> colAcciones;

    @FXML
    private TextField txtNombre;
    @FXML
    private TextField txtDescripcion;
    @FXML
    private TextField txtTipo;
    @FXML
    private TextField txtPrecio;
    @FXML
    private Label lblMensaje;
    @FXML
    private Button btnCrear;

    @FXML
    private void initialize() {
        configurarColumnas();
        configurarColumnaAcciones();

        // El repository se encarga de preparar la tabla; acá no se ve SQL
        try {
            repository.inicializar();
            listar();
        } catch (RepositoryException e) {
            mensaje(e.getMessage(), true);
        }
    }

    private void configurarColumnas() {
        // Lambdas en vez de PropertyValueFactory: evita reflexión con JPMS
        colId.setCellValueFactory(c -> new ReadOnlyIntegerWrapper(c.getValue().getId()));
        colNombre.setCellValueFactory(c -> new ReadOnlyStringWrapper(c.getValue().getNombre()));
        colDescripcion.setCellValueFactory(c -> new ReadOnlyStringWrapper(c.getValue().getDescripcion()));
        colTipo.setCellValueFactory(c -> new ReadOnlyStringWrapper(c.getValue().getTipo()));
        colPrecio.setCellValueFactory(c -> new ReadOnlyDoubleWrapper(c.getValue().getPrecio()));
        // Campo calculado: viene del modelo, no de la BD
        colPrecioConIva.setCellValueFactory(c -> new ReadOnlyDoubleWrapper(c.getValue().getPrecioConIva()));
    }

    /** La celda con los botones vive en su propia clase (cell/AccionesCell). */
    /** this hace referencia al controller para que las acciones le puedan enviar el instrumento seleccionado **/
    private void configurarColumnaAcciones() {
        colAcciones.setCellFactory(columna -> new AccionesCell(this));
    }

    @Override
    public void onEditar(Instrumento instrumento) {
        cargarEnFormulario(instrumento);
    }

    @Override
    public void onEliminar(Instrumento instrumento) {
        confirmarEliminar(instrumento);
    }

    @FXML
    private void onListarClick() {
        listar();
    }

    private void listar() {
        try {
            tablaInstrumentos.setItems(FXCollections.observableArrayList(repository.listar()));
            mensaje("Registros: " + tablaInstrumentos.getItems().size(), false);
        } catch (RepositoryException e) {
            mensaje(e.getMessage(), true);
        }
    }

    @FXML
    private void onCrearClick() {
        String nombre = txtNombre.getText().trim();
        String descripcion = txtDescripcion.getText().trim();
        String tipo = txtTipo.getText().trim();
        String precioTexto = txtPrecio.getText().trim();

        if (nombre.isEmpty() || tipo.isEmpty() || precioTexto.isEmpty()) {
            mensaje("Nombre, tipo y precio son obligatorios.", true);
            return;
        }

        double precio;
        try {
            precio = Double.parseDouble(precioTexto);
            if (precio < 0) {
                mensaje("El precio no puede ser negativo.", true);
                return;
            }
        } catch (NumberFormatException e) {
            mensaje("El precio debe ser un número (ej. 89990).", true);
            return;
        }

        try {
            if (idEnEdicion == 0) {
                repository.crear(new Instrumento(nombre, descripcion, tipo, precio));
                mensaje("Instrumento creado correctamente.", false);
            } else {
                Instrumento editado = new Instrumento(idEnEdicion, nombre, descripcion, tipo, precio);
                repository.actualizar(editado);
                mensaje("Instrumento actualizado correctamente.", false);
            }
            limpiarFormulario();
            listar();
        } catch (RepositoryException e) {
            mensaje(e.getMessage(), true);
        }
    }

    /** El botón de la fila trae los datos al formulario para poder modificarlos. */
    private void cargarEnFormulario(Instrumento instrumento) {
        idEnEdicion = instrumento.getId();
        txtNombre.setText(instrumento.getNombre());
        txtDescripcion.setText(instrumento.getDescripcion());
        txtTipo.setText(instrumento.getTipo());
        txtPrecio.setText(String.valueOf(instrumento.getPrecio()));
        btnCrear.setText("Guardar cambios");
        mensaje("Editando: " + instrumento.getNombre() + " (id " + idEnEdicion + ")", false);
        txtNombre.requestFocus();
    }

    /** Pregunta antes de borrar. Si el usuario cancela, no pasa nada. */
    private void confirmarEliminar(Instrumento instrumento) {
        Alert alerta = new Alert(Alert.AlertType.CONFIRMATION);
        alerta.setTitle("Confirmar eliminación");
        alerta.setHeaderText("¿Eliminar este instrumento?");
        alerta.setContentText(instrumento.getNombre()
                + "\n\nEsta acción no se puede deshacer.");

        if (alerta.showAndWait().orElse(ButtonType.CANCEL) == ButtonType.OK) {
            try {
                repository.eliminar(instrumento.getId());
                if (idEnEdicion == instrumento.getId()) {
                    limpiarFormulario();
                }
                listar();
                mensaje("Instrumento eliminado correctamente.", false);
            } catch (RepositoryException e) {
                mensaje(e.getMessage(), true);
            }
        }
    }

    @FXML
    private void onNuevoClick() {
        limpiarFormulario();
        mensaje("Listo para crear un instrumento nuevo.", false);
    }

    private void limpiarFormulario() {
        idEnEdicion = 0;
        txtNombre.clear();
        txtDescripcion.clear();
        txtTipo.clear();
        txtPrecio.clear();
        btnCrear.setText("Crear");
        txtNombre.requestFocus();
    }

    private void mensaje(String texto, boolean error) {
        lblMensaje.setText(texto);
        lblMensaje.setStyle(error ? "-fx-text-fill: #c62828;" : "-fx-text-fill: #2e7d32;");
    }
}

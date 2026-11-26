# Guía paso a paso — Proyecto DB Musical

Video de apoyo https://youtu.be/x5Rh6cDBoy0

> JavaFX + Oracle Database, explicado para estudiantes de **primer año**.
> Acá está TODO lo que hicimos, por qué lo hicimos, y qué falta.
>
> 🎬 También existe una versión en video con narración: `video-guia/out/guia-db-musical.mp4`.
> El guion de la voz está en `video-guia/narracion/guion.md`.

---

## 0. Mapa del proyecto

```
DB/                              ← carpeta raíz
├── README.md                    ← datos de conexión (información)
├── GUIA.md                      ← ESTE archivo
├── docker-compose.yml           ← levanta Oracle en Docker
└── dbmusical/                   ← proyecto Java (Maven + JavaFX)
    ├── pom.xml                  ← dependencias (JavaFX, ojdbc17, JUnit)
    └── src/main/
        ├── java/com/duoc/dbmusical/
        │   ├── InstrumentosApplication.java ← arranca la ventana
        │   ├── Launcher.java
        │   ├── module-info.java            ← módulo Java (JPMS)
        │   ├── model/
        │   │   └── Instrumento.java        ← el objeto que viaja entre capas
        │   ├── dao/
        │   │   ├── InstrumentoDao.java     ← CONTRATO (qué se puede hacer)
        │   │   └── InstrumentoDaoImpl.java ← JDBC real (habla con Oracle)
        │   ├── repository/
        │   │   ├── InstrumentoRepository.java     ← CONTRATO que usa el controller
        │   │   ├── InstrumentoRepositoryImpl.java ← delega en el DAO
        │   │   └── RepositoryException.java       ← error limpio para la vista
        │   ├── database/
        │   │   ├── ConexionDB.java         ← abre conexiones
        │   │   └── TablaInstrumentos.java  ← crea la tabla si no existe
        │   ├── cell/
        │   │   ├── AccionesCell.java       ← botones Editar/Eliminar de la tabla
        │   │   └── AccionesHandler.java    ← contrato celda → controller
        │   └── controller/
        │       └── TiendaController.java   ← conecta la vista con el repository
        └── resources/com/duoc/dbmusical/
            └── tienda-view.fxml            ← la pantalla (View)
```

---

## 1. La idea de "capas" (lo más importante)

Imaginá un restaurant:

| Capa | Quién es | Qué hace |
|---|---|---|
| **View** | El mesón (FXML) | Muestra datos y botones |
| **Controller** | El mozo | Toma lo que apreta el usuario y llama al repository |
| **Repository** | El encargado | Le pide al DAO y traduce errores |
| **DAO** | El cocinero | Es el único que toca la base de datos |
| **Model** | El plato | Es el objeto (`Instrumento`) que va pasando de mano en mano |

```
FXML  →  Controller  →  Repository  →  DAO  →  Oracle
                  ←        ←           ←
                     Instrumento (modelo)
```

**Regla de oro:** el controller **nunca** sabe SQL. Si Oracle falla, el error se queda en el repository.

---

## 2. Prender Oracle (Docker)

```bash
cd /Users/claudio.viajando/src/duocuc/RAMOS/poo/DB
docker compose up -d
docker compose ps
```

Esperá a que diga **healthy**. La primera vez tarda porque descarga la imagen.

Si te sale `No such container: oracle-free`, es que no corriste el `up -d` o estás en la carpeta equivocada (fijate que aparezca `docker-compose.yml` con `ls`).

### Datos de conexión

| Dato | Valor |
|---|---|
| Host | `localhost` |
| Puerto | `1521` |
| Service Name | `FREEPDB1` |
| Usuario | `system` |
| Contraseña | `TuPassword123` |
| JDBC URL | `jdbc:oracle:thin:@//localhost:1521/FREEPDB1` |

Entrar a SQL*Plus:

```bash
docker exec -it oracle-free sqlplus system/TuPassword123@//localhost:1521/FREEPDB1
```

---

## 3. Conexión (`ConexionDB.java`)

```java
private static final String URL = "jdbc:oracle:thin:@//localhost:1521/FREEPDB1";
```

**Trampa que encontramos:** si escribís `@localhost:1521:FREEPDB1` (sin `//`), Java cree que `FREEPDB1` es un **SID** y te tira:

```
ORA-12505: El SID FREEPDB1 no está registrado con el listener
```

La barra `//` y la `/` antes del nombre indican **Service Name**. En este Docker es service name, no SID.

`ojdbc17` ya está en el `pom.xml`, así que no hay que descargar nada extra.

---

## 4. Crear la tabla (`TablaInstrumentos.java`)

Oracle no tiene un `CREATE TABLE IF NOT EXISTS` confiable. Entonces usamos un bloque PL/SQL:

```sql
BEGIN
  EXECUTE IMMEDIATE 'CREATE TABLE instrumento (...)';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -955 THEN RAISE; END IF;
END;
```

- `SQLCODE = -955` es `ORA-00955` = "el objeto ya existe". Se ignora.
- **Cualquier otro error se relanza** (con `RAISE`) para no esconder problemas.
- Como no hace `DROP`, llamarlo varias veces **no borra datos**. Eso se llama **idempotente**.

Error que tuvimos: nos faltó el `;` después de `END` → `PLS-00103`. El bloque anónimo PL/SQL siempre termina con `END;`.

Lo llama el repository en `inicializar()`, que a su vez lo llama el controller al abrir la pantalla. Así la app funciona aunque no hayas corrido antes el `main`.

---

## 5. El modelo (`Instrumento.java`)

Es un **POJO**: una clase con atributos privados + getters + setters. Es el objeto que viaja entre todas las capas.

```java
public class Instrumento {
    public static final double IVA = 0.19;

    private int id;
    private String nombre;
    private String descripcion;
    private String tipo;
    private double precio;
    ...
}
```

Dos constructores **independientes** (sin `this(...)` encadenado, para que sea fácil de leer en primero):

```java
// Para crear: el id lo pone Oracle
public Instrumento(String nombre, String descripcion, String tipo, double precio) {
    this.id = 0;
    this.nombre = nombre;
    ...
}

// Para listar: el id viene de la BD
public Instrumento(int id, String nombre, String descripcion, String tipo, double precio) {
    this.id = id;
    this.nombre = nombre;
    ...
}
```

### Campo calculado

```java
public double getPrecioConIva() {
    double total = precio * (1 + IVA);
    return Math.round(total * 100.0) / 100.0;
}
```

No existe en la tabla de Oracle: se calcula en el modelo. `100000 → 119000`.

---

## 6. DAO (`InstrumentoDao` + `InstrumentoDaoImpl`)

### ¿Interfaz e implementación para qué?

La **interfaz** es el contrato: dice *qué* se puede hacer.
La **implementación** dice *cómo* se hace.

```java
public interface InstrumentoDao {
    List<Instrumento> listar() throws SQLException;
    void crear(Instrumento instrumento) throws SQLException;
    void actualizar(Instrumento instrumento) throws SQLException;
    void eliminar(int id) throws SQLException;
}
```

`InstrumentoDaoImpl` es el **único** que escribe SQL:

```java
private static final String LISTAR =
    "SELECT id, nombre, descripcion, tipo, precio FROM instrumento ORDER BY id";

private static final String CREAR =
    "INSERT INTO instrumento (nombre, descripcion, tipo, precio) VALUES (?, ?, ?, ?)";

private static final String ACTUALIZAR =
    "UPDATE instrumento SET nombre = ?, descripcion = ?, tipo = ?, precio = ? WHERE id = ?";

private static final String ELIMINAR =
    "DELETE FROM instrumento WHERE id = ?";
```

### Dos costumbres importantes

1. **`PreparedStatement` con `?`** en vez de armar el SQL con `+`. Evita inyección SQL y errores con comillas.
2. **`try-with-resources`**: `try (Connection c = ...; PreparedStatement ps = ...)`. Cierra solo la conexión aunque falle.

```java
try (Connection conn = ConexionDB.obtenerConexion();
     PreparedStatement ps = conn.prepareStatement(CREAR)) {
    ps.setString(1, instrumento.getNombre());
    ...
    ps.executeUpdate();
}
```

---

## 7. Repository (`InstrumentoRepository` + `Impl`)

El controller **no llama al DAO directamente**, llama al repository. El repository delega:

```java
public List<Instrumento> listar() throws RepositoryException {
    try {
        return dao.listar();
    } catch (SQLException e) {
        registrarError(e);   // log interno, no va a la vista
        throw new RepositoryException("No se pudo obtener la lista de instrumentos.", e);
    }
}
```

Fíjate en la interfaz: **no aparece `SQLException`**:

```java
void inicializar() throws RepositoryException;
List<Instrumento> listar() throws RepositoryException;
void crear(Instrumento instrumento) throws RepositoryException;
void actualizar(Instrumento instrumento) throws RepositoryException;
void eliminar(int id) throws RepositoryException;
```

Así un error de Oracle (`ORA-...`) **jamás** llega al controller ni al label de la pantalla. El usuario ve: *"No se pudo obtener la lista de instrumentos."*

`RepositoryException` es una clase nuestra que extiende `Exception` y guarda el error original en el `cause` (para debugging).

El `InstrumentoRepositoryImpl` tiene un segundo constructor que recibe un DAO por parámetro. Eso se llama **inyección de dependencias** y sirve para probar con un DAO falso.

---

## 8. Controller y vista

### Vista (`tienda-view.fxml`)

Es XML. Define la pantalla: campos de texto, botones, tabla y un label para mensajes. Cada control tiene un `fx:id` que el controller usa:

```xml
<TextField fx:id="txtNombre" ... />
<Button fx:id="btnCrear" text="Crear" onAction="#onCrearClick" />
<TableView fx:id="tablaInstrumentos">
    <columns>
        <TableColumn fx:id="colId" text="ID" prefWidth="60.0"/>
        ...
        <TableColumn fx:id="colPrecioConIva" text="Precio + IVA (19%)" prefWidth="140.0"/>
        <TableColumn fx:id="colAcciones" text="Acciones" prefWidth="170.0"/>
    </columns>
</TableView>
```

El `fx:controller` del VBox dice qué clase maneja esta pantalla.

### Controller (`TiendaController.java`)

```java
private final InstrumentoRepository repository = new InstrumentoRepositoryImpl();

@FXML
private void initialize() {
    configurarColumnas();
    try {
        repository.inicializar();
        listar();
    } catch (RepositoryException e) {
        mensaje(e.getMessage(), true);
    }
}
```

Cosas que pasan acá:

- `@FXML` conecta el campo Java con el `fx:id` del XML.
- `initialize()` se ejecuta solo cuando se abre la pantalla.
- Las columnas usan **lambdas** en vez de `PropertyValueFactory`:
  ```java
  colNombre.setCellValueFactory(c -> new ReadOnlyStringWrapper(c.getValue().getNombre()));
  ```
  Es para evitar reflexión con `module-info.java` (módulos Java / JPMS).
- `onCrearClick()` valida que nombre, tipo y precio no estén vacíos y que el precio sea un número ≥ 0.
- `mensaje(texto, error)` cambia el label y su color (rojo = error, verde = ok).

### Botones dentro de la tabla (Editar / Eliminar)

La columna `colAcciones` no muestra un dato de la BD, muestra dos botones. Eso no va dentro del controller: va en su propia clase.

```
cell/
├── AccionesCell.java     ← la celda con los dos botones
└── AccionesHandler.java  ← interfaz: qué le pide la celda al controller
```

**`AccionesHandler`** es el contrato:

```java
public interface AccionesHandler {
    void onEditar(Instrumento instrumento);
    void onEliminar(Instrumento instrumento);
}
```

**`AccionesCell`** extiende `TableCell` y recibe el handler por constructor:

```java
public class AccionesCell extends TableCell<Instrumento, Void> {
    private final HBox botones;

    public AccionesCell(AccionesHandler handler) {
        btnEditar.setOnAction(e -> handler.onEditar(obtenerInstrumento()));
        btnEliminar.setOnAction(e -> handler.onEliminar(obtenerInstrumento()));
        botones = new HBox(6, btnEditar, btnEliminar);
    }

    @Override
    protected void updateItem(Void item, boolean empty) {
        super.updateItem(item, empty);
        setGraphic(empty ? null : botones);
    }
}
```

Y el controller queda limpio:

```java
public class TiendaController implements AccionesHandler {
    private void configurarColumnaAcciones() {
        colAcciones.setCellFactory(columna -> new AccionesCell(this));
    }

    @Override
    public void onEditar(Instrumento i) { cargarEnFormulario(i); }

    @Override
    public void onEliminar(Instrumento i) { confirmarEliminar(i); }
}
```

`updateItem()` se llama cuando la fila se dibuja. Si la fila está vacía no se muestra nada; si tiene datos, se muestran los botones. La celda usa `getTableRow().getItem()` en vez de `getIndex()`, para que siga funcionando si ordenás o filtrás la tabla.

**Eliminar** usa un `Alert` de confirmación:

```java
Alert alerta = new Alert(Alert.AlertType.CONFIRMATION);
alerta.setHeaderText("¿Eliminar este instrumento?");
if (alerta.showAndWait().orElse(ButtonType.CANCEL) == ButtonType.OK) {
    repository.eliminar(instrumento.getId());
    listar();
}
```

Si el usuario aprieta Cancelar o cierra la ventana, `orElse(ButtonType.CANCEL)` evita un `null` y no se borra nada.

**Editar** no guarda directo: llama a `cargarEnFormulario(instrumento)`, que copia los datos a los `TextField`, guarda el `id` en `idEnEdicion` y cambia el texto del botón a *"Guardar cambios"*. Cuando apretás guardar, se frena en `repository.actualizar(...)` en vez de `crear(...)`. El botón **Nuevo** vuelve al modo creación.

Esto se llama **mantenedor**: misma pantalla sirve para crear y para modificar.

### `module-info.java`

```java
requires javafx.controls;
requires javafx.fxml;
requires org.controlsfx.controls;
requires java.sql;

opens com.duoc.dbmusical to javafx.fxml;
opens com.duoc.dbmusical.controller to javafx.fxml;
exports com.duoc.dbmusical;
exports com.duoc.dbmusical.repository;
```

`opens ... controller` es necesario porque el FXML crea el controller por reflexión. Si movés el controller de paquete, hay que actualizar esta línea.

---

## 9. Cómo ejecutar

**Opción A — IntelliJ:** clic derecho en `InstrumentosApplication` → Run. (El `pom.xml` ya apunta a esa clase en `mainClass`.)

**Opción B — terminal:**

```bash
cd dbmusical
./mvnw clean compile
./mvnw javafx:run
```

**Solo para probar la BD sin abrir ventana:** correr `ConexionDB.main` (conecta, crea la tabla y sale).

---

## 10. Problemas que ya nos pasaron y su solución

| Síntoma | Causa | Solución |
|---|---|---|
| `No such container: oracle-free` | No se levantó Docker | `docker compose up -d` desde la raíz |
| `ORA-12505: SID no registrado` | Usaste `@host:1521:FREEPDB1` | Usar `@//host:1521/FREEPDB1` |
| `ORA-00955: name already used` | Tabla ya existe | Esperable: `TablaInstrumentos` lo ignora |
| `PLS-00103: end-of-file` | Falta `;` en bloque PL/SQL | `END;` con punto y coma |
| `ClassNotFoundException` al probar con `java -cp` | Variable de shell rara en zsh | Poner la ruta completa, sin variables |
| FXML no carga el controller | Falta `opens` en module-info | `opens com.duoc.dbmusical.controller to javafx.fxml;` |
| `SQLException` llega al controller | Controller llamaba TablaInstrumentos/DAO | Pasó todo al repository |

---

## 11. Glosario para primero

- **Interfaz**: una lista de métodos obligatorios, sin código.
- **Implementación**: la clase que escribe el código de esos métodos.
- **Capa**: un grupo de clases con una sola responsabilidad.
- **Idempotente**: poder llamar algo 10 veces y que pase lo mismo que la primera.
- **POJO**: clase simple con atributos, getters y setters.
- **Response/Exception de dominio**: un error "traducido" al lenguaje del negocio.
- **Lambda**: una función cortita que se pasa como parámetro (`c -> ...`).
- **PreparedStatement**: consulta SQL con `?` que se rellenan después.
- **try-with-resources**: `try (recurso) { ... }` que cierra solo.
- **Inyección de dependencias**: pasar un objeto por constructor en vez de crear adentro.
- **Alert**: ventana emergente. `CONFIRMATION` trae botones Aceptar/Cancelar.
- **CellFactory**: "fábrica de celdas"; permite poner controles (botones) dentro de una columna.
- **Handler**: objeto al que se le avisa "pasó esto" (por ejemplo, "apretaron Editar").

---

## 12. Lo que ya está hecho y lo que falta

### Ya implementado

- [x] Listar instrumentos en una `TableView`.
- [x] Crear instrumentos con validación de campos.
- [x] Campo calculado **precio + IVA (19%)** en la tabla.
- [x] Eliminar con `Alert` de confirmación y botón dentro de la tabla.
- [x] Editar: botón por fila que carga los datos en el formulario (`idEnEdicion`).
- [x] Botón **Nuevo** para volver al modo creación.
- [x] Errores SQL traducidos en el repository (`RepositoryException`).
- [x] Creación de tabla idempotente (`TablaInstrumentos`).

### Lo que falta (para seguir practicando)

- [ ] ComboBox con los tipos (`viento`, `cuerda`, `cuerda_frotada`, `percusivo`) en vez de texto libre.
- [ ] Validar que no se repita el nombre de instrumento.
- [ ] Pruebas unitarias con JUnit (el `pom.xml` ya trae JUnit 5).
- [ ] Paginar o buscar si hubiera muchos instrumentos.
- [ ] Separar los mensajes en un archivo de propiedades (i18n).

---

## 13. Checklist para antes del examen

- [ ] Sé explicar la diferencia entre `InstrumentoDao` e `InstrumentoDaoImpl`.
- [ ] Sé explicar por qué el repository traduce los errores.
- [ ] Sé explicar qué es idempotente y cómo funciona `SQLCODE != -955`.
- [ ] Sé explicar cómo se calcula `precio + IVA` y por qué está en el modelo.
- [ ] Sé explicar para qué sirve `@FXML` y `opens ... to javafx.fxml`.
- [ ] Sé explicar cómo funciona el `Alert` de confirmación y qué pasa si apreto Cancelar.
- [ ] Sé explicar para qué sirve `idEnEdicion` y cómo el botón pasa de *Crear* a *Guardar cambios*.
- [ ] Puedo levantar Oracle con Docker y conectarme con SQL*Plus.

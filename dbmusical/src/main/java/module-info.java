module com.duoc.dbmusical {
    requires javafx.controls;
    requires javafx.fxml;

    requires org.controlsfx.controls;

    requires java.sql;          // <-- agregar esta línea

    opens com.duoc.dbmusical to javafx.fxml;
    opens com.duoc.dbmusical.controller to javafx.fxml;
    exports com.duoc.dbmusical;
    exports com.duoc.dbmusical.repository;
    opens com.duoc.dbmusical.repository to javafx.fxml;
}
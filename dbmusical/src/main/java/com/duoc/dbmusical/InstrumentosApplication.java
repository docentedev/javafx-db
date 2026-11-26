package com.duoc.dbmusical;

import javafx.application.Application;
import javafx.fxml.FXMLLoader;
import javafx.scene.Scene;
import javafx.stage.Stage;

import java.io.IOException;

public class InstrumentosApplication extends Application {
    @Override
    public void start(Stage stage) throws IOException {
        FXMLLoader fxmlLoader = new FXMLLoader(InstrumentosApplication.class.getResource("tienda-view.fxml"));
        Scene scene = new Scene(fxmlLoader.load(), 1040, 520);
        stage.setTitle("Mantenedor de Instrumentos");
        stage.setScene(scene);
        stage.show();
    }
}

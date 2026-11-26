package com.duoc.adoptame;

import javafx.application.Application;
import javafx.fxml.FXMLLoader;
import javafx.scene.Scene;
import javafx.stage.Stage;

import java.io.IOException;

public class MantenedorApplication extends Application {
    @Override
    public void start(Stage stage) throws IOException {
        FXMLLoader fxmlLoader = new FXMLLoader(MantenedorApplication.class.getResource("usuario-view.fxml"));
        Scene scene = new Scene(fxmlLoader.load(), 1040, 520);
        stage.setTitle("Mantenedor de Usuarios");
        stage.setScene(scene);
        stage.show();
    }
}
package com.duoc.dbmusical.database;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class ConexionDB {
    // Correcto para este proyecto: FREEPDB1 es un SERVICE NAME, no un SID.
    private static final String URL = "jdbc:oracle:thin:@//localhost:1521/FREEPDB1";

    // Ojo: con '@localhost:1521:FREEPDB1' (sin //) Java lo interpreta como SID
    // y da ORA-12505. Solo sirve si tu profe te da un SID real (ej. ORCL).
    // private static final String URL = "jdbc:oracle:thin:@localhost:1521:ORCL";

    private static final String USER = "system";
    private static final String PASS = "TuPassword123";

    public static Connection obtenerConexion() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASS);
    }

    // Método main temporal solo para comprobar que el puente funciona
    public static void main(String[] args) {
        try (Connection conn = obtenerConexion()) {
            System.out.println("¡CONEXIÓN EXITOSA A ORACLE DATABASE!");
            TablaInstrumentos.inicializar();
        } catch (SQLException e) {
            System.out.println("Error al conectar: " + e.getMessage());
        }
    }
}
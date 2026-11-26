package com.duoc.dbmusical.dao;

import com.duoc.dbmusical.database.ConexionDB;
import com.duoc.dbmusical.model.Instrumento;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * Implementación DAO: es la única clase que toca JDBC y habla con Oracle.
 */
public class InstrumentoDaoImpl implements InstrumentoDao {

    private static final String LISTAR =
            "SELECT id, nombre, descripcion, tipo, precio FROM instrumento ORDER BY id";

    private static final String CREAR =
            "INSERT INTO instrumento (nombre, descripcion, tipo, precio) VALUES (?, ?, ?, ?)";

    private static final String ACTUALIZAR =
            "UPDATE instrumento SET nombre = ?, descripcion = ?, tipo = ?, precio = ? WHERE id = ?";

    private static final String ELIMINAR =
            "DELETE FROM instrumento WHERE id = ?";

    @Override
    public List<Instrumento> listar() throws SQLException {
        List<Instrumento> instrumentos = new ArrayList<>();

        try (Connection conn = ConexionDB.obtenerConexion();
             PreparedStatement ps = conn.prepareStatement(LISTAR);
             ResultSet rs = ps.executeQuery()) {

            while (rs.next()) {
                instrumentos.add(new Instrumento(
                        rs.getInt("id"),
                        rs.getString("nombre"),
                        rs.getString("descripcion"),
                        rs.getString("tipo"),
                        rs.getDouble("precio")
                ));
            }
        }
        return instrumentos;
    }

    @Override
    public void crear(Instrumento instrumento) throws SQLException {
        try (Connection conn = ConexionDB.obtenerConexion();
             PreparedStatement ps = conn.prepareStatement(CREAR)) {

            ps.setString(1, instrumento.getNombre());
            ps.setString(2, instrumento.getDescripcion());
            ps.setString(3, instrumento.getTipo());
            ps.setDouble(4, instrumento.getPrecio());
            ps.executeUpdate();
        }
    }

    @Override
    public void actualizar(Instrumento instrumento) throws SQLException {
        try (Connection conn = ConexionDB.obtenerConexion();
             PreparedStatement ps = conn.prepareStatement(ACTUALIZAR)) {

            ps.setString(1, instrumento.getNombre());
            ps.setString(2, instrumento.getDescripcion());
            ps.setString(3, instrumento.getTipo());
            ps.setDouble(4, instrumento.getPrecio());
            ps.setInt(5, instrumento.getId());
            ps.executeUpdate();
        }
    }

    @Override
    public void eliminar(int id) throws SQLException {
        try (Connection conn = ConexionDB.obtenerConexion();
             PreparedStatement ps = conn.prepareStatement(ELIMINAR)) {

            ps.setInt(1, id);
            ps.executeUpdate();
        }
    }
}

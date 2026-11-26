package com.duoc.dbmusical.dao;

import com.duoc.dbmusical.model.Instrumento;

import java.sql.SQLException;
import java.util.List;

/**
 * Contrato del mantenedor. Solo las operaciones pedidas:
 * listar todos y crear uno nuevo.
 */
public interface InstrumentoDao {

    List<Instrumento> listar() throws SQLException;

    void crear(Instrumento instrumento) throws SQLException;

    void actualizar(Instrumento instrumento) throws SQLException;

    void eliminar(int id) throws SQLException;
}

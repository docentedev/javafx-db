package com.duoc.dbmusical.repository;

import com.duoc.dbmusical.dao.InstrumentoDao;
import com.duoc.dbmusical.dao.InstrumentoDaoImpl;
import com.duoc.dbmusical.database.TablaInstrumentos;
import com.duoc.dbmusical.model.Instrumento;

import java.sql.SQLException;
import java.util.List;

/**
 * Implementación Repository: NO habla con JDBC directamente.
 * Delega en el DAO y traduce cualquier SQLException en RepositoryException,
 * para que el Controller nunca conozca la implementación SQL.
 */
public class InstrumentoRepositoryImpl implements InstrumentoRepository {

    private final InstrumentoDao dao;

    public InstrumentoRepositoryImpl() {
        this.dao = new InstrumentoDaoImpl();
    }

    // Constructor para inyectar otro DAO (útil para pruebas)
    public InstrumentoRepositoryImpl(InstrumentoDao dao) {
        this.dao = dao;
    }

    @Override
    public void inicializar() throws RepositoryException {
        try {
            TablaInstrumentos.inicializar();
        } catch (SQLException e) {
            registrarError(e);
            throw new RepositoryException("No se pudo preparar la tabla de instrumentos.", e);
        }
    }

    @Override
    public List<Instrumento> listar() throws RepositoryException {
        try {
            return dao.listar();
        } catch (SQLException e) {
            registrarError(e);
            throw new RepositoryException("No se pudo obtener la lista de instrumentos.", e);
        }
    }

    @Override
    public void crear(Instrumento instrumento) throws RepositoryException {
        try {
            dao.crear(instrumento);
        } catch (SQLException e) {
            registrarError(e);
            throw new RepositoryException("No se pudo crear el instrumento.", e);
        }
    }

    @Override
    public void actualizar(Instrumento instrumento) throws RepositoryException {
        try {
            dao.actualizar(instrumento);
        } catch (SQLException e) {
            registrarError(e);
            throw new RepositoryException("No se pudo actualizar el instrumento.", e);
        }
    }

    @Override
    public void eliminar(int id) throws RepositoryException {
        try {
            dao.eliminar(id);
        } catch (SQLException e) {
            registrarError(e);
            throw new RepositoryException("No se pudo eliminar el instrumento.", e);
        }
    }

    /**
     * Log interno de la capa repository (solo para debugging).
     * Nunca se envía al Controller ni a la View.
     */
    private void registrarError(SQLException e) {
        System.err.println("[Repository] Error SQL interceptado: " + e.getMessage());
    }
}

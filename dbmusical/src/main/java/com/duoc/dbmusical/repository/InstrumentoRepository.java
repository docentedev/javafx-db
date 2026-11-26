package com.duoc.dbmusical.repository;

import com.duoc.dbmusical.model.Instrumento;

import java.util.List;

/**
 * Contrato de la capa repository que consume el Controller.
 * Ojo: acá NO aparece SQLException. Los errores SQL se quedan abajo.
 */
public interface InstrumentoRepository {

    /** Prepara el esquema (idempotente) sin exponer SQL al controller. */
    void inicializar() throws RepositoryException;

    List<Instrumento> listar() throws RepositoryException;

    void crear(Instrumento instrumento) throws RepositoryException;

    void actualizar(Instrumento instrumento) throws RepositoryException;

    void eliminar(int id) throws RepositoryException;
}

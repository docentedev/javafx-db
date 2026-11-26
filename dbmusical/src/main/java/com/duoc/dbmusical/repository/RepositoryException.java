package com.duoc.dbmusical.repository;

/**
 * Error de dominio que el Repository entrega al Controller.
 * El Controller NUNCA recibe SQLException ni mensajes de Oracle.
 */
public class RepositoryException extends Exception {

    public RepositoryException(String message) {
        super(message);
    }

    public RepositoryException(String message, Throwable cause) {
        super(message, cause);
    }
}

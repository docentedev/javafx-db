package com.duoc.adoptame.repository;

import com.duoc.adoptame.model.Usuario;
import java.util.List;

public interface UsuarioRepository {
    List<Usuario> listar() throws RepositoryException;

    void crear(Usuario usuario) throws RepositoryException;
}

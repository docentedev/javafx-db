package com.duoc.dbmusical.model;

/**
 * Objeto que se mueve entre todas las capas:
 * View -> Controller -> Repository -> DAO -> BD y de vuelta.
 */
public class Instrumento {

    /** IVA chileno (19%). Se usa para el campo calculado de la tabla. */
    public static final double IVA = 0.19;

    private int id;
    private String nombre;
    private String descripcion;
    private String tipo;
    private double precio;

    public Instrumento() {
    }

    // Para crear: el id lo genera Oracle, por eso se deja en 0
    public Instrumento(String nombre, String descripcion, String tipo, double precio) {
        this.id = 0;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.tipo = tipo;
        this.precio = precio;
    }

    // Para listar: viene con el id de la BD
    public Instrumento(int id, String nombre, String descripcion, String tipo, double precio) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.tipo = tipo;
        this.precio = precio;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public double getPrecio() {
        return precio;
    }

    public void setPrecio(double precio) {
        this.precio = precio;
    }

    /** Campo calculado: precio + IVA, redondeado a 2 decimales. */
    public double getPrecioConIva() {
        double total = precio * (1 + IVA);
        return Math.round(total * 100.0) / 100.0;
    }

    @Override
    public String toString() {
        return id + " - " + nombre + " (" + tipo + ") $" + precio
                + " / con IVA $" + getPrecioConIva();
    }
}

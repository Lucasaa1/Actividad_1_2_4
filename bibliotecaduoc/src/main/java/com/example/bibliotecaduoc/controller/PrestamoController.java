package com.example.bibliotecaduoc.controller;

import com.example.bibliotecaduoc.model.Prestamo;
import com.example.bibliotecaduoc.service.PrestamoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/prestamos")
public class PrestamoController {

    @Autowired
    private PrestamoService prestamoService;

    // GET /api/v1/prestamos -> Listar todos
    @GetMapping
    public List<Prestamo> listar() {
        return prestamoService.getAll();
    }

    // POST /api/v1/prestamos -> Crear nuevo recurso
    @PostMapping
    public Prestamo solicitarPrestamo(@RequestBody Prestamo prestamo) {
        return prestamoService.crearPrestamo(prestamo);
    }

    // GET /api/v1/prestamos/{id} -> Obtener uno específico
    @GetMapping("/{id}")
    public Prestamo verDetalle(@PathVariable int id) {
        return prestamoService.getById(id);
    }
}
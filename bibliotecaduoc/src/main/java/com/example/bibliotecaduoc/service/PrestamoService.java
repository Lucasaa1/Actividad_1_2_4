package com.example.bibliotecaduoc.service;

import com.example.bibliotecaduoc.model.Prestamo;
import com.example.bibliotecaduoc.repository.PrestamoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PrestamoService {
    @Autowired
    private PrestamoRepository prestamoRepository;

    public List<Prestamo> getAll() {
        return prestamoRepository.listarTodos();
    }

    public Prestamo crearPrestamo(Prestamo prestamo) {
        // Aquí podrías validar si el id_libro existe usando LibroService
        return prestamoRepository.guardar(prestamo);
    }

    public Prestamo getById(int id) {
        return prestamoRepository.buscarPorId(id);
    }
}
package com.example.bibliotecaduoc.repository;

import com.example.bibliotecaduoc.model.Prestamo;
import org.springframework.stereotype.Repository;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

@Repository
public class PrestamoRepository {
    private List<Prestamo> listaPrestamos = new ArrayList<>();
    private AtomicInteger idGenerator = new AtomicInteger(1);

    public List<Prestamo> listarTodos() {
        return listaPrestamos;
    }

    public Prestamo guardar(Prestamo prestamo) {
        prestamo.setId_prestamo(idGenerator.getAndIncrement());
        listaPrestamos.add(prestamo);
        return prestamo;
    }

    public Prestamo buscarPorId(int id) {
        return listaPrestamos.stream()
                .filter(p -> p.getId_prestamo() == id)
                .findFirst()
                .orElse(null);
    }
}
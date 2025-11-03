package com.ejemplo.futbol.repository;

import com.ejemplo.futbol.entity.Equipo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EquipoRepository extends JpaRepository<Equipo, Integer> {
    // ya tenemos: save(), findById(), findAll(), deleteById(), etc.
}

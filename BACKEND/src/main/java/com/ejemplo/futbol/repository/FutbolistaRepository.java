package com.ejemplo.futbol.repository;

import com.ejemplo.futbol.entity.Futbolista;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FutbolistaRepository extends JpaRepository<Futbolista, Integer> {
    // "Buscar Por" (find By) el "Id" del "Equipo"
    List<Futbolista> findByEquipoId(int equipoId);
}

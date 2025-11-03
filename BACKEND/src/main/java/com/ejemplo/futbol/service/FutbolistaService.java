package com.ejemplo.futbol.service;

import com.ejemplo.futbol.entity.Equipo;
import com.ejemplo.futbol.entity.Futbolista;
import com.ejemplo.futbol.repository.EquipoRepository;
import com.ejemplo.futbol.repository.FutbolistaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FutbolistaService {

    @Autowired
    private FutbolistaRepository futbolistaRepository;

    @Autowired
    private EquipoRepository equipoRepository;

    public List<Futbolista> getAllFutbolistas() {
        return futbolistaRepository.findAll();
    }

    public Futbolista getFutbolistaById(int id) {
        return futbolistaRepository.findById(id).get();
    }

    public List<Futbolista> getFutbolistasByEquipoId(int equipoId) {
        return futbolistaRepository.findByEquipoId(equipoId);
    }

    public Futbolista saveFutbolista(Futbolista futbolista, int equipoId) {
        Optional<Equipo> equipoOpt = equipoRepository.findById(equipoId);

        if(equipoOpt.isPresent()) {
            Equipo equipo = equipoOpt.get();

            futbolista.setEquipo(equipo);

            return futbolistaRepository.save(futbolista);
        }else {
            throw new RuntimeException("Equipo no encontrado");
        }
    }

    public void deleteFutbolista(int id) {
        futbolistaRepository.deleteById(id);
    }
}

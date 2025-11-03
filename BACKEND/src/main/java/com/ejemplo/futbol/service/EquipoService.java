package com.ejemplo.futbol.service;

import com.ejemplo.futbol.entity.Equipo;
import com.ejemplo.futbol.repository.EquipoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EquipoService {

    @Autowired
    private EquipoRepository equipoRepository;

    public List<Equipo> getAllEquipos() {
        return equipoRepository.findAll();
    }

    public Optional<Equipo> getEquipoById(int id) {
        return equipoRepository.findById(id);
    }

    public Equipo saveEquipo(Equipo equipo) {

            if(equipo.getNombre()!=null || equipo.getNombre().isEmpty()){
                throw new RuntimeException("Nombre del equipo no puede ser vacio");
            }

        return equipoRepository.save(equipo);
    }

    public void deleteEquipo(int id) {
        equipoRepository.deleteById(id);
    }

    public Equipo updateEquipo(int id, Equipo equipo) {
        Optional<Equipo> equipoAux = equipoRepository.findById(id);

        if (equipoAux.isPresent()) {
            Equipo equipoActual = equipoAux.get();
            equipoActual.setNombre(equipo.getNombre());
            equipoActual.setDescripcion(equipo.getDescripcion());

            return equipoRepository.save(equipoActual);
        } else {
            throw new RuntimeException("Equipo no encontrado");
        }
    }
}

package com.ejemplo.futbol.controller;

import com.ejemplo.futbol.entity.Equipo;
import com.ejemplo.futbol.service.EquipoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipos")
@CrossOrigin(origins = "http://localhost:5173")
public class EquipoController {

    @Autowired
    private EquipoService equipoService;

    @GetMapping
    public List<Equipo> getAllEquipos() {
        return equipoService.getAllEquipos();
    }

    @GetMapping("/{id}")
    public Equipo getEquipoById(@PathVariable int id) {
        return equipoService.getEquipoById(id).orElse(null);
    }

    @PostMapping
    public Equipo saveEquipo(@RequestBody Equipo equipo) {
        return equipoService.saveEquipo(equipo);
    }

    @PutMapping("/{id}")
    public Equipo updateEquipo(@PathVariable int id, @RequestBody Equipo equipo) {
        return equipoService.updateEquipo(id, equipo);
    }

    @DeleteMapping("/{id}")
    public void deleteEquipo(@PathVariable int id) {
        equipoService.deleteEquipo(id);
    }
}

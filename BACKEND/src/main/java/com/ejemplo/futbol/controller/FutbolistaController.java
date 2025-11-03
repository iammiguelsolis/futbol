package com.ejemplo.futbol.controller;


import com.ejemplo.futbol.entity.Futbolista;
import com.ejemplo.futbol.service.FutbolistaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/futbolistas")
@CrossOrigin(origins = "http://localhost:5173")
public class FutbolistaController {

    @Autowired
    private FutbolistaService futbolistaService;

    @GetMapping
    public List<Futbolista> getAllFutbolistas() {
        return futbolistaService.getAllFutbolistas();
    }

    @GetMapping("/{id}")
    public Futbolista findById(@PathVariable int id) {
        return futbolistaService.getFutbolistaById(id);
    }

    @GetMapping("/equipo/{equipoId}")
    public List<Futbolista> findByEquipoId(@PathVariable int equipoId) {
        return futbolistaService.getFutbolistasByEquipoId(equipoId);
    }

    @PostMapping("/equipo/{equipoId}")
    public Futbolista saveFutbolista(@PathVariable int equipoId, @RequestBody Futbolista futbolista) {
        return futbolistaService.saveFutbolista(futbolista, equipoId);
    }

    @DeleteMapping("{id}")
    public void deleteFutbolista(@PathVariable int id) {
        futbolistaService.deleteFutbolista(id);
    }
}

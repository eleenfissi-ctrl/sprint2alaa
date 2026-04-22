package com.alaa.parfum.restcontrollers;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import com.alaa.entities.Parfum;
import com.alaa.parfum.service.ParfumService;

/**
 * Web Services REST pour la gestion des Parfums.
 *
 * Base URL : /parfum/api
 *
 *   GET    /parfum/api                             → tous les parfums
 *   GET    /parfum/api/{id}                        → un parfum par id
 *   POST   /parfum/api                             → créer un parfum
 *   PUT    /parfum/api                             → modifier un parfum (id dans le body)
 *   DELETE /parfum/api/{id}                        → supprimer un parfum
 *   GET    /parfum/api/parfumsgenre/{idGenre}      → parfums d'un genre donné
 */
@RestController
@RequestMapping("/api")
@CrossOrigin
public class ParfumRestController {

    @Autowired
    ParfumService parfumService;

    // 1. Retourner tous les parfums
    @RequestMapping(method = RequestMethod.GET)
    public List<Parfum> getAllParfums() {
        return parfumService.getAllParfums();
    }

    // 2. Consulter un parfum par son id
    @RequestMapping(value = "/{id}", method = RequestMethod.GET)
    public Parfum getParfumById(@PathVariable("id") Long id) {
        return parfumService.getParfum(id);
    }

    // 3. Créer un parfum
    @RequestMapping(method = RequestMethod.POST)
    public Parfum createParfum(@RequestBody Parfum parfum) {
        return parfumService.saveParfum(parfum);
    }

    // 4. Modifier un parfum existant (id obligatoire dans le body JSON)
    @RequestMapping(method = RequestMethod.PUT)
    public Parfum updateParfum(@RequestBody Parfum parfum) {
        return parfumService.updateParfum(parfum);
    }

    // 5. Supprimer un parfum par son id
    @RequestMapping(value = "/{id}", method = RequestMethod.DELETE)
    public void deleteParfum(@PathVariable("id") Long id) {
        parfumService.deleteParfumById(id);
    }

    // 6. Retourner les parfums d'un genre donné
    @RequestMapping(value = "/parfumsgenre/{idGenre}", method = RequestMethod.GET)
    public List<Parfum> getParfumsByGenreId(@PathVariable("idGenre") Long idGenre) {
        return parfumService.findByGenreIdGenre(idGenre);
    }

    // 7. Retourner les parfums contenant un nom donné
    @RequestMapping(value="/parfumsByName/{nom}", method = RequestMethod.GET)
    public List<Parfum> findByNomParfumContains(@PathVariable("nom") String nom) {
        return parfumService.findByNomParfumContains(nom);
    }
}

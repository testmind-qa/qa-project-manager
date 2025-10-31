package com.testmind.gestorpro.controller;

import com.testmind.gestorpro.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }


    @GetMapping("/overview")
    public ResponseEntity<Map<String, Object>> overview() {
        return ResponseEntity.ok(dashboardService.summary());
    }


    @GetMapping("/projects-by-plan")
    public ResponseEntity<List<Map<String, Object>>> getProjectsByPlan(
            @RequestParam(required = false) Long clientId,
            @RequestParam(required = false) LocalDate from,
            @RequestParam(required = false) LocalDate to
    ) {
        return ResponseEntity.ok(dashboardService.projectsByPlan(clientId, from, to));
    }

    @GetMapping("/projects-by-system")
    public ResponseEntity<List<Map<String, Object>>> getProjectsBySystemType(
            @RequestParam(required = false) Long clientId,
            @RequestParam(required = false) LocalDate from,
            @RequestParam(required = false) LocalDate to
    ) {
        return ResponseEntity.ok(dashboardService.projectsByMonth(clientId, from, to));
    }

    @GetMapping("/projects-by-status")
    public ResponseEntity<List<Map<String, Object>>> getProjectsByStatus(
            @RequestParam(required = false) Long clientId,
            @RequestParam(required = false) LocalDate from,
            @RequestParam(required = false) LocalDate to
    ) {
        return ResponseEntity.ok(dashboardService.projectsByMonth(clientId, from, to));
    }

    @GetMapping("/projects-by-month")
    public ResponseEntity<List<Map<String, Object>>> getProjectsByMonth(
            @RequestParam(required = false) Long clientId,
            @RequestParam(required = false) LocalDate from,
            @RequestParam(required = false) LocalDate to
    ) {
        return ResponseEntity.ok(dashboardService.projectsByMonth(clientId, from, to));
    }
}

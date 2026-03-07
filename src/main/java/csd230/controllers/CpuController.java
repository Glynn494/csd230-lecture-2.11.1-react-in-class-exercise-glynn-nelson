package csd230.controllers;

import csd230.entities.CpuEntity;
import csd230.repositories.CpuRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cpus")
@CrossOrigin(origins = "http://localhost:5173")
public class CpuController {

    private final CpuRepository cpuRepository;

    public CpuController(CpuRepository cpuRepository) {
        this.cpuRepository = cpuRepository;
    }

    // GET all CPUs
    @GetMapping
    public List<CpuEntity> getAllCpus() {
        return cpuRepository.findAll();
    }

    // GET single CPU
    @GetMapping("/{id}")
    public ResponseEntity<CpuEntity> getCpuById(@PathVariable Long id) {
        return cpuRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create CPU
    @PostMapping
    public CpuEntity createCpu(@RequestBody CpuEntity cpu) {
        return cpuRepository.save(cpu);
    }

    // PUT update CPU
    @PutMapping("/{id}")
    public ResponseEntity<CpuEntity> updateCpu(@PathVariable Long id, @RequestBody CpuEntity cpuDetails) {
        return cpuRepository.findById(id).map(cpu -> {
            cpu.setWarrantyMonths(cpuDetails.getWarrantyMonths());
            cpu.setCoreCount(cpuDetails.getCoreCount());
            return ResponseEntity.ok(cpuRepository.save(cpu));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE CPU
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCpu(@PathVariable Long id) {
        if (cpuRepository.existsById(id)) {
            cpuRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
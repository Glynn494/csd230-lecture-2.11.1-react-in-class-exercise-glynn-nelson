package csd230.controllers;

import csd230.entities.GpuEntity;
import csd230.repositories.GpuRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/gpus")
@CrossOrigin(origins = "http://localhost:5173")
public class GpuController {

    private final GpuRepository gpuRepository;

    public GpuController(GpuRepository gpuRepository) {
        this.gpuRepository = gpuRepository;
    }

    // GET all GPUs
    @GetMapping
    public List<GpuEntity> getAllGpus() {
        return gpuRepository.findAll();
    }

    // GET single GPU
    @GetMapping("/{id}")
    public ResponseEntity<GpuEntity> getGpuById(@PathVariable Long id) {
        return gpuRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST create GPU
    @PostMapping
    public GpuEntity createGpu(@RequestBody GpuEntity gpu) {
        return gpuRepository.save(gpu);
    }

    // PUT update GPU
    @PutMapping("/{id}")
    public ResponseEntity<GpuEntity> updateGpu(@PathVariable Long id, @RequestBody GpuEntity gpuDetails) {
        return gpuRepository.findById(id).map(gpu -> {
            gpu.setWarrantyMonths(gpuDetails.getWarrantyMonths());
            gpu.setVramGb(gpuDetails.getVramGb());
            return ResponseEntity.ok(gpuRepository.save(gpu));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE GPU
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGpu(@PathVariable Long id) {
        if (gpuRepository.existsById(id)) {
            gpuRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
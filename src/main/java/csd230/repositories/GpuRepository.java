package csd230.repositories;

import csd230.entities.GpuEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GpuRepository extends JpaRepository<GpuEntity, Long> {
}
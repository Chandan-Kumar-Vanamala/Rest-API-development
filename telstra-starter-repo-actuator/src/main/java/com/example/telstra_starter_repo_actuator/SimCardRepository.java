package com.example.telstra_starter_repo_actuator;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SimCardRepository extends JpaRepository<SimCard, Long> {
    boolean existsByIccid(String iccid);
}

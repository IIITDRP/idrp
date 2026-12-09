
package com.idrp.backend.repository;

import com.idrp.backend.entity.Persona;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PersonaRepository extends JpaRepository<Persona, Long> {

    Optional<Persona> findByCode(String code);

    boolean existsByCode(String code);

    Optional<Persona> findByCodeAndActiveTrue(String code);
}

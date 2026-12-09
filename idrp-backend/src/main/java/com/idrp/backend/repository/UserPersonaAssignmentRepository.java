
package com.idrp.backend.repository;

import com.idrp.backend.entity.UserPersonaAssignment;
import com.idrp.backend.entity.PersonaAssignmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserPersonaAssignmentRepository
        extends JpaRepository<UserPersonaAssignment, Long> {

    List<UserPersonaAssignment> findByUserId(Long userId);

    List<UserPersonaAssignment> findByUserIdAndStatus(
            Long userId,
            PersonaAssignmentStatus status
    );

    Optional<UserPersonaAssignment> findByUserIdAndPersonaCode(
            Long userId,
            String personaCode
    );

    boolean existsByUserIdAndPersonaCodeAndStatus(
            Long userId,
            String personaCode,
            PersonaAssignmentStatus status
    );
}

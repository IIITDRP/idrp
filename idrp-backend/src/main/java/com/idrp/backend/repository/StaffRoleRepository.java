
package com.idrp.backend.repository;

import com.idrp.backend.entity.StaffRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StaffRoleRepository extends JpaRepository<StaffRole, Long> {

    Optional<StaffRole> findByCode(String code);

    boolean existsByCode(String code);

    Optional<StaffRole> findByCodeAndActiveTrue(String code);
}

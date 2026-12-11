
package com.idrp.backend.repository;

import com.idrp.backend.entity.UserStaffRole;
import com.idrp.backend.entity.UserStaffRoleStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserStaffRoleRepository
        extends JpaRepository<UserStaffRole, Long> {

    List<UserStaffRole> findByUserId(Long userId);

    List<UserStaffRole> findByUserIdAndStatus(
            Long userId,
            UserStaffRoleStatus status
    );

    boolean existsByUserIdAndStaffRoleCodeAndStatus(
            Long userId,
            String staffRoleCode,
            UserStaffRoleStatus status
    );
}


package com.idrp.backend.service;

import com.idrp.backend.dto.user.RegisterUserRequestDto;
import com.idrp.backend.dto.user.RegisterUserResponseDto;

public interface UserRegistrationService {

    RegisterUserResponseDto registerUser(RegisterUserRequestDto requestDto);
}

package com.service.auth.services;

import com.service.auth.dtos.request.LoginRequestDto;
import com.service.auth.dtos.request.RegisterRequestDto;
import com.service.auth.dtos.response.AuthResponseDto;

public interface AuthService {

    AuthResponseDto register(RegisterRequestDto request);

    AuthResponseDto login(LoginRequestDto request);

    void validateToken(String token);
}

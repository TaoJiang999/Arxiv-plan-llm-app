package com.tao.service;

import com.tao.entity.dto.UserLoginRequest;
import com.tao.entity.dto.UserRegisterRequest;
import com.tao.result.Result;

public interface UserService {
    Result register(UserRegisterRequest userRegisterRequest);

    Result login(UserLoginRequest userLoginRequest);
}

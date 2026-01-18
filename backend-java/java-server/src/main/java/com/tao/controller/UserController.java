package com.tao.controller;

import com.tao.entity.dto.UserLoginRequest;
import com.tao.entity.dto.UserRegisterRequest;
import com.tao.result.Result;
import com.tao.service.UserService;
import lombok.extern.java.Log;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController()
@RequestMapping("/user")
@Slf4j
public class UserController {

    @Autowired
    private UserService userService;
    @PostMapping("/register")
    public Result register(@RequestBody UserRegisterRequest userRegisterRequest){
        log.info("用户注册参数：{}",userRegisterRequest);
        return userService.register(userRegisterRequest);
    }
    @PostMapping("/login")
    public Result login(@RequestBody UserLoginRequest userLoginRequest){
        log.info("用户登录参数：{}",userLoginRequest);
        return userService.login(userLoginRequest);
    }
}

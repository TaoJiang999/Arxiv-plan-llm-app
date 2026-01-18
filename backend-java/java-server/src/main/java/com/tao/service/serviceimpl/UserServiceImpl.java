package com.tao.service.serviceimpl;

import com.tao.constant.JwtConstant;
import com.tao.entity.database.User;
import com.tao.entity.database.UserAuthResponse;
import com.tao.entity.dto.UserLoginRequest;
import com.tao.entity.dto.UserRegisterRequest;
import com.tao.mapper.UserMapper;
import com.tao.property.JwtProperties;
import com.tao.result.Result;
import com.tao.service.UserService;
import com.tao.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private UserMapper userMapper;
    @Autowired
    JwtProperties jwtProperties;
    @Override
    @Transactional
    public Result register(UserRegisterRequest userRegisterRequest) {
//        1 查询当前的用户名是不是存在

        Integer countUsername = userMapper.userIsExist(userRegisterRequest.getUsername());
//        2 存在 则返回用户已存在
        if (countUsername != null && countUsername > 0){
            return Result.error("用户已存在");
        }
        Integer countemail = userMapper.emailIsExist(userRegisterRequest.getEmail());
        if (countemail != null && countemail > 0){
            return Result.error("邮箱已存在");
        }
//        3 不存在，则将用户保存到数据库
        User user = new User();
        user.setId(UUID.randomUUID().toString());
        user.setUsername(userRegisterRequest.getUsername());
        user.setPassword(userRegisterRequest.getPassword());
        user.setEmail(userRegisterRequest.getEmail());
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());
        userMapper.saveNewUser(user);
//        4 创建jwttoken
        String token = createJwtToken(user);
        UserAuthResponse userAuthResponse = new UserAuthResponse(user.getId(), user.getUsername(), user.getEmail(), token);
        return Result.success(userAuthResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Result login(UserLoginRequest userLoginRequest) {
//        1 判断用户名和密码是否对的上
        User user = userMapper.selectByUsernameAndPassword(userLoginRequest.getUsername(), userLoginRequest.getPassword());
//        2 对不上 登录失败
        if (user == null){
            return Result.error("用户名或密码错误");
        }
//        3 对的上，登陆成功，返回token
        String token = createJwtToken(user);
        UserAuthResponse userAuthResponse = new UserAuthResponse(user.getId(), user.getUsername(), user.getEmail(), token);
        return Result.success(userAuthResponse);
    }

    private String createJwtToken(User user){
        Map<String, Object> claims = new HashMap<>();
        claims.put(JwtConstant.USER_ID, user.getId());
        claims.put(JwtConstant.USER_NAME,user.getUsername());
        String token = JwtUtil.createJWT(jwtProperties.getUserSecretKey(), jwtProperties.getUserTtl(), claims);
        return token;
    }
}

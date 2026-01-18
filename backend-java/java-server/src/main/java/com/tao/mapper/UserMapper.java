package com.tao.mapper;

import com.tao.entity.database.User;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface UserMapper {
    @Select("select count(*) from users where username = #{username}")
    Integer userIsExist(String username);

    @Insert("insert into users(id,username,password,email,created_at,updated_at) values (#{id},#{username},#{password},#{email},#{createdAt},#{updatedAt})")
    void saveNewUser(User user);
    @Select("select * from users where username = #{username} and password = #{password}")
    User selectByUsernameAndPassword(@Param("username") String username, @Param("password") String password);
    @Select("select count(*) from users where email = #{email}")
    Integer emailIsExist(String email);
}

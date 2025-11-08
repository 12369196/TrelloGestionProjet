package com.example.demo.service;


import com.example.demo.dto.ChangePasswordRequest;
import com.example.demo.dto.UserDTO;
import com.example.demo.model.User;
import java.util.List;

public interface UserService {
    User createUser(User user);
    User getUserById(Long id);
    User updateUser(Long id, UserDTO userDTO);
    void deleteUser(Long id);
    List<User> getAllUsers();
    User getUserByEmail(String email);
    boolean changePassword(Long userId, ChangePasswordRequest request);
}

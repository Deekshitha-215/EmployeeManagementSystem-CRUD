package com.example.employee1;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository repository;

    @Override
    public User login(String username, String password) {

        User user = repository.findByUsernameAndPassword(username, password);

        if (user != null) {
            user.setLastLogin(LocalDateTime.now());
            repository.save(user);
        }

        return user;
    }
}
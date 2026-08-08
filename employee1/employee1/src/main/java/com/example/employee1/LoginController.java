package com.example.employee1;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class LoginController {

    @Autowired
    private UserService service;

    @PostMapping("/login")
    public User login(@RequestBody User user) {

        return service.login(user.getUsername(), user.getPassword());

    }
}
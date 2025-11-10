package com.mediassist.config;

import com.mediassist.model.User;
import com.mediassist.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.HashSet;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Create test user if not exists
        if (userRepository.findByEmail("test@test.com").isEmpty()) {
            User testUser = new User();
            testUser.setEmail("test@test.com");
            testUser.setPassword(passwordEncoder.encode("password"));
            testUser.setName("Test User");
            testUser.setAge(30);
            testUser.setGender("Male");
            
            Set<User.Role> roles = new HashSet<>();
            roles.add(User.Role.USER);
            testUser.setRoles(roles);
            
            userRepository.save(testUser);
            System.out.println("Created test user: test@test.com / password");
        }

        // Create test doctor if not exists
        if (userRepository.findByEmail("doctor@test.com").isEmpty()) {
            User testDoctor = new User();
            testDoctor.setEmail("doctor@test.com");
            testDoctor.setPassword(passwordEncoder.encode("password"));
            testDoctor.setName("Dr. Test");
            testDoctor.setAge(40);
            testDoctor.setGender("Female");
            testDoctor.setSpecialization("General Medicine");
            testDoctor.setLicenseNumber("DOC123456");
            
            Set<User.Role> roles = new HashSet<>();
            roles.add(User.Role.DOCTOR);
            testDoctor.setRoles(roles);
            
            userRepository.save(testDoctor);
            System.out.println("Created test doctor: doctor@test.com / password");
        }
    }
}
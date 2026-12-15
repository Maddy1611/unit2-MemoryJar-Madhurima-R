
package com.memoryjar.backend.services;

import com.memoryjar.backend.models.MemoryUser;
import com.memoryjar.backend.repositories.MemoryUserRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final MemoryUserRepository memoryUserRepository;

    public CustomUserDetailsService(MemoryUserRepository memoryUserRepository) {
        this.memoryUserRepository = memoryUserRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        MemoryUser memoryUser = memoryUserRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        return User.builder()
                .username(memoryUser.getEmail())
                .password(memoryUser.getPassword())
                .roles(memoryUser.getRole())
                .build();
    }
}

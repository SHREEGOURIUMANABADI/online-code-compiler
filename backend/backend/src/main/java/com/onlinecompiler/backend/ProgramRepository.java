package com.onlinecompiler.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProgramRepository extends JpaRepository<Program, Long> {

    List<Program> findByUsername(String username);

}

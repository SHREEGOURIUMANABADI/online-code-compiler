package com.onlinecompiler.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/program")
@CrossOrigin(origins = "http://localhost:5173")
public class ProgramController {

    @Autowired
    private ProgramRepository programRepository;

    // Save Program API
    @PostMapping("/save")
    public String saveProgram(@RequestBody Program program) {

        programRepository.save(program);

        return "Program saved successfully!";
    }

    // View Programs by Username API
    @GetMapping("/user/{username}")
    public List<Program> getProgramsByUser(@PathVariable String username) {

        return programRepository.findByUsername(username);
    }

    // Delete Program API
    @DeleteMapping("/{id}")
    public String deleteProgram(@PathVariable Long id) {

        programRepository.deleteById(id);

        return "Program deleted successfully!";
    }

    // Update Program API
    @PutMapping("/{id}")
    public String updateProgram(@PathVariable Long id,
                                @RequestBody Program updatedProgram) {

        Program program = programRepository.findById(id).orElse(null);

        if (program == null) {
            return "Program not found!";
        }

        program.setTitle(updatedProgram.getTitle());
        program.setLanguage(updatedProgram.getLanguage());
        program.setCode(updatedProgram.getCode());

        programRepository.save(program);

        return "Program updated successfully!";
    }
}
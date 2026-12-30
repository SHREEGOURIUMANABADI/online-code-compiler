package com.onlinecompiler.backend;

import org.springframework.web.bind.annotation.*;

import java.io.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class RunController {

    @PostMapping("/run")
    public String runCode(@RequestBody RunRequest request) {

        try {

            // ================= JAVA =================
            if (request.getLanguage().equalsIgnoreCase("Java")) {

                File file = new File("Main.java");

                FileWriter writer = new FileWriter(file);
                writer.write(request.getCode());
                writer.close();

                Process compile = Runtime.getRuntime().exec("javac Main.java");

                BufferedReader compileError =
                        new BufferedReader(
                                new InputStreamReader(compile.getErrorStream()));

                StringBuilder errors = new StringBuilder();

                String line;

                while ((line = compileError.readLine()) != null) {
                    errors.append(line).append("\n");
                }

                compile.waitFor();

                if (errors.length() > 0) {
                    return errors.toString();
                }

                Process run = Runtime.getRuntime().exec("java Main");

                BufferedReader output =
                        new BufferedReader(
                                new InputStreamReader(run.getInputStream()));

                BufferedReader runError =
                        new BufferedReader(
                                new InputStreamReader(run.getErrorStream()));

                StringBuilder result = new StringBuilder();

                while ((line = output.readLine()) != null) {
                    result.append(line).append("\n");
                }

                while ((line = runError.readLine()) != null) {
                    result.append(line).append("\n");
                }

                run.waitFor();

                return result.toString();
            }

            // ================= PYTHON =================
            else if (request.getLanguage().equalsIgnoreCase("Python")) {

                File file = new File("program.py");

                FileWriter writer = new FileWriter(file);
                writer.write(request.getCode());
                writer.close();

                Process run = Runtime.getRuntime().exec("py program.py");

                BufferedReader output =
                        new BufferedReader(
                                new InputStreamReader(run.getInputStream()));

                BufferedReader error =
                        new BufferedReader(
                                new InputStreamReader(run.getErrorStream()));

                StringBuilder result = new StringBuilder();

                String line;

                while ((line = output.readLine()) != null) {
                    result.append(line).append("\n");
                }

                while ((line = error.readLine()) != null) {
                    result.append(line).append("\n");
                }

                run.waitFor();

                return result.toString();
            }

            // ================= OTHER =================
            else {

                return "Language not supported yet.";

            }

        } catch (Exception e) {

            return e.getMessage();
        }
    }
}
package com.testmind.gestorpro;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.testmind.gestorpro")
public class GestorProApplication {

	public static void main(String[] args) {
		SpringApplication.run( com.testmind.gestorpro.GestorProApplication.class, args);
	}

}

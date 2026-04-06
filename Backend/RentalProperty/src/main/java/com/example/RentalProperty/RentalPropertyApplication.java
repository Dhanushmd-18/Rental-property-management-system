package com.example.RentalProperty;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class RentalPropertyApplication {

	public static void main(String[] args) {
		SpringApplication.run(RentalPropertyApplication.class, args);
	}

}

package com.csvanalyzer.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.csvanalyzer.service.QueueService;


@RestController
@RequestMapping("/api/csv")
public class CSVController {
	
	private final QueueService queueService;
	
	public CSVController(QueueService queueService) {
        this.queueService = queueService;
    }
	
	@PostMapping("/upload")
	public ResponseEntity<String> upload_csv(@RequestParam MultipartFile file) {
		if(file.isEmpty()) return ResponseEntity.badRequest().body("Error: el archivo esta vacio");
		if(file.getContentType() == null || !file.getContentType().equals("text/csv") && !file.getContentType().equals("application/vnd.ms-excel")) return ResponseEntity.badRequest().body("Error, el archivo debe de ser un csv");
		return null;
	}
	
}

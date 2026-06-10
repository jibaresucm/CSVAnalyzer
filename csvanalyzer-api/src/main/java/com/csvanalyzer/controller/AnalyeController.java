package com.csvanalyzer.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.csvanalyzer.service.QueueService;

@RestController
@RequestMapping("/api/analyze")
public class AnalyeController {
	private final QueueService queueService;
	
	public AnalyeController(QueueService queueService) {
        this.queueService = queueService;
    }
}

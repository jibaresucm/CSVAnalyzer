package com.csvanalyzer.service;

import org.springframework.data.redis.connection.RedisConnection;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.stereotype.Service;

@Service
public class QueueService {
	
	private final RedisConnectionFactory connectionFactory;
	
	public QueueService(RedisConnectionFactory connectionFactory) {
        this.connectionFactory = connectionFactory;
    }
	
	public boolean checkRedisConnection() {
        try (RedisConnection connection = connectionFactory.getConnection()) {
        	
            String response = connection.ping(); 
            return "PONG".equalsIgnoreCase(response);
            
        } catch (Exception e) {
        	
            System.err.println("Error al conectar con redis: " + e.getMessage());
            return false;
        }
    }
	
	public void newCSVPush() {
		
	}
	
	public void analyzeRequestPush() {
		
	}
}

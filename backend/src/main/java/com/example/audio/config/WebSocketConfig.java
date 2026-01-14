package com.example.audio.config;

import java.util.Map;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.HandlerMapping;
import org.springframework.web.reactive.handler.SimpleUrlHandlerMapping;
import org.springframework.web.reactive.socket.server.support.WebSocketHandlerAdapter;

import com.example.audio.handler.AudioWebSocketHandler;

@Configuration
public class WebSocketConfig {

    @Bean
    public HandlerMapping handlerMapping(AudioWebSocketHandler handler) {
        return new SimpleUrlHandlerMapping(
                Map.of("/audio", handler),
                1
        );
    }

    @Bean
    public WebSocketHandlerAdapter handlerAdapter() {
        return new WebSocketHandlerAdapter();
    }
}

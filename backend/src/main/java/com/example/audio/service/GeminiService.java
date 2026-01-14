package com.example.audio.service;

import org.springframework.stereotype.Service;

import reactor.core.publisher.Mono;

@Service
public class GeminiService {

    public Mono<String> transcribeChunk(byte[] audio) {
        return Mono.just("Live transcription...");
    }
}

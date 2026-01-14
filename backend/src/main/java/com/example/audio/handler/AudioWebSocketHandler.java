package com.example.audio.handler;

import java.nio.ByteBuffer;

import org.springframework.stereotype.Component;
import org.springframework.web.reactive.socket.WebSocketHandler;
import org.springframework.web.reactive.socket.WebSocketMessage;
import org.springframework.web.reactive.socket.WebSocketSession;

import com.example.audio.service.GeminiService;

import reactor.core.publisher.Mono;

@Component
public class AudioWebSocketHandler implements WebSocketHandler {

    private final GeminiService geminiService;

    public AudioWebSocketHandler(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @Override
    public Mono<Void> handle(WebSocketSession session) {

        return session.receive()
            .flatMap(message -> {
                // ✅ Extract bytes from WebFlux DataBuffer
                ByteBuffer buffer = message.getPayload().asByteBuffer();
                byte[] audioBytes = new byte[buffer.remaining()];
                buffer.get(audioBytes);

                return geminiService.transcribeChunk(audioBytes);
            })
            // ✅ Ensure String output
            .map(text -> session.textMessage(text))
            .as(session::send);
    }
}

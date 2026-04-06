package com.example.RentalProperty.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationScheduler {

    private final NotificationService notificationService;

    @Scheduled(fixedRate = 60 * 60 * 1000)
    public void sendUpcomingCheckoutReminders() {
        log.info("Running checkout reminder scheduler");
        notificationService.generateCheckoutReminders();
    }
}
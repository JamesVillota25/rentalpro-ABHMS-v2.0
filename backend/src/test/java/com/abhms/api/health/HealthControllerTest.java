package com.abhms.api.health;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class HealthControllerTest {

    private final HealthController controller = new HealthController();

    @Test
    void returnsUpStatusAndServiceName() {
        var response = controller.health();

        assertThat(response)
            .containsEntry("status", "UP")
            .containsEntry("service", "abhms-api");
    }
}

package com.smartpantry;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertTrue;

class JavaRuntimeCompatibilityTest {

    @Test
    void runtimeSupportsConfiguredJavaTarget() {
        assertTrue(Runtime.version().feature() >= 25,
                "The application and tests must run on Java 25 or newer");
    }
}

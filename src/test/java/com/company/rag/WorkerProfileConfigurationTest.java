package com.company.rag;

import static org.assertj.core.api.Assertions.assertThat;

import com.company.rag.config.ApiProfileConfiguration;
import com.company.rag.config.WorkerProfileConfiguration;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ApplicationContext;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@ActiveProfiles("worker")
@TestPropertySource(
        properties = {
            "spring.autoconfigure.exclude="
                + "org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration,"
                + "org.springframework.boot.hibernate.autoconfigure.HibernateJpaAutoConfiguration,"
                + "org.springframework.boot.flyway.autoconfigure.FlywayAutoConfiguration,"
                + "org.springframework.boot.security.autoconfigure.SecurityAutoConfiguration,"
                + "org.springframework.boot.security.autoconfigure.actuate.web.servlet"
                + ".ManagementWebSecurityAutoConfiguration,"
                + "org.springframework.boot.security.oauth2.server.resource.autoconfigure"
                + ".OAuth2ResourceServerAutoConfiguration"
        })
class WorkerProfileConfigurationTest {

    @Autowired
    private ApplicationContext context;

    @Test
    void workerProfileLoadsWorkerConfigurationOnly() {
        assertThat(context.getBeansOfType(WorkerProfileConfiguration.class)).hasSize(1);
        assertThat(context.getBeansOfType(ApiProfileConfiguration.class)).isEmpty();
    }
}

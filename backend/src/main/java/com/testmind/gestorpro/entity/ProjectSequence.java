package com.testmind.gestorpro.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "project_sequences")
public class ProjectSequence {
    @Id
    private String systemType; // ex: "WEB", "API", ...
    private Long lastValue;

    public String getSystemType() {
        return systemType;
    }

    public void setSystemType(String systemType) {
        this.systemType = systemType;
    }

    public Long getLastValue() {
        return lastValue;
    }

    public void setLastValue(Long lastValue) {
        this.lastValue = lastValue;
    }
}

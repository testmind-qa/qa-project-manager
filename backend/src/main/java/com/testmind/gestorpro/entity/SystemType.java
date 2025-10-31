package com.testmind.gestorpro.entity;

public enum SystemType {
    WEB("WEB"),
    MOBILE("MOB"),
    API("API"),
    DOC("DOC"),
    OTHER("OTH");

    private final String code;
    SystemType(String code) { this.code = code; }
    public String getCode() { return code; }
}